import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { createServiceClient } from '@/lib/supabase/server';
import { fetchHyperswitchPaymentStatus } from '@/lib/payments/hyperswitch';
import { issueAndEmailTicket } from '@/lib/tickets/issue';
import { checkRateLimit } from '@/lib/rate-limit';

const reconcileSchema = z.object({
  registrationId: z.string().uuid(),
});

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get('cf-connecting-ip') ?? 'unknown';
    const rl = checkRateLimit(`reconcile:${ip}`, 10, 60_000);
    if (!rl.allowed) {
      return NextResponse.json({ error: 'Too many requests' }, { status: 429 });
    }

    const body = await req.json();
    const parsed = reconcileSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid registrationId' }, { status: 400 });
    }

    const supabase = createServiceClient();
    const { data: reg } = await supabase
      .from('registrations')
      .select('id, event_id, status, pending_expires_at')
      .eq('id', parsed.data.registrationId)
      .single();

    if (!reg) {
      return NextResponse.json({ error: 'Registration not found' }, { status: 404 });
    }

    if (reg.status === 'confirmed') {
      return NextResponse.json({ status: 'confirmed' });
    }

    const { data: payment } = await supabase
      .from('payments')
      .select('id, provider_payment_id, status')
      .eq('registration_id', reg.id)
      .maybeSingle();

    if (
      reg.pending_expires_at &&
      new Date(reg.pending_expires_at) < new Date() &&
      payment?.status !== 'succeeded'
    ) {
      await supabase
        .from('registrations')
        .update({ status: 'expired', updated_at: new Date().toISOString() })
        .eq('id', reg.id);
      return NextResponse.json({ status: 'expired' });
    }

    if (!payment?.provider_payment_id) {
      return NextResponse.json({ status: reg.status });
    }

    // Server-side verification with Hyperswitch (never trust frontend redirect)
    const remote = await fetchHyperswitchPaymentStatus(payment.provider_payment_id);

    if (remote.status === 'succeeded') {
      const now = new Date().toISOString();
      await supabase
        .from('payments')
        .update({ status: 'succeeded', confirmed_at: now, updated_at: now })
        .eq('id', payment.id);

      const { data: hasSlot, error: capErr } = await supabase.rpc('increment_event_registration', {
        p_event_id: reg.event_id,
      });

      if (capErr || !hasSlot) {
        await supabase
          .from('registrations')
          .update({ status: 'capacity_exceeded', updated_at: now })
          .eq('id', reg.id);
        return NextResponse.json({ status: 'capacity_exceeded' });
      }

      await supabase
        .from('registrations')
        .update({ status: 'confirmed', updated_at: now })
        .eq('id', reg.id);

      await issueAndEmailTicket(reg.id);

      return NextResponse.json({ status: 'confirmed' });
    }

    return NextResponse.json({
      status: remote.status === 'failed' ? 'failed' : 'pending_payment',
    });
  } catch (err) {
    console.error('[POST /api/payments/reconcile]', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

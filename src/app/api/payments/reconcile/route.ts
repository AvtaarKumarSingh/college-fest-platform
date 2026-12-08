import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { createServiceClient } from '@/lib/supabase/server';
import { fetchHyperswitchPaymentStatus } from '@/lib/payments/hyperswitch';
import { issueAndEmailTicket } from '@/lib/tickets/issue';

const reconcileSchema = z.object({
  registrationId: z.string().uuid(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = reconcileSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid registrationId' }, { status: 400 });
    }

    const supabase = createServiceClient();
    const { data: reg } = await supabase
      .from('registrations')
      .select('id, registration_code, status')
      .eq('id', parsed.data.registrationId)
      .single();

    if (!reg) {
      return NextResponse.json({ error: 'Registration not found' }, { status: 404 });
    }

    if (reg.status === 'confirmed') {
      const { data: ticket } = await supabase
        .from('tickets')
        .select('ticket_number, email_sent_at')
        .eq('registration_id', reg.id)
        .maybeSingle();

      return NextResponse.json({
        status: 'confirmed',
        registrationCode: reg.registration_code,
        ticketNumber: ticket?.ticket_number ?? null,
      });
    }

    const { data: payment } = await supabase
      .from('payments')
      .select('id, provider_payment_id, status')
      .eq('registration_id', reg.id)
      .maybeSingle();

    if (!payment?.provider_payment_id) {
      return NextResponse.json({ status: reg.status, registrationCode: reg.registration_code });
    }

    // Server-side verification with Hyperswitch (never trust frontend redirect)
    const remote = await fetchHyperswitchPaymentStatus(payment.provider_payment_id);

    if (remote.status === 'succeeded') {
      await supabase
        .from('payments')
        .update({ status: 'succeeded', updated_at: new Date().toISOString() })
        .eq('id', payment.id);

      await supabase
        .from('registrations')
        .update({ status: 'confirmed', updated_at: new Date().toISOString() })
        .eq('id', reg.id);

      const ticket = await issueAndEmailTicket(reg.id);

      return NextResponse.json({
        status: 'confirmed',
        registrationCode: reg.registration_code,
        ticketNumber: ticket.ticketNumber,
        emailSent: ticket.emailSent,
      });
    }

    return NextResponse.json({
      status: remote.status === 'failed' ? 'failed' : 'pending_payment',
      registrationCode: reg.registration_code,
    });
  } catch (err) {
    console.error('[POST /api/payments/reconcile]', err);
    return NextResponse.json({ error: 'Reconciliation failed' }, { status: 500 });
  }
}

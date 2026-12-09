import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { createServiceClient } from '@/lib/supabase/server';
import { encryptPII, generateRandomToken, sha256Hex } from '@/lib/crypto';
import { checkRateLimit } from '@/lib/rate-limit';
import { createHyperswitchPayment } from '@/lib/payments/hyperswitch';
import { issueAndEmailTicket } from '@/lib/tickets/issue';

const registrationSchema = z.object({
  eventId: z.string().uuid(),
  fullName: z.string().min(2).max(120),
  email: z.string().email().max(180),
  rollNumber: z.string().min(2).max(50),
  department: z.string().min(2).max(80),
  academicYear: z.string().min(1).max(30),
  phone: z.string().min(7).max(20).optional(),
  teamName: z.string().max(100).optional(),
  teamSize: z.number().int().min(1).max(20).default(1),
  customFields: z.record(z.string(), z.unknown()).optional(),
});

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get('cf-connecting-ip') ?? 'unknown';
    const rl = checkRateLimit(`reg:${ip}`, 15, 60_000);
    if (!rl.allowed) {
      return NextResponse.json({ error: 'Too many requests. Please wait a minute.' }, { status: 429 });
    }

    const body = await req.json();
    const parsed = registrationSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Invalid registration data', details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const supabase = createServiceClient();

    // 1. Fetch event
    const { data: event, error: eventErr } = await supabase
      .from('events')
      .select('id, title, fee_paise, currency, capacity, registered_count, is_team_event, min_team_size, max_team_size, require_phone, status')
      .eq('id', data.eventId)
      .single();

    if (eventErr || !event || event.status !== 'published') {
      return NextResponse.json({ error: 'Event not found or not open for registration' }, { status: 404 });
    }

    if (event.require_phone && !data.phone) {
      return NextResponse.json({ error: 'Phone number is required for this event' }, { status: 400 });
    }

    if (event.is_team_event) {
      if (data.teamSize < event.min_team_size || data.teamSize > event.max_team_size) {
        return NextResponse.json(
          { error: `Team size must be between ${event.min_team_size} and ${event.max_team_size}` },
          { status: 400 }
        );
      }
    }

    // 2. Check duplicate registration
    const emailHash = await sha256Hex(data.email);
    const rollHash = await sha256Hex(data.rollNumber);

    const { data: existing } = await supabase
      .from('registrations')
      .select('id, status')
      .eq('event_id', data.eventId)
      .eq('email_hash', emailHash)
      .maybeSingle();

    if (existing) {
      return NextResponse.json(
        { error: 'This email is already registered for this event.' },
        { status: 409 }
      );
    }

    const isFree = event.fee_paise === 0;

    // 3. Capacity check: only increment immediately for free events; paid events increment on payment confirmation
    if (isFree) {
      const { data: hasSlot, error: capErr } = await supabase.rpc('increment_event_registration', {
        p_event_id: data.eventId,
      });

      if (capErr || !hasSlot) {
        return NextResponse.json({ error: 'Event is at full capacity' }, { status: 409 });
      }
    } else if (event.registered_count >= event.capacity) {
      return NextResponse.json({ error: 'Event is at full capacity' }, { status: 409 });
    }

    // 4. Create registration & encrypted PII
    const registrationCode = `REG-${generateRandomToken(4).toUpperCase()}`;
    const pendingExpiresAt = isFree ? null : new Date(Date.now() + 15 * 60 * 1000).toISOString();

    const { data: reg, error: regErr } = await supabase
      .from('registrations')
      .insert({
        registration_code: registrationCode,
        event_id: data.eventId,
        email_hash: emailHash,
        roll_number_hash: rollHash,
        team_name: data.teamName ?? null,
        team_size: data.teamSize,
        status: isFree ? 'confirmed' : 'pending_payment',
        pending_expires_at: pendingExpiresAt,
      })
      .select('id, registration_code, status')
      .single();

    if (regErr || !reg) {
      return NextResponse.json({ error: 'Failed to create registration' }, { status: 500 });
    }

    const encrypted = await encryptPII({
      fullName: data.fullName,
      email: data.email,
      rollNumber: data.rollNumber,
      department: data.department,
      academicYear: data.academicYear,
      phone: data.phone,
      customFields: data.customFields ?? {},
    });

    await supabase.from('participant_data').insert({
      registration_id: reg.id,
      ...encrypted,
    });

    // 5. Free event -> issue ticket immediately
    if (isFree) {
      const ticket = await issueAndEmailTicket(reg.id);
      return NextResponse.json({
        registrationId: reg.id,
        registrationCode: reg.registration_code,
        status: 'confirmed',
        isFree: true,
        ticketNumber: ticket.ticketNumber,
        emailSent: ticket.emailSent,
      });
    }

    // 6. Paid event -> create Hyperswitch payment session
    const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
    const paymentSession = await createHyperswitchPayment({
      amountPaise: event.fee_paise,
      currency: event.currency,
      registrationId: reg.id,
      registrationCode: reg.registration_code,
      customerEmail: data.email,
      customerName: data.fullName,
      returnUrl: `${appUrl}/registration/confirmation?registrationId=${reg.id}`,
    });

    await supabase.from('payments').insert({
      registration_id: reg.id,
      provider: 'hyperswitch',
      provider_payment_id: paymentSession.providerPaymentId,
      client_secret: paymentSession.clientSecret,
      amount_paise: event.fee_paise,
      currency: event.currency,
      status: 'created',
    });

    return NextResponse.json({
      registrationId: reg.id,
      registrationCode: reg.registration_code,
      status: 'pending_payment',
      isFree: false,
      amountPaise: event.fee_paise,
      currency: event.currency,
      clientSecret: paymentSession.clientSecret,
      providerPaymentId: paymentSession.providerPaymentId,
    });
  } catch (err) {
    console.error('[POST /api/registrations]', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

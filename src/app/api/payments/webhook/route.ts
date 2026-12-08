import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { createServiceClient } from '@/lib/supabase/server';
import { verifyHyperswitchWebhookSignature } from '@/lib/payments/hyperswitch';
import { issueAndEmailTicket } from '@/lib/tickets/issue';

function verifyRazorpayWebhookSignature(
  rawBody: string,
  signature: string | null,
  secret: string | undefined
): boolean {
  if (!signature || !secret) return false;
  const expected = crypto.createHmac('sha256', secret).update(rawBody).digest('hex');
  const expectedBuf = Buffer.from(expected, 'utf8');
  const actualBuf = Buffer.from(signature, 'utf8');
  return expectedBuf.length === actualBuf.length && crypto.timingSafeEqual(expectedBuf, actualBuf);
}

async function handleRazorpayWebhook(req: NextRequest, rawBody: string, rzpSignature: string) {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
  if (!verifyRazorpayWebhookSignature(rawBody, rzpSignature, secret)) {
    return NextResponse.json({ error: 'Invalid Razorpay webhook signature' }, { status: 401 });
  }

  const payload = JSON.parse(rawBody) as {
    event?: string;
    payload?: {
      payment?: {
        entity?: {
          id?: string;
          order_id?: string;
          status?: string;
          notes?: { registration_id?: string };
        };
      };
      order?: {
        entity?: {
          id?: string;
          status?: string;
          notes?: { registration_id?: string };
        };
      };
    };
  };

  const eventType = payload.event ?? 'unknown';
  const paymentEntity = payload.payload?.payment?.entity;
  const orderEntity = payload.payload?.order?.entity;
  const paymentId = paymentEntity?.id;
  const registrationIdFromNotes =
    paymentEntity?.notes?.registration_id ?? orderEntity?.notes?.registration_id;

  const eventId =
    req.headers.get('x-razorpay-event-id') ??
    (paymentId ? `rzp_${eventType}_${paymentId}` : orderEntity?.id ? `rzp_${eventType}_${orderEntity.id}` : null);

  if (!eventId) {
    return NextResponse.json({ error: 'Malformed Razorpay webhook payload' }, { status: 400 });
  }

  const supabase = createServiceClient();

  const { error: idempErr } = await supabase.from('payment_webhook_events').insert({
    provider: 'razorpay',
    event_id: eventId,
    event_type: eventType,
    payload,
  });

  if (idempErr) {
    return NextResponse.json({ received: true, duplicate: true });
  }

  let payment: { id: string; registration_id: string; status: string } | null = null;

  if (paymentId) {
    const { data } = await supabase
      .from('payments')
      .select('id, registration_id, status')
      .eq('provider_payment_id', paymentId)
      .maybeSingle();
    payment = data;
  }

  if (!payment && registrationIdFromNotes) {
    const { data } = await supabase
      .from('payments')
      .select('id, registration_id, status')
      .eq('registration_id', registrationIdFromNotes)
      .maybeSingle();
    payment = data;
  }

  const targetRegistrationId = payment?.registration_id ?? registrationIdFromNotes;
  if (!targetRegistrationId) {
    return NextResponse.json({ received: true, ignored: 'payment_not_found' });
  }

  const now = new Date().toISOString();

  if (eventType === 'payment.captured' || eventType === 'order.paid') {
    if (payment) {
      await supabase
        .from('payments')
        .update({
          provider: 'razorpay',
          ...(paymentId ? { provider_payment_id: paymentId } : {}),
          status: 'succeeded',
          updated_at: now,
        })
        .eq('id', payment.id);
    }

    await supabase
      .from('registrations')
      .update({ status: 'confirmed', updated_at: now })
      .eq('id', targetRegistrationId);

    await issueAndEmailTicket(targetRegistrationId);
  } else if (eventType === 'payment.failed') {
    if (payment) {
      await supabase
        .from('payments')
        .update({ status: 'failed', updated_at: now })
        .eq('id', payment.id);
    }

    await supabase
      .from('registrations')
      .update({ status: 'failed', updated_at: now })
      .eq('id', targetRegistrationId);
  }

  return NextResponse.json({ received: true });
}

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    const rzpSignature = req.headers.get('x-razorpay-signature');
    if (rzpSignature) {
      return await handleRazorpayWebhook(req, rawBody, rzpSignature);
    }

    const signature = req.headers.get('x-webhook-signature-512') ?? req.headers.get('x-webhook-signature');

    const isValid = await verifyHyperswitchWebhookSignature(rawBody, signature);
    if (!isValid) {
      return NextResponse.json({ error: 'Invalid webhook signature' }, { status: 401 });
    }

    const payload = JSON.parse(rawBody) as {
      event_id?: string;
      event_type?: string;
      content?: {
        object?: {
          payment_id?: string;
          status?: string;
          metadata?: { registration_id?: string };
        };
      };
    };

    const eventId = payload.event_id;
    const eventType = payload.event_type ?? 'unknown';
    const paymentObj = payload.content?.object;

    if (!eventId || !paymentObj?.payment_id) {
      return NextResponse.json({ error: 'Malformed webhook payload' }, { status: 400 });
    }

    const supabase = createServiceClient();

    // Idempotency check via UNIQUE(event_id)
    const { error: idempErr } = await supabase.from('payment_webhook_events').insert({
      provider: 'hyperswitch',
      event_id: eventId,
      event_type: eventType,
      payload,
    });

    if (idempErr) {
      // Duplicate webhook already processed
      return NextResponse.json({ received: true, duplicate: true });
    }

    const { data: payment } = await supabase
      .from('payments')
      .select('id, registration_id, status')
      .eq('provider_payment_id', paymentObj.payment_id)
      .maybeSingle();

    if (!payment) {
      return NextResponse.json({ received: true, ignored: 'payment_not_found' });
    }

    if (eventType === 'payment_intent.succeeded' || paymentObj.status === 'succeeded') {
      await supabase
        .from('payments')
        .update({ status: 'succeeded', updated_at: new Date().toISOString() })
        .eq('id', payment.id);

      await supabase
        .from('registrations')
        .update({ status: 'confirmed', updated_at: new Date().toISOString() })
        .eq('id', payment.registration_id);

      await issueAndEmailTicket(payment.registration_id);
    } else if (eventType === 'payment_intent.payment_failed' || paymentObj.status === 'failed') {
      await supabase
        .from('payments')
        .update({ status: 'failed', updated_at: new Date().toISOString() })
        .eq('id', payment.id);

      await supabase
        .from('registrations')
        .update({ status: 'failed', updated_at: new Date().toISOString() })
        .eq('id', payment.registration_id);
    }

    return NextResponse.json({ received: true });
  } catch (err) {
    console.error('[POST /api/payments/webhook]', err);
    return NextResponse.json({ error: 'Webhook processing failed' }, { status: 500 });
  }
}

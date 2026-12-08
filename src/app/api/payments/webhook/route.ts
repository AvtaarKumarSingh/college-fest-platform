import { NextRequest, NextResponse } from 'next/server';
import { createServiceClient } from '@/lib/supabase/server';
import { verifyHyperswitchWebhookSignature } from '@/lib/payments/hyperswitch';
import { issueAndEmailTicket } from '@/lib/tickets/issue';

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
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

/**
 * Ignitia 2027 — PSIT Kanpur Fest Platform
 * Author: Pranjal Yadav (github.com/pranjal2410719) · Team Braynix (braynix.in)
 */

import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { createServiceClient } from '@/lib/supabase/server';
import { issueAndEmailTicket } from '@/lib/tickets/issue';

export async function POST(req: NextRequest) {
  try {
    const keyId = process.env.RAZORPAY_KEY_ID?.trim();
    const keySecret = process.env.RAZORPAY_KEY_SECRET?.trim();
    if (!keyId || !keySecret) {
      return NextResponse.json(
        { error: 'Razorpay credentials are not configured' },
        { status: 500 }
      );
    }

    const body = await req.json();
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, registrationId } = body ?? {};

    if (
      typeof razorpay_order_id !== 'string' ||
      !razorpay_order_id ||
      typeof razorpay_payment_id !== 'string' ||
      !razorpay_payment_id ||
      typeof razorpay_signature !== 'string' ||
      !razorpay_signature ||
      typeof registrationId !== 'string' ||
      !registrationId
    ) {
      return NextResponse.json(
        { error: 'Missing required payment verification fields' },
        { status: 400 }
      );
    }

    const expectedSignature = crypto
      .createHmac('sha256', keySecret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex');

    const expectedBuf = Buffer.from(expectedSignature, 'utf8');
    const actualBuf = Buffer.from(razorpay_signature, 'utf8');

    const isValid =
      expectedBuf.length === actualBuf.length &&
      crypto.timingSafeEqual(expectedBuf, actualBuf);

    if (!isValid) {
      return NextResponse.json(
        { success: false, error: 'Invalid payment signature' },
        { status: 400 }
      );
    }

    const supabase = createServiceClient();
    const now = new Date().toISOString();

    // Fetch payment + registration + event fee
    const { data: paymentRow, error: payFetchErr } = await supabase
      .from('payments')
      .select('id, provider_order_id, amount_paise, status, confirmed_at')
      .eq('registration_id', registrationId)
      .single();

    if (payFetchErr || !paymentRow) {
      return NextResponse.json(
        { error: 'Payment record not found' },
        { status: 404 }
      );
    }

    // Idempotency: if already confirmed, return success immediately
    if (paymentRow.confirmed_at) {
      const ticket = await issueAndEmailTicket(registrationId);
      return NextResponse.json({
        success: true,
        verified: true,
        order_id: razorpay_order_id,
        payment_id: razorpay_payment_id,
        ticketNumber: ticket.ticketNumber,
        emailSent: ticket.emailSent,
      });
    }

    // Check order ownership
    if (paymentRow.provider_order_id !== razorpay_order_id) {
      return NextResponse.json(
        { error: 'Order mismatch' },
        { status: 400 }
      );
    }

    const { data: reg, error: regFetchErr } = await supabase
      .from('registrations')
      .select('id, event_id, status, pending_expires_at, events(fee_paise)')
      .eq('id', registrationId)
      .single();

    if (regFetchErr || !reg) {
      return NextResponse.json(
        { error: 'Registration not found' },
        { status: 404 }
      );
    }

    // Expiry check: if pending_expires_at < now() and payment never succeeded, mark expired
    if (
      reg.pending_expires_at &&
      new Date(reg.pending_expires_at) < new Date() &&
      paymentRow.status !== 'succeeded'
    ) {
      await supabase
        .from('registrations')
        .update({ status: 'expired', updated_at: now })
        .eq('id', registrationId);

      return NextResponse.json(
        { error: 'Registration has expired' },
        { status: 410 }
      );
    }

    const eventInfo = Array.isArray(reg.events) ? reg.events[0] : reg.events;
    const expectedFeePaise = Number(eventInfo?.fee_paise ?? 0);

    // Server-side verification against Razorpay Payments API
    const rzpRes = await fetch(
      `https://api.razorpay.com/v1/payments/${encodeURIComponent(razorpay_payment_id)}`,
      {
        headers: {
          Authorization: `Basic ${btoa(`${keyId}:${keySecret}`)}`,
        },
      }
    );

    if (!rzpRes.ok) {
      return NextResponse.json(
        { error: 'Failed to verify payment with provider' },
        { status: 502 }
      );
    }

    const rzpPayment = (await rzpRes.json()) as {
      status: string;
      amount: number;
      order_id: string;
    };

    if (
      rzpPayment.status !== 'captured' ||
      rzpPayment.amount !== paymentRow.amount_paise ||
      rzpPayment.amount !== expectedFeePaise ||
      rzpPayment.order_id !== paymentRow.provider_order_id
    ) {
      return NextResponse.json(
        { error: 'Payment verification failed: amount, status, or order mismatch' },
        { status: 400 }
      );
    }

    // Mark payment succeeded & confirmed_at
    const { error: payErr } = await supabase
      .from('payments')
      .update({
        provider: 'razorpay',
        provider_payment_id: razorpay_payment_id,
        status: 'succeeded',
        confirmed_at: now,
        updated_at: now,
      })
      .eq('id', paymentRow.id);

    if (payErr) {
      return NextResponse.json(
        { error: 'Failed to update payment record' },
        { status: 500 }
      );
    }

    // Atomic capacity increment at payment confirmation
    const { data: hasSlot, error: capErr } = await supabase.rpc('increment_event_registration', {
      p_event_id: reg.event_id,
    });

    if (capErr || !hasSlot) {
      await supabase
        .from('registrations')
        .update({ status: 'capacity_exceeded', updated_at: now })
        .eq('id', registrationId);

      return NextResponse.json(
        {
          success: false,
          status: 'capacity_exceeded',
          error: 'Event capacity exceeded. Your payment was recorded; please contact support for a refund.',
        },
        { status: 409 }
      );
    }

    const { error: regErr } = await supabase
      .from('registrations')
      .update({ status: 'confirmed', updated_at: now })
      .eq('id', registrationId);

    if (regErr) {
      return NextResponse.json(
        { error: 'Failed to confirm registration' },
        { status: 500 }
      );
    }

    const ticket = await issueAndEmailTicket(registrationId);

    return NextResponse.json({
      success: true,
      verified: true,
      order_id: razorpay_order_id,
      payment_id: razorpay_payment_id,
      ticketNumber: ticket.ticketNumber,
      emailSent: ticket.emailSent,
    });
  } catch {
    return NextResponse.json(
      { error: 'Failed to verify payment' },
      { status: 500 }
    );
  }
}

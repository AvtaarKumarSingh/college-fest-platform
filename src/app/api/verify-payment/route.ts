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
    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    if (!keySecret) {
      return NextResponse.json(
        { error: 'Razorpay secret is not configured' },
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
      !razorpay_signature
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

    if (typeof registrationId === 'string' && registrationId) {
      const supabase = createServiceClient();
      const now = new Date().toISOString();

      const { error: payErr } = await supabase
        .from('payments')
        .update({
          provider: 'razorpay',
          provider_payment_id: razorpay_payment_id,
          status: 'succeeded',
          updated_at: now,
        })
        .eq('registration_id', registrationId);

      if (payErr) {
        return NextResponse.json(
          { error: 'Failed to update payment record' },
          { status: 500 }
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
        pdfBase64: ticket.pdfBase64,
        filename: `ticket-${ticket.ticketNumber}.pdf`,
      });
    }

    return NextResponse.json({
      success: true,
      verified: true,
      order_id: razorpay_order_id,
      payment_id: razorpay_payment_id,
    });
  } catch {
    return NextResponse.json(
      { error: 'Failed to verify payment' },
      { status: 500 }
    );
  }
}

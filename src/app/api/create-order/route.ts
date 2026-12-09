/**
 * Ignitia 2027 — PSIT Kanpur Fest Platform
 * Author: Pranjal Yadav (github.com/pranjal2410719) · Team Braynix (braynix.in)
 */

import { NextRequest, NextResponse } from 'next/server';
import { createServiceClient } from '@/lib/supabase/server';

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function POST(req: NextRequest) {
  try {
    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json(
        { error: 'Invalid JSON body' },
        { status: 400 }
      );
    }

    const rawId =
      typeof body === 'object' && body !== null && 'registrationId' in body
        ? (body as { registrationId: unknown }).registrationId
        : undefined;
    const registrationId = typeof rawId === 'string' ? rawId.trim() : '';

    if (!registrationId || !UUID_RE.test(registrationId)) {
      return NextResponse.json(
        { error: 'Valid registrationId (UUID) is required' },
        { status: 400 }
      );
    }

    const keyId = process.env.RAZORPAY_KEY_ID?.trim();
    const keySecret = process.env.RAZORPAY_KEY_SECRET?.trim();

    if (!keyId || !keySecret) {
      return NextResponse.json(
        { error: 'Razorpay credentials are not configured' },
        { status: 401 }
      );
    }

    const supabase = createServiceClient();

    // Look up registration + event server-side; never trust client-supplied amount/currency
    const { data: reg, error: regErr } = await supabase
      .from('registrations')
      .select('id, registration_code, status, pending_expires_at, events(fee_paise, currency)')
      .eq('id', registrationId)
      .single();

    if (regErr || !reg) {
      return NextResponse.json(
        { error: 'Registration not found' },
        { status: 404 }
      );
    }

    if (reg.status === 'expired' || (reg.pending_expires_at && new Date(reg.pending_expires_at) < new Date())) {
      return NextResponse.json(
        { error: 'Registration has expired' },
        { status: 410 }
      );
    }

    const eventInfo = Array.isArray(reg.events) ? reg.events[0] : reg.events;
    const amount = Number(eventInfo?.fee_paise ?? 0);
    const currency = eventInfo?.currency || 'INR';

    if (!Number.isFinite(amount) || amount < 100) {
      return NextResponse.json(
        { error: 'Invalid event fee for payment order' },
        { status: 400 }
      );
    }

    // Idempotent create: return existing unexpired provider_order_id if present
    const { data: existingPayment } = await supabase
      .from('payments')
      .select('id, provider_order_id, amount_paise, currency, confirmed_at')
      .eq('registration_id', registrationId)
      .maybeSingle();

    if (existingPayment?.provider_order_id) {
      return NextResponse.json({
        order_id: existingPayment.provider_order_id,
        amount: existingPayment.amount_paise ?? amount,
        currency: existingPayment.currency ?? currency,
        key_id: keyId,
      });
    }

    const receipt = reg.registration_code || `reg_${registrationId.slice(0, 12)}`;

    const res = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: {
        Authorization: `Basic ${btoa(`${keyId}:${keySecret}`)}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount: Math.round(amount),
        currency,
        receipt,
      }),
    });

    if (res.status === 401) {
      return NextResponse.json(
        { error: 'Razorpay authentication failed' },
        { status: 401 }
      );
    }

    if (!res.ok) {
      return NextResponse.json(
        { error: 'Failed to create Razorpay order' },
        { status: 500 }
      );
    }

    const order = (await res.json()) as { id: string; amount: number; currency: string };

    if (existingPayment) {
      await supabase
        .from('payments')
        .update({
          provider_order_id: order.id,
          amount_paise: Math.round(amount),
          currency,
          updated_at: new Date().toISOString(),
        })
        .eq('id', existingPayment.id);
    } else {
      await supabase.from('payments').insert({
        registration_id: registrationId,
        provider: 'razorpay',
        provider_order_id: order.id,
        amount_paise: Math.round(amount),
        currency,
        status: 'created',
      });
    }

    return NextResponse.json({
      order_id: order.id,
      amount: order.amount,
      currency: order.currency,
      key_id: keyId,
    });
  } catch {
    return NextResponse.json(
      { error: 'Failed to create Razorpay order' },
      { status: 500 }
    );
  }
}

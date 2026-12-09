import { verifyHmacSha256 } from '../crypto';

export interface CreatePaymentSessionInput {
  amountPaise: number;
  currency: string;
  registrationId: string;
  registrationCode: string;
  customerEmail: string;
  customerName: string;
  returnUrl: string;
}

export interface PaymentSessionResult {
  providerPaymentId: string;
  clientSecret: string;
  status: string;
}

function isStubMode(apiKey?: string): apiKey is undefined | '' {
  return !apiKey || apiKey === 'your-hyperswitch-api-key';
}

export async function createHyperswitchPayment(
  input: CreatePaymentSessionInput
): Promise<PaymentSessionResult> {
  const apiKey = process.env.HYPERSWITCH_API_KEY;
  const baseUrl = process.env.HYPERSWITCH_BASE_URL || 'https://sandbox.hyperswitch.io';

  if (isStubMode(apiKey)) {
    if (process.env.NODE_ENV === 'production') {
      throw new Error('HYPERSWITCH_API_KEY is missing or placeholder in production');
    }
    // shortcut: placeholder payment session until real Hyperswitch credentials are configured
    return {
      providerPaymentId: `stub_pay_${input.registrationId}`,
      clientSecret: `stub_secret_${input.registrationId}`,
      status: 'succeeded',
    };
  }

  const res = await fetch(`${baseUrl}/payments`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'api-key': apiKey as string,
    },
    body: JSON.stringify({
      amount: input.amountPaise,
      currency: input.currency,
      confirm: false,
      capture_method: 'automatic',
      customer_id: input.registrationId,
      email: input.customerEmail,
      name: input.customerName,
      description: `Fest Registration ${input.registrationCode}`,
      return_url: input.returnUrl,
      metadata: {
        registration_id: input.registrationId,
        registration_code: input.registrationCode,
      },
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Hyperswitch create payment failed (${res.status}): ${errText}`);
  }

  const data = (await res.json()) as {
    payment_id: string;
    client_secret: string;
    status: string;
  };

  return {
    providerPaymentId: data.payment_id,
    clientSecret: data.client_secret,
    status: data.status,
  };
}

export async function fetchHyperswitchPaymentStatus(
  providerPaymentId: string
): Promise<{ status: string; amount: number; currency: string }> {
  const apiKey = process.env.HYPERSWITCH_API_KEY;
  const baseUrl = process.env.HYPERSWITCH_BASE_URL || 'https://sandbox.hyperswitch.io';

  if (!apiKey || isStubMode(apiKey) || providerPaymentId.startsWith('stub_pay_')) {
    if (process.env.NODE_ENV === 'production') {
      throw new Error('HYPERSWITCH_API_KEY is missing or placeholder in production');
    }
    return { status: 'succeeded', amount: 0, currency: 'INR' };
  }

  const res = await fetch(`${baseUrl}/payments/${encodeURIComponent(providerPaymentId)}`, {
    headers: { 'api-key': apiKey as string },
  });

  if (!res.ok) {
    throw new Error(`Hyperswitch status check failed (${res.status})`);
  }

  const data = (await res.json()) as { status: string; amount: number; currency: string };
  return data;
}

export async function verifyHyperswitchWebhookSignature(
  rawBody: string,
  signatureHeader: string | null
): Promise<boolean> {
  const secret = process.env.HYPERSWITCH_WEBHOOK_SECRET;
  if (!secret || !signatureHeader) return false;
  return verifyHmacSha256(secret, rawBody, signatureHeader);
}

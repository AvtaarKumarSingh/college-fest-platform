'use client';

import { useState } from 'react';

interface RazorpayResponse {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}

interface RazorpayFailedResponse {
  error?: {
    description?: string;
    reason?: string;
  };
}

interface RazorpayInstance {
  open: () => void;
  on: (event: string, callback: (response: RazorpayFailedResponse) => void) => void;
}

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => RazorpayInstance;
  }
}

interface RazorpayCheckoutProps {
  amountPaise?: number;
  currency?: string;
  receipt?: string;
  name?: string;
  description?: string;
  buttonText?: string;
}

export function RazorpayCheckout({
  amountPaise = 50000,
  currency = 'INR',
  receipt,
  name = 'Ignitia 2026',
  description = 'Event Pass Payment',
  buttonText = 'Pay with Razorpay',
}: RazorpayCheckoutProps) {
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handlePayment = async () => {
    setLoading(true);
    setStatusMessage(null);
    setErrorMessage(null);

    try {
      const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
      if (!keyId) {
        throw new Error('Razorpay public key is not configured.');
      }

      if (!window.Razorpay) {
        throw new Error('Razorpay SDK failed to load. Please refresh and try again.');
      }

      const orderRes = await fetch('/api/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: amountPaise,
          currency,
          receipt: receipt ?? `receipt_${Date.now()}`,
        }),
      });

      const orderData = await orderRes.json();
      if (!orderRes.ok) {
        throw new Error(orderData?.error || 'Could not create payment order.');
      }

      const rzp = new window.Razorpay({
        key: keyId,
        amount: orderData.amount,
        currency: orderData.currency,
        name,
        description,
        order_id: orderData.order_id,
        handler: async (response: RazorpayResponse) => {
          try {
            const verifyRes = await fetch('/api/verify-payment', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_order_id: response.razorpay_order_id,
                razorpay_signature: response.razorpay_signature,
              }),
            });

            const verifyData = await verifyRes.json();
            if (!verifyRes.ok || !verifyData.verified) {
              setErrorMessage(verifyData?.error || 'Payment signature verification failed.');
              return;
            }

            setStatusMessage(`Payment verified! Payment ID: ${response.razorpay_payment_id}`);
          } catch {
            setErrorMessage('Failed to verify payment with server.');
          } finally {
            setLoading(false);
          }
        },
        modal: {
          ondismiss: () => {
            setLoading(false);
            setErrorMessage('Payment cancelled by user.');
          },
        },
      });

      rzp.on('payment.failed', (response: RazorpayFailedResponse) => {
        setLoading(false);
        setErrorMessage(
          response?.error?.description || 'Payment failed. Please try again.'
        );
      });

      rzp.open();
    } catch (err: unknown) {
      setLoading(false);
      setErrorMessage(err instanceof Error ? err.message : 'Unexpected payment error.');
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <button
        type="button"
        onClick={handlePayment}
        disabled={loading}
        className="rounded-lg bg-[#fb229e] px-6 py-3 font-semibold text-white transition hover:bg-[#e01a8b] disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? 'Processing...' : buttonText}
      </button>

      {statusMessage && (
        <p className="rounded-md border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-300">
          {statusMessage}
        </p>
      )}

      {errorMessage && (
        <p className="rounded-md border border-red-500/40 bg-red-500/10 px-4 py-2 text-sm text-red-300">
          {errorMessage}
        </p>
      )}
    </div>
  );
}

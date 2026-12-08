'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle2, Clock, XCircle } from 'lucide-react';

function ConfirmationContent() {
  const params = useSearchParams();
  const registrationId = params.get('registrationId');
  const code = params.get('code');
  const ticket = params.get('ticket');

  const [status, setStatus] = useState<'loading' | 'confirmed' | 'pending_payment' | 'failed'>(
    ticket ? 'confirmed' : 'loading'
  );
  const [ticketNumber, setTicketNumber] = useState<string | null>(ticket);
  const [regCode, setRegCode] = useState<string | null>(code);

  useEffect(() => {
    if (!registrationId || ticket) return;

    fetch('/api/payments/reconcile', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ registrationId }),
    })
      .then((r) => r.json())
      .then((data) => {
        setStatus(data.status || 'pending_payment');
        if (data.ticketNumber) setTicketNumber(data.ticketNumber);
        if (data.registrationCode) setRegCode(data.registrationCode);
      })
      .catch(() => setStatus('pending_payment'));
  }, [registrationId, ticket]);

  return (
    <div className="mx-auto max-w-xl px-4 py-16 text-center">
      <div className="rounded-2xl border border-zinc-200 bg-white p-8">
        {status === 'confirmed' && (
          <>
            <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
            <h1 className="mt-4 text-2xl font-bold text-zinc-950">Registration Confirmed</h1>
            <p className="mt-2 text-sm text-zinc-600">
              Your digital PDF ticket has been generated and sent to your registered email address.
            </p>
            <div className="mt-6 rounded-xl bg-zinc-50 p-4 text-left text-sm">
              {regCode && (
                <p>
                  <span className="font-semibold text-zinc-700">Registration ID:</span> {regCode}
                </p>
              )}
              {ticketNumber && (
                <p className="mt-1">
                  <span className="font-semibold text-zinc-700">Ticket Number:</span> {ticketNumber}
                </p>
              )}
            </div>
          </>
        )}

        {status === 'loading' && (
          <>
            <Clock className="mx-auto h-12 w-12 animate-pulse text-[#e85926]" />
            <h1 className="mt-4 text-2xl font-bold text-zinc-950">Verifying Payment...</h1>
            <p className="mt-2 text-sm text-zinc-600">
              Please wait while we confirm your transaction with the payment gateway.
            </p>
          </>
        )}

        {status === 'pending_payment' && (
          <>
            <Clock className="mx-auto h-12 w-12 text-amber-500" />
            <h1 className="mt-4 text-2xl font-bold text-zinc-950">Payment Pending</h1>
            <p className="mt-2 text-sm text-zinc-600">
              Your registration ({regCode}) is awaiting payment confirmation. Once verified, your ticket will be emailed automatically.
            </p>
          </>
        )}

        {status === 'failed' && (
          <>
            <XCircle className="mx-auto h-12 w-12 text-red-600" />
            <h1 className="mt-4 text-2xl font-bold text-zinc-950">Payment Failed</h1>
            <p className="mt-2 text-sm text-zinc-600">
              Your payment could not be completed. Please try registering again.
            </p>
          </>
        )}

        <div className="mt-8 flex justify-center gap-4">
          <Link
            href="/events"
            className="rounded-xl bg-zinc-950 px-5 py-2.5 text-sm font-semibold text-white hover:bg-zinc-800"
          >
            Browse Events
          </Link>
          <Link
            href="/tickets/recover"
            className="rounded-xl border border-zinc-200 px-5 py-2.5 text-sm font-semibold text-zinc-700 hover:bg-zinc-50"
          >
            Recover Ticket
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function ConfirmationPage() {
  return (
    <Suspense fallback={<div className="py-20 text-center text-sm text-zinc-500">Loading...</div>}>
      <ConfirmationContent />
    </Suspense>
  );
}

'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle2, Clock, Download, XCircle } from 'lucide-react';

function downloadPdfFromBase64(base64: string, filename: string) {
  const bytes = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
  const blob = new Blob([bytes], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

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
  const [pdfData, setPdfData] = useState<{ pdfBase64: string; filename: string } | null>(null);

  useEffect(() => {
    if (!ticketNumber) return;
    try {
      const raw = sessionStorage.getItem(`ticket_pdf_${ticketNumber}`);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed?.pdfBase64) {
          setPdfData({
            pdfBase64: parsed.pdfBase64,
            filename: parsed.filename || `ticket-${ticketNumber}.pdf`,
          });
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, [ticketNumber]);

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
    <div className="min-h-screen pt-28 pb-16 px-4 text-center">
      <div className="mx-auto max-w-xl rounded-2xl border border-white/15 bg-[#0d0914]/90 p-8 text-white shadow-2xl backdrop-blur-xl">
        {status === 'confirmed' && (
          <>
            <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-400" />
            <h1 className="mt-4 font-calistoga text-3xl tracking-wide text-white">Registration Confirmed</h1>
            <p className="mt-2 text-sm text-white/70">
              Your digital PDF ticket has been generated and sent to your registered email address.
            </p>
            <div className="mt-6 rounded-xl border border-white/10 bg-white/5 p-4 text-left text-sm">
              {regCode && (
                <p>
                  <span className="font-semibold text-white/70">Registration ID:</span>{' '}
                  <span className="text-white">{regCode}</span>
                </p>
              )}
              {ticketNumber && (
                <p className="mt-1">
                  <span className="font-semibold text-white/70">Ticket Number:</span>{' '}
                  <span className="text-white">{ticketNumber}</span>
                </p>
              )}
            </div>
          </>
        )}

        {status === 'loading' && (
          <>
            <Clock className="mx-auto h-12 w-12 animate-pulse text-[#fb229e]" />
            <h1 className="mt-4 font-calistoga text-3xl tracking-wide text-white">Verifying Payment...</h1>
            <p className="mt-2 text-sm text-white/70">
              Please wait while we confirm your transaction with the payment gateway.
            </p>
          </>
        )}

        {status === 'pending_payment' && (
          <>
            <Clock className="mx-auto h-12 w-12 text-[#e7581f]" />
            <h1 className="mt-4 font-calistoga text-3xl tracking-wide text-white">Payment Pending</h1>
            <p className="mt-2 text-sm text-white/70">
              Your registration ({regCode}) is awaiting payment confirmation. Once verified, your ticket will be emailed automatically.
            </p>
          </>
        )}

        {status === 'failed' && (
          <>
            <XCircle className="mx-auto h-12 w-12 text-red-400" />
            <h1 className="mt-4 font-calistoga text-3xl tracking-wide text-white">Payment Failed</h1>
            <p className="mt-2 text-sm text-white/70">
              Your payment could not be completed. Please try registering again.
            </p>
          </>
        )}

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          {status === 'confirmed' && pdfData && (
            <button
              type="button"
              onClick={() => downloadPdfFromBase64(pdfData.pdfBase64, pdfData.filename)}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-lg transition hover:bg-emerald-400"
            >
              <Download className="h-4 w-4" />
              Download PDF Ticket
            </button>
          )}
          <Link
            href="/events"
            className="rounded-xl bg-gradient-to-r from-[#fb229e] to-[#e7581f] px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition hover:opacity-90"
          >
            Browse Events
          </Link>
          <Link
            href="/tickets/recover"
            className="rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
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
    <Suspense fallback={<div className="min-h-screen pt-28 pb-16 text-center text-sm text-white/60">Loading...</div>}>
      <ConfirmationContent />
    </Suspense>
  );
}

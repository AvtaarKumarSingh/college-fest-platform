'use client';

import { useState } from 'react';
import { Download, Ticket } from 'lucide-react';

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

export default function RecoverTicketPage() {
  const [email, setEmail] = useState('');
  const [registrationCode, setRegistrationCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{
    ok: boolean;
    message: string;
    pdfBase64?: string;
    ticketNumber?: string;
    filename?: string;
  } | null>(null);

  async function handleRecover(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const res = await fetch('/api/tickets/recover', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, registrationCode }),
      });
      const data = await res.json();
      const filename = data.filename || (data.ticketNumber ? `ticket-${data.ticketNumber}.pdf` : 'ticket.pdf');
      setResult({
        ok: res.ok,
        message: data.message || data.error || 'Request processed.',
        pdfBase64: data.pdfBase64,
        ticketNumber: data.ticketNumber,
        filename,
      });
      if (res.ok && data.pdfBase64) {
        downloadPdfFromBase64(data.pdfBase64, filename);
      }
    } catch {
      setResult({ ok: false, message: 'Network error. Please try again.' });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen pt-28 pb-16 px-4">
      <div className="mx-auto max-w-md rounded-2xl border border-white/15 bg-[#0d0914]/90 p-8 text-white shadow-2xl backdrop-blur-xl">
        <div className="flex items-center gap-2 text-[#fb229e]">
          <Ticket className="h-5 w-5" />
          <span className="text-xs font-bold uppercase tracking-wider">Ticket Recovery</span>
        </div>
        <h1 className="mt-2 font-calistoga text-3xl tracking-wide text-white">Get Your Digital Pass</h1>
        <p className="mt-2 text-sm text-white/70">
          Enter your registered email and registration ID. We will regenerate your PDF ticket for immediate download and email it if configured.
        </p>

        {result && (
          <div
            className={`mt-4 rounded-xl border px-3 py-2.5 text-sm ${
              result.ok
                ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                : 'border-red-500/30 bg-red-500/10 text-red-300'
            }`}
          >
            <p>{result.message}</p>
            {result.ok && result.pdfBase64 && (
              <button
                type="button"
                onClick={() => downloadPdfFromBase64(result.pdfBase64!, result.filename || 'ticket.pdf')}
                className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-500 px-3.5 py-2 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
              >
                <Download className="h-4 w-4" />
                Download PDF Ticket{result.ticketNumber ? ` (${result.ticketNumber})` : ''}
              </button>
            )}
          </div>
        )}

        <form onSubmit={handleRecover} className="mt-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-white/70">Registered Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder-white/40 outline-none transition focus:border-[#fb229e]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-white/70">Registration ID</label>
            <input
              type="text"
              required
              placeholder="e.g. REG-A1B2C3D4"
              value={registrationCode}
              onChange={(e) => setRegistrationCode(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm uppercase text-white placeholder-white/40 outline-none transition focus:border-[#fb229e]"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-gradient-to-r from-[#fb229e] to-[#e7581f] px-4 py-3 text-sm font-semibold text-white shadow-lg transition hover:opacity-90 disabled:opacity-50"
          >
            {loading ? 'Regenerating...' : 'Regenerate & Download Ticket'}
          </button>
        </form>
      </div>
    </div>
  );
}

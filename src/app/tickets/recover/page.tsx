'use client';

import { useState } from 'react';
import { Ticket } from 'lucide-react';

export default function RecoverTicketPage() {
  const [email, setEmail] = useState('');
  const [registrationCode, setRegistrationCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; message: string } | null>(null);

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
      setResult({
        ok: res.ok,
        message: data.message || data.error || 'Request processed.',
      });
    } catch {
      setResult({ ok: false, message: 'Network error. Please try again.' });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <div className="rounded-2xl border border-zinc-200 bg-white p-8">
        <div className="flex items-center gap-2 text-[#e85926]">
          <Ticket className="h-5 w-5" />
          <span className="text-xs font-bold uppercase tracking-wider">Ticket Recovery</span>
        </div>
        <h1 className="mt-2 text-2xl font-bold text-zinc-950">Resend Your Digital Pass</h1>
        <p className="mt-1 text-sm text-zinc-600">
          Enter your registered email and registration ID. We will regenerate your PDF ticket and email it to you.
        </p>

        {result && (
          <div
            className={`mt-4 rounded-lg border px-3 py-2 text-sm ${
              result.ok
                ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                : 'border-red-200 bg-red-50 text-red-700'
            }`}
          >
            {result.message}
          </div>
        )}

        <form onSubmit={handleRecover} className="mt-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase text-zinc-600">Registered Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-zinc-600">Registration ID</label>
            <input
              type="text"
              required
              placeholder="e.g. REG-A1B2C3D4"
              value={registrationCode}
              onChange={(e) => setRegistrationCode(e.target.value)}
              className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm uppercase"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-zinc-950 px-4 py-2.5 text-sm font-semibold text-white hover:bg-zinc-800 disabled:opacity-50"
          >
            {loading ? 'Regenerating...' : 'Regenerate & Email Ticket'}
          </button>
        </form>
      </div>
    </div>
  );
}

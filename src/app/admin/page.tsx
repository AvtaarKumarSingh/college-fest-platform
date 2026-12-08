'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface OverviewData {
  staff: { fullName: string; role: string };
  stats: {
    totalEvents: number;
    totalConfirmedRegistrations: number;
    totalCheckins: number;
  };
  events: Array<{
    id: string;
    title: string;
    slug: string;
    status: string;
    capacity: number;
    registered_count: number;
    fee_paise: number;
  }>;
}

export default function AdminDashboardPage() {
  const [data, setData] = useState<OverviewData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [revokeTicket, setRevokeTicket] = useState('');
  const [revokeReason, setRevokeReason] = useState('');
  const [revokeMsg, setRevokeMsg] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/admin/overview')
      .then(async (r) => {
        if (!r.ok) {
          const d = await r.json().catch(() => ({}));
          throw new Error(d.error || 'Unauthorized');
        }
        return r.json();
      })
      .then(setData)
      .catch((e) => setError(e.message));
  }, []);

  async function handleRevoke(e: React.FormEvent) {
    e.preventDefault();
    setRevokeMsg(null);
    const res = await fetch('/api/admin/tickets/revoke', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ticketNumber: revokeTicket, reason: revokeReason }),
    });
    const d = await res.json();
    setRevokeMsg(res.ok ? `Ticket ${d.ticketNumber} revoked.` : d.error || 'Failed');
  }

  if (error) {
    return (
      <div className="mx-auto max-w-md px-4 py-16 text-center">
        <div className="rounded-2xl border border-zinc-200 bg-white p-8">
          <p className="text-sm text-zinc-700">{error}</p>
          <Link
            href="/staff/login"
            className="mt-4 inline-block rounded-xl bg-zinc-950 px-5 py-2.5 text-sm font-semibold text-white"
          >
            Go to Staff Login
          </Link>
        </div>
      </div>
    );
  }

  if (!data) {
    return <div className="py-16 text-center text-sm text-zinc-500">Loading dashboard...</div>;
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-zinc-950">Admin Dashboard</h1>
          <p className="text-sm text-zinc-600">
            Signed in as {data.staff.fullName} ({data.staff.role})
          </p>
        </div>
        <Link
          href="/scanner"
          className="rounded-xl bg-[#e85926] px-4 py-2 text-sm font-semibold text-white hover:bg-[#d14d1e]"
        >
          Open Volunteer Scanner
        </Link>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-3">
        <div className="rounded-2xl border border-zinc-200 bg-white p-6">
          <p className="text-xs font-semibold uppercase text-zinc-500">Events</p>
          <p className="mt-2 text-3xl font-extrabold text-zinc-950">{data.stats.totalEvents}</p>
        </div>
        <div className="rounded-2xl border border-zinc-200 bg-white p-6">
          <p className="text-xs font-semibold uppercase text-zinc-500">Confirmed Registrations</p>
          <p className="mt-2 text-3xl font-extrabold text-zinc-950">{data.stats.totalConfirmedRegistrations}</p>
        </div>
        <div className="rounded-2xl border border-zinc-200 bg-white p-6">
          <p className="text-xs font-semibold uppercase text-zinc-500">Total Check-Ins</p>
          <p className="mt-2 text-3xl font-extrabold text-zinc-950">{data.stats.totalCheckins}</p>
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 lg:col-span-2">
          <h2 className="text-lg font-bold text-zinc-950">Events Overview</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-zinc-200 text-xs uppercase text-zinc-500">
                  <th className="py-2">Event</th>
                  <th className="py-2">Status</th>
                  <th className="py-2">Capacity</th>
                  <th className="py-2">Fee</th>
                </tr>
              </thead>
              <tbody>
                {data.events.map((ev) => (
                  <tr key={ev.id} className="border-b border-zinc-100">
                    <td className="py-3 font-medium text-zinc-900">{ev.title}</td>
                    <td className="py-3 capitalize text-zinc-600">{ev.status}</td>
                    <td className="py-3 text-zinc-600">
                      {ev.registered_count}/{ev.capacity}
                    </td>
                    <td className="py-3 text-zinc-600">
                      {ev.fee_paise === 0 ? 'Free' : `₹${(ev.fee_paise / 100).toFixed(0)}`}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-6">
          <h2 className="text-lg font-bold text-zinc-950">Revoke Ticket</h2>
          <p className="mt-1 text-xs text-zinc-500">Super Admin only. Immediately blocks entry.</p>
          <form onSubmit={handleRevoke} className="mt-4 space-y-3">
            <input
              type="text"
              required
              placeholder="Ticket # (e.g. IGN-...)"
              value={revokeTicket}
              onChange={(e) => setRevokeTicket(e.target.value)}
              className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm"
            />
            <input
              type="text"
              required
              placeholder="Reason for revocation"
              value={revokeReason}
              onChange={(e) => setRevokeReason(e.target.value)}
              className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm"
            />
            <button
              type="submit"
              className="w-full rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
            >
              Revoke Ticket
            </button>
            {revokeMsg && <p className="text-xs text-zinc-700">{revokeMsg}</p>}
          </form>
        </div>
      </div>
    </div>
  );
}

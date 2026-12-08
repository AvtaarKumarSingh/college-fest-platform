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

  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [slugEdited, setSlugEdited] = useState(false);
  const [description, setDescription] = useState('');
  const [venue, setVenue] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [capacity, setCapacity] = useState('100');
  const [feeInr, setFeeInr] = useState('0');
  const [category, setCategory] = useState('competition');
  const [status, setStatus] = useState<'draft' | 'published'>('published');
  const [createMsg, setCreateMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [creating, setCreating] = useState(false);

  async function loadOverview() {
    const r = await fetch('/api/admin/overview');
    if (!r.ok) {
      const d = await r.json().catch(() => ({}));
      throw new Error(d.error || 'Unauthorized');
    }
    const d = await r.json();
    setData(d);
  }

  useEffect(() => {
    loadOverview().catch((e) => setError(e.message));
  }, []);

  function handleTitleChange(val: string) {
    setTitle(val);
    if (!slugEdited) {
      setSlug(
        val
          .toLowerCase()
          .trim()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-+|-+$/g, '')
      );
    }
  }

  async function handleCreateEvent(e: React.FormEvent) {
    e.preventDefault();
    setCreateMsg(null);
    const startDate = new Date(startTime);
    const endDate = new Date(endTime);
    if (Number.isNaN(startDate.getTime()) || Number.isNaN(endDate.getTime())) {
      setCreateMsg({ type: 'err', text: 'Please enter valid start and end times.' });
      return;
    }
    if (endDate <= startDate) {
      setCreateMsg({ type: 'err', text: 'End time must be after start time.' });
      return;
    }
    setCreating(true);
    try {
      const res = await fetch('/api/admin/events', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: title.trim(),
          slug: slug.trim(),
          description: description.trim(),
          venue: venue.trim(),
          start_time: startDate.toISOString(),
          end_time: endDate.toISOString(),
          capacity: Number(capacity),
          fee_paise: Math.max(0, Math.round((Number(feeInr) || 0) * 100)),
          category: category.trim() || 'competition',
          status,
        }),
      });
      const d = await res.json().catch(() => ({}));
      if (!res.ok) {
        setCreateMsg({ type: 'err', text: d.error || 'Failed to create event' });
        return;
      }
      setCreateMsg({ type: 'ok', text: `Event "${d.event?.title ?? title}" created (${status}).` });
      setTitle('');
      setSlug('');
      setSlugEdited(false);
      setDescription('');
      setVenue('');
      setStartTime('');
      setEndTime('');
      setCapacity('100');
      setFeeInr('0');
      await loadOverview();
    } catch {
      setCreateMsg({ type: 'err', text: 'Network error creating event' });
    } finally {
      setCreating(false);
    }
  }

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
      <div className="min-h-screen pt-28 pb-16 px-4">
        <div className="mx-auto max-w-md text-center">
          <div className="rounded-2xl border border-white/15 bg-[#0d0914]/90 p-8 text-white shadow-xl">
            <p className="text-sm text-white/80">{error}</p>
            <Link
              href="/staff/login"
              className="mt-5 inline-block rounded-xl bg-gradient-to-r from-[#fb229e] to-[#e7581f] px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              Go to Staff Login
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen pt-28 pb-16 px-4 text-center text-sm text-white/70">
        Loading dashboard...
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-28 pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-white">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white">Admin Dashboard</h1>
            <p className="text-sm text-white/70">
              Signed in as {data.staff.fullName} ({data.staff.role})
            </p>
          </div>
          <Link
            href="/scanner"
            className="rounded-xl bg-gradient-to-r from-[#fb229e] to-[#e7581f] px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            Open Volunteer Scanner
          </Link>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          <div className="rounded-2xl border border-white/15 bg-[#0d0914]/90 p-6">
            <p className="text-xs font-semibold uppercase text-white/60">Events</p>
            <p className="mt-2 text-3xl font-extrabold text-white">{data.stats.totalEvents}</p>
          </div>
          <div className="rounded-2xl border border-white/15 bg-[#0d0914]/90 p-6">
            <p className="text-xs font-semibold uppercase text-white/60">Confirmed Registrations</p>
            <p className="mt-2 text-3xl font-extrabold text-white">{data.stats.totalConfirmedRegistrations}</p>
          </div>
          <div className="rounded-2xl border border-white/15 bg-[#0d0914]/90 p-6">
            <p className="text-xs font-semibold uppercase text-white/60">Total Check-Ins</p>
            <p className="mt-2 text-3xl font-extrabold text-white">{data.stats.totalCheckins}</p>
          </div>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          <div className="rounded-2xl border border-white/15 bg-[#0d0914]/90 p-6 lg:col-span-2">
            <h2 className="text-lg font-bold text-white">Events Overview</h2>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-white/15 text-xs uppercase text-white/60">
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

        <div className="space-y-8">
          <div className="rounded-2xl border border-zinc-200 bg-white p-6">
            <h2 className="text-lg font-bold text-zinc-950">Create Event</h2>
            <p className="mt-1 text-xs text-zinc-500">Add and publish a new event.</p>
            <form onSubmit={handleCreateEvent} className="mt-4 space-y-3">
              <input
                type="text"
                required
                minLength={3}
                maxLength={140}
                placeholder="Event title"
                value={title}
                onChange={(e) => handleTitleChange(e.target.value)}
                className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm"
              />
              <input
                type="text"
                required
                minLength={3}
                maxLength={100}
                placeholder="URL slug (e.g. robo-wars)"
                value={slug}
                onChange={(e) => {
                  setSlugEdited(true);
                  setSlug(e.target.value);
                }}
                className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm"
              />
              <textarea
                required
                minLength={10}
                rows={3}
                placeholder="Description (min 10 chars)"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm"
              />
              <input
                type="text"
                required
                minLength={2}
                maxLength={120}
                placeholder="Venue"
                value={venue}
                onChange={(e) => setVenue(e.target.value)}
                className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm"
              />
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-medium text-zinc-500">Start</label>
                  <input
                    type="datetime-local"
                    required
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    className="w-full rounded-lg border border-zinc-300 px-2 py-1.5 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-zinc-500">End</label>
                  <input
                    type="datetime-local"
                    required
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                    className="w-full rounded-lg border border-zinc-300 px-2 py-1.5 text-xs"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-medium text-zinc-500">Capacity</label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={capacity}
                    onChange={(e) => setCapacity(e.target.value)}
                    className="w-full rounded-lg border border-zinc-300 px-3 py-1.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-zinc-500">Fee (₹)</label>
                  <input
                    type="number"
                    min={0}
                    step="1"
                    value={feeInr}
                    onChange={(e) => setFeeInr(e.target.value)}
                    className="w-full rounded-lg border border-zinc-300 px-3 py-1.5 text-sm"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-lg border border-zinc-300 px-2 py-2 text-sm"
                >
                  <option value="competition">Competition</option>
                  <option value="workshop">Workshop</option>
                  <option value="talk">Talk</option>
                  <option value="cultural">Cultural</option>
                </select>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as 'draft' | 'published')}
                  className="w-full rounded-lg border border-zinc-300 px-2 py-2 text-sm"
                >
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                </select>
              </div>
              <button
                type="submit"
                disabled={creating}
                className="w-full rounded-xl bg-zinc-950 px-4 py-2 text-sm font-semibold text-white hover:bg-zinc-800 disabled:opacity-50"
              >
                {creating ? 'Creating...' : 'Create Event'}
              </button>
              {createMsg && (
                <p className={`text-xs ${createMsg.type === 'ok' ? 'text-emerald-700' : 'text-red-600'}`}>
                  {createMsg.text}
                </p>
              )}
            </form>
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
    </div>
    </div>
  );
}

'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface StaffDirectoryMember {
  id: string;
  email: string;
  full_name: string;
  role: string;
  is_active: boolean;
  assigned_events: Array<{ id: string; title: string; slug: string }>;
}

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
  staffDirectory?: StaffDirectoryMember[];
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
        {/* Header + Quick Actions */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#fb229e]">
              Control Center
            </p>
            <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-white">
              Admin Dashboard
            </h1>
            <p className="mt-1 text-sm text-white/75">
              Signed in as <span className="font-semibold text-white">{data.staff.fullName}</span>{' '}
              <span className="ml-1 inline-block rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-xs font-medium capitalize text-white/90">
                {data.staff.role}
              </span>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/events"
              className="rounded-xl border border-white/20 bg-[#161024] px-4 py-2.5 text-sm font-semibold text-white/90 transition-colors hover:border-white/40 hover:text-white"
            >
              View Public Events
            </Link>
            <Link
              href="/scanner"
              className="rounded-xl bg-gradient-to-r from-[#fb229e] to-[#e7581f] px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-[#fb229e]/20 transition-opacity hover:opacity-90"
            >
              Open Volunteer Scanner
            </Link>
          </div>
        </div>

        {/* 3-Column Stats Cards */}
        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          <div className="rounded-2xl border border-white/15 bg-[#0d0914]/90 p-6 shadow-xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-white/65">
              Total Events
            </p>
            <p className="mt-2 text-3xl font-extrabold text-white">{data.stats.totalEvents}</p>
          </div>
          <div className="rounded-2xl border border-white/15 bg-[#0d0914]/90 p-6 shadow-xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-white/65">
              Confirmed Registrations
            </p>
            <p className="mt-2 text-3xl font-extrabold text-white">
              {data.stats.totalConfirmedRegistrations}
            </p>
          </div>
          <div className="rounded-2xl border border-white/15 bg-[#0d0914]/90 p-6 shadow-xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-white/65">
              Total Check-Ins
            </p>
            <p className="mt-2 text-3xl font-extrabold text-white">{data.stats.totalCheckins}</p>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          {/* Events Overview Table */}
          <div className="rounded-2xl border border-white/15 bg-[#0d0914]/90 p-6 shadow-xl lg:col-span-2">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-bold text-white">Events Overview</h2>
                <p className="mt-0.5 text-xs text-white/60">
                  Live status, registration capacity, and entry fees.
                </p>
              </div>
              <span className="rounded-full border border-white/15 bg-[#161024] px-3 py-1 text-xs font-medium text-white/80">
                {data.events.length} {data.events.length === 1 ? 'event' : 'events'}
              </span>
            </div>

            <div className="mt-5 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-white/15 text-xs font-semibold uppercase tracking-wider text-white/65">
                    <th className="py-3 pr-4">Event</th>
                    <th className="py-3 px-3">Status</th>
                    <th className="py-3 px-3">Capacity</th>
                    <th className="py-3 pl-3 text-right">Fee</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {data.events.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="py-8 text-center text-sm text-white/60">
                        No events created yet.
                      </td>
                    </tr>
                  ) : (
                    data.events.map((ev) => {
                      const isPublished = ev.status === 'published';
                      const isFull = ev.registered_count >= ev.capacity;
                      return (
                        <tr
                          key={ev.id}
                          role="button"
                          tabIndex={0}
                          
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              
                            }
                          }}
                          className="transition-colors hover:bg-white/[0.05] focus:bg-white/[0.05] focus:outline-none"
                        >
                          <td className="py-3.5 pr-4">
                            <div className="font-semibold text-white">{ev.title}</div>
                            <div className="text-xs text-white/50">/{ev.slug}</div>
                          </td>
                          <td className="py-3.5 px-3">
                            <span
                              className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize ${
                                isPublished
                                  ? 'border-emerald-400/30 bg-emerald-500/15 text-emerald-300'
                                  : 'border-amber-400/30 bg-amber-500/15 text-amber-300'
                              }`}
                            >
                              {ev.status}
                            </span>
                          </td>
                          <td className="py-3.5 px-3">
                            <span
                              className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${
                                isFull
                                  ? 'border-red-400/30 bg-red-500/15 text-red-300'
                                  : 'border-white/15 bg-[#161024] text-white/85'
                              }`}
                            >
                              {ev.registered_count} / {ev.capacity}
                            </span>
                          </td>
                          <td className="py-3.5 pl-3 text-right">
                            <span
                              className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                                ev.fee_paise === 0
                                  ? 'border-[#fb229e]/30 bg-[#fb229e]/15 text-[#ff7bc7]'
                                  : 'border-white/15 bg-[#161024] text-white/90'
                              }`}
                            >
                              {ev.fee_paise === 0 ? 'Free' : `₹${(ev.fee_paise / 100).toFixed(0)}`}
                            </span>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right Column: Create Event + Revoke Ticket */}
          <div className="space-y-8">
            {/* Create Event Form */}
            <div className="rounded-2xl border border-white/15 bg-[#0d0914]/90 p-6 shadow-xl">
              <h2 className="text-lg font-bold text-white">Create Event</h2>
              <p className="mt-1 text-xs text-white/65">Add and publish a new event.</p>
              <form onSubmit={handleCreateEvent} className="mt-5 space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-white/80">
                    Event Title
                  </label>
                  <input
                    type="text"
                    required
                    minLength={3}
                    maxLength={140}
                    placeholder="e.g. Robo Wars"
                    value={title}
                    onChange={(e) => handleTitleChange(e.target.value)}
                    className="w-full rounded-xl border border-white/20 bg-[#161024] px-3.5 py-2 text-sm text-white placeholder:text-white/40 focus:border-[#fb229e] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-white/80">
                    URL Slug
                  </label>
                  <input
                    type="text"
                    required
                    minLength={3}
                    maxLength={100}
                    placeholder="e.g. robo-wars"
                    value={slug}
                    onChange={(e) => {
                      setSlugEdited(true);
                      setSlug(e.target.value);
                    }}
                    className="w-full rounded-xl border border-white/20 bg-[#161024] px-3.5 py-2 text-sm text-white placeholder:text-white/40 focus:border-[#fb229e] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-white/80">
                    Description
                  </label>
                  <textarea
                    required
                    minLength={10}
                    rows={3}
                    placeholder="Event details (min 10 chars)"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full rounded-xl border border-white/20 bg-[#161024] px-3.5 py-2 text-sm text-white placeholder:text-white/40 focus:border-[#fb229e] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-white/80">
                    Venue
                  </label>
                  <input
                    type="text"
                    required
                    minLength={2}
                    maxLength={120}
                    placeholder="e.g. Main Auditorium"
                    value={venue}
                    onChange={(e) => setVenue(e.target.value)}
                    className="w-full rounded-xl border border-white/20 bg-[#161024] px-3.5 py-2 text-sm text-white placeholder:text-white/40 focus:border-[#fb229e] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-white/80">
                      Start Time
                    </label>
                    <input
                      type="datetime-local"
                      required
                      value={startTime}
                      onChange={(e) => setStartTime(e.target.value)}
                      className="w-full rounded-xl border border-white/20 bg-[#161024] px-3 py-2 text-xs text-white [color-scheme:dark] focus:border-[#fb229e] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-white/80">
                      End Time
                    </label>
                    <input
                      type="datetime-local"
                      required
                      value={endTime}
                      onChange={(e) => setEndTime(e.target.value)}
                      className="w-full rounded-xl border border-white/20 bg-[#161024] px-3 py-2 text-xs text-white [color-scheme:dark] focus:border-[#fb229e] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-white/80">
                      Capacity
                    </label>
                    <input
                      type="number"
                      required
                      min={1}
                      value={capacity}
                      onChange={(e) => setCapacity(e.target.value)}
                      className="w-full rounded-xl border border-white/20 bg-[#161024] px-3.5 py-2 text-sm text-white placeholder:text-white/40 focus:border-[#fb229e] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-white/80">
                      Fee (₹)
                    </label>
                    <input
                      type="number"
                      min={0}
                      step="1"
                      value={feeInr}
                      onChange={(e) => setFeeInr(e.target.value)}
                      className="w-full rounded-xl border border-white/20 bg-[#161024] px-3.5 py-2 text-sm text-white placeholder:text-white/40 focus:border-[#fb229e] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-white/80">
                      Category
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full rounded-xl border border-white/20 bg-[#161024] px-3 py-2 text-sm text-white focus:border-[#fb229e] focus:outline-none"
                    >
                      <option value="competition" className="bg-[#161024] text-white">
                        Competition
                      </option>
                      <option value="workshop" className="bg-[#161024] text-white">
                        Workshop
                      </option>
                      <option value="talk" className="bg-[#161024] text-white">
                        Talk
                      </option>
                      <option value="cultural" className="bg-[#161024] text-white">
                        Cultural
                      </option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-white/80">
                      Status
                    </label>
                    <select
                      value={status}
                      onChange={(e) => setStatus(e.target.value as 'draft' | 'published')}
                      className="w-full rounded-xl border border-white/20 bg-[#161024] px-3 py-2 text-sm text-white focus:border-[#fb229e] focus:outline-none"
                    >
                      <option value="published" className="bg-[#161024] text-white">
                        Published
                      </option>
                      <option value="draft" className="bg-[#161024] text-white">
                        Draft
                      </option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={creating}
                  className="w-full rounded-xl bg-gradient-to-r from-[#fb229e] to-[#e7581f] px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-[#fb229e]/20 transition-opacity hover:opacity-90 disabled:opacity-50"
                >
                  {creating ? 'Creating...' : 'Create Event'}
                </button>
                {createMsg && (
                  <p
                    className={`rounded-lg border px-3 py-2 text-xs ${
                      createMsg.type === 'ok'
                        ? 'border-emerald-400/30 bg-emerald-500/15 text-emerald-300'
                        : 'border-red-400/30 bg-red-500/15 text-red-300'
                    }`}
                  >
                    {createMsg.text}
                  </p>
                )}
              </form>
            </div>

            {/* Revoke Ticket Card */}
            <div className="rounded-2xl border border-white/15 bg-[#0d0914]/90 p-6 shadow-xl">
              <h2 className="text-lg font-bold text-white">Revoke Ticket</h2>
              <p className="mt-1 text-xs text-white/65">
                Super Admin only. Immediately blocks entry.
              </p>
              <form onSubmit={handleRevoke} className="mt-5 space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-white/80">
                    Ticket Number
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ticket # (e.g. IGN-...)"
                    value={revokeTicket}
                    onChange={(e) => setRevokeTicket(e.target.value)}
                    className="w-full rounded-xl border border-white/20 bg-[#161024] px-3.5 py-2 text-sm text-white placeholder:text-white/40 focus:border-red-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-white/80">
                    Reason
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Reason for revocation"
                    value={revokeReason}
                    onChange={(e) => setRevokeReason(e.target.value)}
                    className="w-full rounded-xl border border-white/20 bg-[#161024] px-3.5 py-2 text-sm text-white placeholder:text-white/40 focus:border-red-400 focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-red-500"
                >
                  Revoke Ticket
                </button>
                {revokeMsg && (
                  <p className="rounded-lg border border-white/15 bg-[#161024] px-3 py-2 text-xs text-white/85">
                    {revokeMsg}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>

        {/* Coordinators & Volunteers (super_admin only) */}
        {data.staff.role === 'super_admin' && (
          <div className="mt-8 rounded-2xl border border-white/15 bg-[#0d0914]/90 p-6 shadow-xl">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-bold text-white">Coordinators &amp; Volunteers</h2>
                <p className="mt-0.5 text-xs text-white/60">
                  Staff members and their assigned events.
                </p>
              </div>
              <span className="rounded-full border border-white/15 bg-[#161024] px-3 py-1 text-xs font-medium text-white/80">
                {(data.staffDirectory ?? []).length}{' '}
                {(data.staffDirectory ?? []).length === 1 ? 'member' : 'members'}
              </span>
            </div>

            <div className="mt-5 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-white/15 text-xs font-semibold uppercase tracking-wider text-white/65">
                    <th className="py-3 pr-4">Name</th>
                    <th className="py-3 px-3">Role</th>
                    <th className="py-3 px-3">Status</th>
                    <th className="py-3 pl-3">Assigned Events</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {(data.staffDirectory ?? []).length === 0 ? (
                    <tr>
                      <td colSpan={4} className="py-8 text-center text-sm text-white/60">
                        No coordinators or volunteers found.
                      </td>
                    </tr>
                  ) : (
                    (data.staffDirectory ?? []).map((member) => (
                      <tr key={member.id} className="transition-colors hover:bg-white/[0.03]">
                        <td className="py-3.5 pr-4">
                          <div className="font-semibold text-white">{member.full_name}</div>
                          <div className="text-xs text-white/50">{member.email}</div>
                        </td>
                        <td className="py-3.5 px-3">
                          <span
                            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize ${
                              member.role === 'club_coordinator'
                                ? 'border-indigo-400/30 bg-indigo-500/15 text-indigo-300'
                                : 'border-cyan-400/30 bg-cyan-500/15 text-cyan-300'
                            }`}
                          >
                            {member.role.replace('_', ' ')}
                          </span>
                        </td>
                        <td className="py-3.5 px-3">
                          <span
                            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                              member.is_active
                                ? 'border-emerald-400/30 bg-emerald-500/15 text-emerald-300'
                                : 'border-red-400/30 bg-red-500/15 text-red-300'
                            }`}
                          >
                            {member.is_active ? 'Active' : 'Inactive'}
                          </span>
                        </td>
                        <td className="py-3.5 pl-3">
                          {member.assigned_events.length === 0 ? (
                            <span className="text-xs text-white/45">No events assigned</span>
                          ) : (
                            <div className="flex flex-wrap gap-1.5">
                              {member.assigned_events.map((ev) => (
                                <button
                                  key={ev.id}
                                  type="button"
                                  
                                  className="rounded-full border border-white/15 bg-[#161024] px-2.5 py-0.5 text-xs text-white/85 transition-colors hover:border-indigo-400/40 hover:text-white"
                                >
                                  {ev.title}
                                </button>
                              ))}
                            </div>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
    </div>

    {/* Event Details & Stats Modal */}
    </div>
  );
}

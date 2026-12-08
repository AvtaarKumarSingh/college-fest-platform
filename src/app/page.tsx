import Link from 'next/link';
import { ArrowRight, Calendar, ShieldCheck, Sparkles, Ticket } from 'lucide-react';
import { createServiceClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  let events: Array<{
    id: string;
    slug: string;
    title: string;
    subtitle: string | null;
    category: string;
    venue: string;
    start_time: string;
    fee_paise: number;
    capacity: number;
    registered_count: number;
  }> = [];

  try {
    const supabase = createServiceClient();
    const { data } = await supabase
      .from('events')
      .select('id, slug, title, subtitle, category, venue, start_time, fee_paise, capacity, registered_count')
      .eq('status', 'published')
      .order('start_time', { ascending: true })
      .limit(6);
    events = data ?? [];
  } catch {
    // Graceful fallback if Supabase env vars are not yet configured
  }

  return (
    <div>
      {/* Hero */}
      <section className="border-b border-zinc-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-[#e85926]">
              <Sparkles className="h-3.5 w-3.5" />
              Annual Techno-Cultural Fest • 2026
            </span>
            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-zinc-950 sm:text-6xl">
              Compete, Create, and Celebrate at <span className="text-[#e85926]">Ignitia 2026</span>
            </h1>
            <p className="mt-5 text-lg text-zinc-600">
              Browse 20+ technical, cultural, and gaming events. Register in seconds without creating an account and receive your encrypted QR pass directly in your inbox.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/events"
                className="inline-flex items-center gap-2 rounded-xl bg-zinc-950 px-6 py-3 text-sm font-semibold text-white hover:bg-zinc-800"
              >
                Explore Events
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/schedule"
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-6 py-3 text-sm font-semibold text-zinc-800 hover:bg-zinc-50"
              >
                View Schedule
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-zinc-200 bg-white p-6">
            <Ticket className="h-6 w-6 text-[#e85926]" />
            <h3 className="mt-4 text-base font-bold text-zinc-950">Instant Digital Passes</h3>
            <p className="mt-1.5 text-sm text-zinc-600">
              Receive a dynamically generated PDF ticket with a unique cryptographic QR code via email.
            </p>
          </div>
          <div className="rounded-2xl border border-zinc-200 bg-white p-6">
            <ShieldCheck className="h-6 w-6 text-[#e85926]" />
            <h3 className="mt-4 text-base font-bold text-zinc-950">No Account Required</h3>
            <p className="mt-1.5 text-sm text-zinc-600">
              Students register directly with their roll number and email—zero signup friction.
            </p>
          </div>
          <div className="rounded-2xl border border-zinc-200 bg-white p-6">
            <Calendar className="h-6 w-6 text-[#e85926]" />
            <h3 className="mt-4 text-base font-bold text-zinc-950">Live Venue Check-In</h3>
            <p className="mt-1.5 text-sm text-zinc-600">
              Fast QR verification at every venue entrance with real-time capacity tracking.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Events */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold tracking-tight text-zinc-950">Featured Events</h2>
          <Link href="/events" className="text-sm font-semibold text-[#e85926] hover:underline">
            View all events →
          </Link>
        </div>

        {events.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed border-zinc-300 bg-white p-10 text-center">
            <p className="text-sm text-zinc-600">
              No published events yet. Staff can publish events from the{' '}
              <Link href="/admin" className="font-semibold text-[#e85926] underline">
                Admin Dashboard
              </Link>
              .
            </p>
          </div>
        ) : (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((ev) => (
              <Link
                key={ev.id}
                href={`/events/${ev.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 transition hover:border-zinc-400"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-zinc-500">
                    <span>{ev.category}</span>
                    <span>{ev.fee_paise === 0 ? 'Free' : `₹${(ev.fee_paise / 100).toFixed(0)}`}</span>
                  </div>
                  <h3 className="mt-3 text-lg font-bold text-zinc-950 group-hover:text-[#e85926]">
                    {ev.title}
                  </h3>
                  {ev.subtitle && <p className="mt-1 text-sm text-zinc-600 line-clamp-2">{ev.subtitle}</p>}
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-zinc-100 pt-4 text-xs text-zinc-500">
                  <span>{ev.venue}</span>
                  <span>
                    {ev.registered_count}/{ev.capacity} spots
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

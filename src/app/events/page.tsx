import Link from 'next/link';
import { createServiceClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

export default async function EventsPage() {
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
      .order('start_time', { ascending: true });
    events = data ?? [];
  } catch {
    // Fallback when env vars are not set
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-extrabold tracking-tight text-zinc-950">Events</h1>
        <p className="mt-2 text-zinc-600">
          Choose an event below to view rules, venue details, and register online.
        </p>
      </div>

      {events.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-zinc-300 bg-white p-12 text-center text-sm text-zinc-600">
          No published events available right now.
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((ev) => {
            const spotsLeft = Math.max(0, ev.capacity - ev.registered_count);
            return (
              <Link
                key={ev.id}
                href={`/events/${ev.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 transition hover:border-zinc-400"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-zinc-500">
                    <span>{ev.category}</span>
                    <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-zinc-800">
                      {ev.fee_paise === 0 ? 'Free' : `₹${(ev.fee_paise / 100).toFixed(0)}`}
                    </span>
                  </div>
                  <h2 className="mt-3 text-lg font-bold text-zinc-950 group-hover:text-[#e85926]">
                    {ev.title}
                  </h2>
                  {ev.subtitle && <p className="mt-1 text-sm text-zinc-600 line-clamp-2">{ev.subtitle}</p>}
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-zinc-100 pt-4 text-xs text-zinc-500">
                  <span>{ev.venue}</span>
                  <span>{spotsLeft > 0 ? `${spotsLeft} spots left` : 'Full'}</span>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

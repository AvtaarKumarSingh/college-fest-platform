import { createServiceClient } from '@/lib/supabase/server';
import { ensureDummyEventsSeeded } from '@/lib/events/dummyEvents';
import { EventsShowcase, type ShowcaseEvent } from '@/components/events/EventsShowcase';

export const dynamic = 'force-dynamic';

export default async function EventsPage() {
  let events: ShowcaseEvent[] = [];

  try {
    const supabase = createServiceClient();
    await ensureDummyEventsSeeded(supabase);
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
    <div className="mx-auto max-w-7xl px-4 pt-28 pb-16 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <h1 className="font-calistoga text-4xl tracking-tight text-white sm:text-5xl">Events</h1>
        <p className="mt-2 text-white/70">
          Choose an event below to view rules, venue details, and purchase your ₹50 e-ticket online.
        </p>
      </div>

      <EventsShowcase events={events} />
    </div>
  );
}

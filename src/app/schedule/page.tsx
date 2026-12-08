import { createServiceClient } from '@/lib/supabase/server';
import { Timeline } from '@/components/ui/timeline';
import { ALL_EVENTS } from '@/data/eventsData';

export const dynamic = 'force-dynamic';

export default async function SchedulePage() {
  let items: Array<{ id: string; day_label: string; start_time: string; title: string; description: string | null; venue: string | null }> = [];
  try {
    const supabase = createServiceClient();
    const { data } = await supabase.from('timeline_items').select('*').order('start_time', { ascending: true });
    items = data ?? [];
  } catch {}

  return (
    <div className="mx-auto max-w-6xl px-4 pt-28 pb-16 sm:px-6 lg:px-8">
      <div className="text-center">
        <h1 className="font-calistoga text-4xl tracking-tight text-white sm:text-5xl">
          Schedule &amp; Timeline
        </h1>
        <p className="mt-2 text-white/70">
          Official Ignitia 2026 itinerary across all venues. Click any event to view details.
        </p>
      </div>

      <div className="mt-10">
        <Timeline events={ALL_EVENTS} />
      </div>

      {items.length > 0 && (
        <div className="mt-12 space-y-4">
          {items.map((item) => (
            <div key={item.id} className="flex flex-col gap-2 rounded-2xl border border-white/15 bg-white/5 p-5 backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between">
              <div>
                <span className="text-xs font-semibold uppercase text-[#fb229e]">{item.day_label}</span>
                <h2 className="text-base font-bold text-white">{item.title}</h2>
                {item.description && <p className="mt-1 text-sm text-white/70">{item.description}</p>}
              </div>
              <div className="text-right text-xs text-white/60">
                <p className="font-semibold text-white">
                  {new Date(item.start_time).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                </p>
                {item.venue && <p>{item.venue}</p>}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

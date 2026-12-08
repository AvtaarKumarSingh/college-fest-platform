import { createServiceClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

export default async function SchedulePage() {
  let items: Array<{ id: string; day_label: string; start_time: string; title: string; description: string | null; venue: string | null }> = [];
  try {
    const supabase = createServiceClient();
    const { data } = await supabase.from('timeline_items').select('*').order('start_time', { ascending: true });
    items = data ?? [];
  } catch {}

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-extrabold tracking-tight text-zinc-950">Schedule & Timeline</h1>
      <p className="mt-2 text-zinc-600">Official fest itinerary across all venues.</p>

      {items.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-zinc-300 bg-white p-12 text-center text-sm text-zinc-600">
          Schedule will be announced soon.
        </div>
      ) : (
        <div className="mt-8 space-y-4">
          {items.map((item) => (
            <div key={item.id} className="flex flex-col gap-2 rounded-2xl border border-zinc-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <span className="text-xs font-semibold uppercase text-[#e85926]">{item.day_label}</span>
                <h2 className="text-base font-bold text-zinc-950">{item.title}</h2>
                {item.description && <p className="mt-1 text-sm text-zinc-600">{item.description}</p>}
              </div>
              <div className="text-right text-xs text-zinc-500">
                <p className="font-semibold text-zinc-800">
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

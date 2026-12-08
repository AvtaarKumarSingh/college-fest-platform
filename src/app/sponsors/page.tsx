import { createServiceClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

export default async function SponsorsPage() {
  let sponsors: Array<{ id: string; name: string; tier: string; website_url: string | null }> = [];
  try {
    const supabase = createServiceClient();
    const { data } = await supabase.from('sponsors').select('*').order('sort_order');
    sponsors = data ?? [];
  } catch {}

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-extrabold tracking-tight text-zinc-950">Sponsors & Partners</h1>
      <p className="mt-2 text-zinc-600">Organizations supporting Ignitia 2026.</p>

      {sponsors.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-zinc-300 bg-white p-12 text-center text-sm text-zinc-600">
          Sponsor announcements coming soon.
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {sponsors.map((sp) => (
            <div key={sp.id} className="rounded-2xl border border-zinc-200 bg-white p-6 text-center">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#e85926]">{sp.tier}</span>
              <h2 className="mt-2 text-lg font-bold text-zinc-950">{sp.name}</h2>
              {sp.website_url && (
                <a href={sp.website_url} target="_blank" rel="noreferrer" className="mt-2 inline-block text-xs text-zinc-500 underline">
                  Visit website
                </a>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

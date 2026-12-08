import { createServiceClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

export default async function ClubsPage() {
  let clubs: Array<{ id: string; slug: string; name: string; tagline: string | null; category: string; lead_name: string | null }> = [];
  try {
    const supabase = createServiceClient();
    const { data } = await supabase.from('clubs').select('id, slug, name, tagline, category, lead_name').order('name');
    clubs = data ?? [];
  } catch {}

  return (
    <div className="mx-auto max-w-7xl px-4 pt-28 pb-16 sm:px-6 lg:px-8">
      <h1 className="font-calistoga text-4xl tracking-tight text-white sm:text-5xl">Clubs &amp; Committees</h1>
      <p className="mt-2 text-white/70">Meet the student organizations powering Ignitia 2026.</p>

      {clubs.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-white/20 bg-white/5 p-12 text-center text-sm text-white/70 backdrop-blur-sm">
          No clubs listed yet.
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {clubs.map((club) => (
            <div key={club.id} className="rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-sm">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#fb229e]">
                {club.category}
              </span>
              <h2 className="mt-2 text-lg font-bold text-white">{club.name}</h2>
              {club.tagline && <p className="mt-1 text-sm text-white/70">{club.tagline}</p>}
              {club.lead_name && (
                <p className="mt-4 text-xs text-white/50">Lead: {club.lead_name}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

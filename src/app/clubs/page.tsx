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
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-extrabold tracking-tight text-zinc-950">Clubs & Committees</h1>
      <p className="mt-2 text-zinc-600">Meet the student organizations powering Ignitia 2026.</p>

      {clubs.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-zinc-300 bg-white p-12 text-center text-sm text-zinc-600">
          No clubs listed yet.
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {clubs.map((club) => (
            <div key={club.id} className="rounded-2xl border border-zinc-200 bg-white p-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#e85926]">
                {club.category}
              </span>
              <h2 className="mt-2 text-lg font-bold text-zinc-950">{club.name}</h2>
              {club.tagline && <p className="mt-1 text-sm text-zinc-600">{club.tagline}</p>}
              {club.lead_name && (
                <p className="mt-4 text-xs text-zinc-500">Lead: {club.lead_name}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

import { createServiceClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

export default async function GalleryPage() {
  let items: Array<{ id: string; title: string; image_url: string; category: string | null }> = [];
  try {
    const supabase = createServiceClient();
    const { data } = await supabase.from('gallery_items').select('*').order('sort_order');
    items = data ?? [];
  } catch {}

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-extrabold tracking-tight text-zinc-950">Gallery</h1>
      <p className="mt-2 text-zinc-600">Highlights from previous editions of Ignitia.</p>

      {items.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-zinc-300 bg-white p-12 text-center text-sm text-zinc-600">
          Gallery photos coming soon.
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div key={item.id} className="overflow-hidden rounded-2xl border border-zinc-200 bg-white">
              <img src={item.image_url} alt={item.title} className="h-56 w-full object-cover" />
              <div className="p-4">
                <p className="text-sm font-semibold text-zinc-950">{item.title}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

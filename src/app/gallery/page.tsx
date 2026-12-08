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
    <div className="mx-auto max-w-7xl px-4 pt-28 pb-16 sm:px-6 lg:px-8">
      <h1 className="font-calistoga text-4xl tracking-tight text-white sm:text-5xl">Gallery</h1>
      <p className="mt-2 text-white/70">Highlights from previous editions of Ignitia.</p>

      {items.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-white/20 bg-white/5 p-12 text-center text-sm text-white/70 backdrop-blur-sm">
          Gallery photos coming soon.
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div key={item.id} className="overflow-hidden rounded-2xl border border-white/15 bg-white/5 backdrop-blur-sm">
              <img src={item.image_url} alt={item.title} className="h-56 w-full object-cover" />
              <div className="p-4">
                <p className="text-sm font-semibold text-white">{item.title}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

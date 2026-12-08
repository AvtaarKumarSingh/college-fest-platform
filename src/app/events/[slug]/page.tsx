import { notFound } from 'next/navigation';
import { createServiceClient } from '@/lib/supabase/server';
import { RegistrationForm, type DynamicField } from '@/components/events/RegistrationForm';

export const dynamic = 'force-dynamic';

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const supabase = createServiceClient();

  const { data: event } = await supabase
    .from('events')
    .select('*')
    .eq('slug', slug)
    .eq('status', 'published')
    .maybeSingle();

  if (!event) notFound();

  const { data: fields } = await supabase
    .from('registration_fields')
    .select('id, field_key, label, field_type, options, is_required')
    .eq('event_id', event.id)
    .order('sort_order', { ascending: true });

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <span className="inline-block rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#e85926]">
            {event.category}
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl">
            {event.title}
          </h1>
          {event.subtitle && <p className="mt-2 text-lg text-zinc-600">{event.subtitle}</p>}

          <div className="mt-6 grid gap-4 rounded-2xl border border-zinc-200 bg-white p-5 sm:grid-cols-3">
            <div>
              <p className="text-xs font-semibold uppercase text-zinc-500">Venue</p>
              <p className="mt-1 text-sm font-semibold text-zinc-900">{event.venue}</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase text-zinc-500">Schedule</p>
              <p className="mt-1 text-sm font-semibold text-zinc-900">
                {new Date(event.start_time).toLocaleString('en-IN', {
                  dateStyle: 'medium',
                  timeStyle: 'short',
                })}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase text-zinc-500">Capacity</p>
              <p className="mt-1 text-sm font-semibold text-zinc-900">
                {event.registered_count} / {event.capacity} registered
              </p>
            </div>
          </div>

          <div className="mt-8 space-y-6">
            <div>
              <h2 className="text-xl font-bold text-zinc-950">About the Event</h2>
              <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-zinc-700">
                {event.description}
              </p>
            </div>

            {event.rules && (
              <div>
                <h2 className="text-xl font-bold text-zinc-950">Rules & Guidelines</h2>
                <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-zinc-700">
                  {event.rules}
                </p>
              </div>
            )}
          </div>
        </div>

        <div>
          <RegistrationForm
            eventId={event.id}
            feePaise={event.fee_paise}
            isTeamEvent={event.is_team_event}
            minTeamSize={event.min_team_size}
            maxTeamSize={event.max_team_size}
            requirePhone={event.require_phone}
            customFields={(fields ?? []) as DynamicField[]}
            isFull={event.registered_count >= event.capacity}
          />
        </div>
      </div>
    </div>
  );
}

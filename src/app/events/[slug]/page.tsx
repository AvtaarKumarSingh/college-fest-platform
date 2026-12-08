import Link from 'next/link';
import { notFound } from 'next/navigation';
import { createServiceClient } from '@/lib/supabase/server';
import { RegistrationForm, type DynamicField } from '@/components/events/RegistrationForm';
import { ALL_EVENTS } from '@/data/eventsData';
import { getEventImage, getEventOrganizer } from '@/lib/events/dummyEvents';
import { Calendar, MapPin, Users, Ticket, ShieldCheck } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  let event: any = null;
  try {
    const supabase = createServiceClient();
    const { data } = await supabase
      .from('events')
      .select('*')
      .eq('slug', slug)
      .eq('status', 'published')
      .maybeSingle();
    event = data;
  } catch {}

  if (!event) {
    const staticEvent = ALL_EVENTS.find((e) => e.id === slug);
    if (!staticEvent) notFound();

    return (
      <div className="mx-auto max-w-5xl px-4 pt-28 pb-16 sm:px-6 lg:px-8">
        <Link
          href="/schedule"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-white/70 transition-colors hover:text-white"
        >
          ← Back to Schedule
        </Link>

        <div className="mt-6 grid gap-8 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-white/5">
              <img
                src={staticEvent.posterurl}
                alt={staticEvent.name}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col justify-between lg:col-span-3">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#fb229e]/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#fb229e]">
                  {staticEvent.category}
                </span>
                <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-white/80">
                  {staticEvent.club}
                </span>
              </div>

              <h1 className="mt-4 font-calistoga text-3xl tracking-tight text-white sm:text-4xl">
                {staticEvent.name}
              </h1>

              <p className="mt-4 text-sm leading-relaxed text-white/80 sm:text-base">
                {staticEvent.description}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 rounded-2xl border border-white/15 bg-white/5 p-5 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold uppercase text-white/50">Day &amp; Time</p>
                  <p className="mt-1 text-sm font-semibold text-white">
                    {staticEvent.day} • {staticEvent.time}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase text-white/50">Venue</p>
                  <p className="mt-1 text-sm font-semibold text-white">{staticEvent.venue}</p>
                </div>
                {staticEvent.prizePool && (
                  <div>
                    <p className="text-xs font-semibold uppercase text-white/50">Prize Pool</p>
                    <p className="mt-1 text-sm font-semibold text-[#f8db05]">{staticEvent.prizePool}</p>
                  </div>
                )}
                {staticEvent.teamSize && (
                  <div>
                    <p className="text-xs font-semibold uppercase text-white/50">Team Size</p>
                    <p className="mt-1 text-sm font-semibold text-white">{staticEvent.teamSize}</p>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              {staticEvent.rulebook && (
                <a
                  href={staticEvent.rulebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20"
                >
                  View Rulebook ↗
                </a>
              )}
              <Link
                href="/events"
                className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#fb229e] to-[#fd461d] px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
              >
                Explore All Events
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const supabase = createServiceClient();

  const { data: fields } = await supabase
    .from('registration_fields')
    .select('id, field_key, label, field_type, options, is_required')
    .eq('event_id', event.id)
    .order('sort_order', { ascending: true });

  const posterUrl = getEventImage(event.slug, event.image_url);
  const spotsLeft = Math.max(0, event.capacity - event.registered_count);
  const priceLabel = event.fee_paise === 0 ? 'Free' : `₹${(event.fee_paise / 100).toFixed(0)}`;

  return (
    <div className="mx-auto max-w-6xl px-4 pt-28 pb-16 sm:px-6 lg:px-8">
      <Link
        href="/events"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-white/70 transition-colors hover:text-white"
      >
        ← Back to Events
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-8">
          {/* Hero Poster */}
          <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-white/5 shadow-2xl">
            <div className="relative h-64 w-full sm:h-80">
              <img
                src={posterUrl}
                alt={event.title}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#12041f] via-[#12041f]/40 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-block rounded-full bg-[#fb229e]/25 border border-[#fb229e]/40 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#fb229e] backdrop-blur-md">
                      {event.category}
                    </span>
                    <span className="inline-block rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white/90 backdrop-blur-md">
                      {getEventOrganizer(event.slug, event.organizer ?? event.club)}
                    </span>
                  </div>
                  <h1 className="mt-2 font-calistoga text-3xl tracking-tight text-white sm:text-4xl">
                    {event.title}
                  </h1>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fb229e] px-4 py-1.5 text-sm font-bold text-white shadow-lg shadow-[#fb229e]/30">
                  <Ticket className="h-4 w-4" />
                  {priceLabel}
                </span>
              </div>
            </div>
          </div>

          {event.subtitle && (
            <p className="text-lg leading-relaxed text-white/80">{event.subtitle}</p>
          )}

          {/* Info Cards */}
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/15 bg-white/5 p-5 backdrop-blur-sm">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#fb229e]">
                <MapPin className="h-4 w-4" />
                Venue
              </div>
              <p className="mt-2 text-sm font-semibold text-white">{event.venue}</p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/5 p-5 backdrop-blur-sm">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#fb229e]">
                <Calendar className="h-4 w-4" />
                Schedule
              </div>
              <p className="mt-2 text-sm font-semibold text-white">
                {new Date(event.start_time).toLocaleString('en-IN', {
                  dateStyle: 'medium',
                  timeStyle: 'short',
                })}
              </p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/5 p-5 backdrop-blur-sm">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#fb229e]">
                <Users className="h-4 w-4" />
                Capacity
              </div>
              <p className="mt-2 text-sm font-semibold text-white">
                {spotsLeft} spots left <span className="text-white/50">({event.registered_count}/{event.capacity})</span>
              </p>
            </div>
          </div>

          {/* About & Rules */}
          <div className="space-y-6 rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-sm">
            <div>
              <h2 className="font-calistoga text-xl text-white">About the Event</h2>
              <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-white/80">
                {event.description}
              </p>
            </div>

            {event.rules && (
              <div className="border-t border-white/10 pt-6">
                <h2 className="flex items-center gap-2 font-calistoga text-xl text-white">
                  <ShieldCheck className="h-5 w-5 text-[#f8db05]" />
                  Rules &amp; Guidelines
                </h2>
                <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-white/80">
                  {event.rules}
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="lg:sticky lg:top-28 lg:self-start">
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

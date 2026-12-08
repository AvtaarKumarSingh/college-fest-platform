'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, MapPin, Users, Ticket, ArrowRight } from 'lucide-react';
import { getEventImage } from '@/lib/events/dummyEvents';

export interface ShowcaseEvent {
  id: string;
  slug: string;
  title: string;
  subtitle: string | null;
  category: string;
  venue: string;
  start_time: string;
  fee_paise: number;
  capacity: number;
  registered_count: number;
}

export function EventsShowcase({ events }: { events: ShowcaseEvent[] }) {
  const categories = ['All', ...Array.from(new Set(events.map((e) => e.category)))];
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered =
    activeCategory === 'All'
      ? events
      : events.filter((e) => e.category === activeCategory);

  return (
    <div className="mt-8">
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => {
          const isActive = cat === activeCategory;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`relative rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                isActive ? 'text-white' : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="events-category-pill"
                  className="absolute inset-0 rounded-full bg-[#fb229e]"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10">{cat}</span>
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-white/20 bg-white/5 p-12 text-center text-sm text-white/70 backdrop-blur-sm">
          No published events available right now.
        </div>
      ) : (
        <motion.div
          layout
          className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((ev, index) => {
              const spotsLeft = Math.max(0, ev.capacity - ev.registered_count);
              const priceLabel =
                ev.fee_paise === 0 ? 'Free' : `₹${(ev.fee_paise / 100).toFixed(0)}`;
              const formattedDate = new Date(ev.start_time).toLocaleString('en-IN', {
                day: 'numeric',
                month: 'short',
                hour: '2-digit',
                minute: '2-digit',
              });

              return (
                <motion.div
                  key={ev.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.28, delay: Math.min(index * 0.05, 0.25) }}
                  whileHover={{ y: -4 }}
                >
                  <Link
                    href={`/events/${ev.slug}`}
                    className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-white/5 backdrop-blur-sm transition hover:border-[#fb229e]/60 hover:bg-white/10 hover:shadow-[0_12px_36px_-12px_rgba(251,34,158,0.35)]"
                  >
                    <div>
                      <div className="relative h-44 w-full overflow-hidden bg-black/40">
                        <img
                          src={getEventImage(ev.slug)}
                          alt={ev.title}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#12041f]/90 via-transparent to-transparent" />
                        <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-black/70 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-md border border-white/15">
                          <Ticket className="h-3 w-3 text-[#fb229e]" />
                          {priceLabel}
                        </span>
                      </div>

                      <div className="p-6 pb-0">
                        <div className="flex items-center justify-between gap-2 text-xs font-semibold uppercase tracking-wider text-[#fb229e]">
                          <span className="truncate">{ev.category}</span>
                        </div>
                        <h2 className="mt-2 text-lg font-bold text-white transition group-hover:text-[#fb229e]">
                          {ev.title}
                        </h2>
                        {ev.subtitle && (
                          <p className="mt-1.5 text-sm leading-relaxed text-white/70 line-clamp-2">
                            {ev.subtitle}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="mt-5 space-y-2 border-t border-white/10 mx-6 mb-6 pt-4 text-xs text-white/60">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-3.5 w-3.5 shrink-0 text-[#fb229e]" />
                        <span>{formattedDate}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-[#fb229e]" />
                        <span className="truncate">{ev.venue}</span>
                      </div>
                      <div className="flex items-center justify-between pt-1">
                        <span className="inline-flex items-center gap-1.5">
                          <Users className="h-3.5 w-3.5 text-[#fb229e]" />
                          {spotsLeft > 0 ? `${spotsLeft} spots left` : 'Full'}
                        </span>
                        <span className="inline-flex items-center gap-1 font-semibold text-white group-hover:text-[#fb229e]">
                          Book {priceLabel}
                          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}

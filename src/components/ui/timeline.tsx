'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { FestEvent } from '@/data/eventsData';

gsap.registerPlugin(ScrollTrigger);

interface TimelineProps {
  events: FestEvent[];
}

export function Timeline({ events }: TimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (lineRef.current && containerRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            transformOrigin: 'top center',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top 75%',
              end: 'bottom 85%',
              scrub: 0.6,
            },
          }
        );
      }

      const items = gsap.utils.toArray<HTMLElement>('.timeline-item');
      items.forEach((item) => {
        gsap.fromTo(
          item,
          { opacity: 0, y: 36 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, [events]);

  return (
    <div ref={containerRef} className="relative mx-auto max-w-5xl py-8">
      {/* Vertical timeline rail */}
      <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-white/10 md:left-1/2 md:-translate-x-1/2">
        <div
          ref={lineRef}
          className="h-full w-full bg-gradient-to-b from-[#fb229e] via-[#fd461d] to-[#f8db05]"
        />
      </div>

      <div className="space-y-10 md:space-y-14">
        {events.map((event, index) => {
          const isEven = index % 2 === 0;
          return (
            <div
              key={event.id}
              className={`timeline-item relative flex flex-col pl-12 md:flex-row md:items-center md:pl-0 ${
                isEven ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              {/* Timeline dot */}
              <div className="absolute left-4 top-6 z-10 h-3.5 w-3.5 -translate-x-1/2 rounded-full border-2 border-[#fb229e] bg-[#0a0a0f] shadow-[0_0_12px_rgba(251,34,158,0.8)] md:left-1/2 md:top-1/2 md:-translate-y-1/2" />

              {/* Card */}
              <div
                className={`w-full md:w-[calc(50%-2rem)] ${
                  isEven ? 'md:pr-0' : 'md:pl-0'
                }`}
              >
                <Link
                  href={`/events/${event.id}`}
                  className="group block overflow-hidden rounded-2xl border border-white/15 bg-white/5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#fb229e]/60 hover:bg-white/10 hover:shadow-[0_12px_36px_-10px_rgba(251,34,158,0.35)]"
                >
                  <div className="flex flex-col sm:flex-row">
                    <div className="relative h-44 w-full shrink-0 overflow-hidden bg-black/40 sm:h-auto sm:w-36">
                      <img
                        src={event.posterurl}
                        alt={event.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="rounded-full bg-[#fb229e]/20 px-2.5 py-0.5 font-semibold text-[#fb229e]">
                            {event.day}
                          </span>
                          <span className="text-white/60">{event.time}</span>
                        </div>
                        <h3 className="mt-2 font-calistoga text-lg leading-snug text-white transition-colors group-hover:text-[#f8db05]">
                          {event.name}
                        </h3>
                        <p className="mt-1 line-clamp-2 text-xs text-white/70">
                          {event.description}
                        </p>
                      </div>

                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-2.5 text-xs text-white/60">
                        <span className="truncate">{event.venue}</span>
                        <span className="font-semibold text-[#fb229e] group-hover:underline">
                          View Event →
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

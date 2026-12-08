"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Calendar, MapPin, Clock, Sparkles } from "lucide-react";

export interface TimelineItemData {
  title: string;
  description: string;
  date: string;
  image: string;
  venue?: string;
  time?: string;
}

export default function Timeline({ items }: { items: TimelineItemData[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 60%"],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={containerRef} className="relative px-4 py-10 md:px-10 md:py-14">
      {/* Vertical Scroll-Linked Progress Spine */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-7 md:left-1/2 top-10 bottom-10 w-[2px] -translate-x-1/2 bg-white/10 rounded-full overflow-hidden"
      >
        <motion.div
          style={{ scaleY: lineScaleY, transformOrigin: "top" }}
          className="h-full w-full bg-gradient-to-b from-[#fb229e] via-[#e7581f] to-[#fffabe]"
        />
      </div>

      <div className="space-y-12 md:space-y-16">
        {items.map((item, idx) => {
          const isEven = idx % 2 === 0;
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="relative grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-center pl-10 md:pl-0"
            >
              {/* Glowing Timeline Node */}
              <div
                aria-hidden="true"
                className="absolute left-3 md:left-1/2 top-6 md:top-1/2 -translate-x-1/2 md:-translate-y-1/2 z-10 flex h-5 w-5 items-center justify-center rounded-full bg-[#0d0914] border-2 border-[#fb229e] shadow-[0_0_16px_rgba(251,34,158,0.65)]"
              >
                <span className="h-2 w-2 rounded-full bg-[#fffabe]" />
              </div>

              {/* Text Card */}
              <div
                className={`md:col-span-5 ${
                  isEven ? "md:col-start-1 md:text-right" : "md:col-start-8 md:order-2"
                }`}
              >
                <div className="rounded-2xl border border-white/15 bg-[#120c1d]/85 p-6 backdrop-blur-md transition-all duration-300 hover:border-[#fb229e]/50 hover:shadow-[0_0_32px_rgba(251,34,158,0.16)]">
                  <div
                    className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#fb229e] ${
                      isEven ? "md:flex-row-reverse" : ""
                    }`}
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{item.date}</span>
                  </div>
                  <h3 className="mt-2 text-2xl md:text-3xl font-calistoga text-white tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm md:text-base text-white/75 leading-relaxed">
                    {item.description}
                  </p>
                  {(item.time || item.venue) && (
                    <div
                      className={`mt-4 flex flex-wrap items-center gap-4 text-xs text-white/65 ${
                        isEven ? "md:justify-end" : ""
                      }`}
                    >
                      {item.time && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1 border border-white/10">
                          <Clock className="w-3.5 h-3.5 text-[#e7581f]" />
                          {item.time}
                        </span>
                      )}
                      {item.venue && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1 border border-white/10">
                          <MapPin className="w-3.5 h-3.5 text-[#fb229e]" />
                          {item.venue}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Image Card */}
              <div
                className={`md:col-span-5 ${
                  isEven ? "md:col-start-8" : "md:col-start-1 md:order-1"
                }`}
              >
                <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/15 bg-black/50 shadow-xl">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                  <div className="pointer-events-none absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-black/60 backdrop-blur-sm px-3 py-1 text-[11px] font-medium text-white/90 border border-white/15">
                    <Sparkles className="w-3 h-3 text-[#fffabe]" />
                    <span>Day 0{idx + 1} Highlight</span>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

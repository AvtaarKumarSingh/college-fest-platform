"use client";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Keyboard, Autoplay } from "swiper/modules";
import { motion, AnimatePresence, useInView, useReducedMotion } from "framer-motion";
import {
  Calendar,
  Clock,
  MapPin,
  Trophy,
  Users,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  GalleryHorizontalEnd,
  Search,
  Sparkles,
} from "lucide-react";
import "swiper/css";
import type { Swiper as SwiperInstance } from "swiper";
import { Dialog } from "../components/ui/Dialog";

import {
  EVENT_CATEGORIES,
  ALL_EVENTS,
  type FestEvent,
} from "../data/eventsData";
import { NAVBAR_IMAGES } from "../data/siteConfig";
import { useEventCategory } from "../contexts/AppContexts";
import { PaintButton, TiltCard } from "../components/ui/Primitives";
import Lines from "../components/svg/Lines";

function EventDetailModal({ event, onClose }: { event: FestEvent | null; onClose: () => void }) {
  return (
    <Dialog open={!!event} onClose={onClose} title={event?.name ?? "Event details"}>
      {event && (
<div className="grid grid-cols-1 md:grid-cols-12">
            {/* Poster Column */}
            <div className="md:col-span-5 relative bg-black/50 h-[260px] md:h-auto md:min-h-[420px]">
              <img loading="lazy"
                src={event.posterurl}
                alt={event.name}
                className="w-full h-full object-cover" decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent md:hidden" />
            </div>

            {/* Details Column */}
            <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-inria font-bold uppercase tracking-wider bg-[#fb229e]/25 border border-[#fb229e]/50 text-[#fffabe]">
                    {event.category}
                  </span>
                  {event.club && (
                    <span className="px-3 py-1 rounded-full text-xs font-inria font-semibold bg-white/10 border border-white/15 text-white/90">
                      By {event.club}
                    </span>
                  )}
                </div>

                <h2 className="text-2xl sm:text-3xl font-calistoga uppercase tracking-wide text-white leading-tight">
                  {event.name}
                </h2>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-xs sm:text-sm font-inria">
                    <span className="text-white/55 block text-[11px] uppercase">Schedule</span>
                    <span className="text-white font-bold flex items-center gap-1.5 mt-0.5">
                      <Calendar className="w-3.5 h-3.5 text-[#fffabe]" />
                      {event.day}
                    </span>
                  </div>
                  <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-xs sm:text-sm font-inria">
                    <span className="text-white/55 block text-[11px] uppercase">Timing</span>
                    <span className="text-white font-bold flex items-center gap-1.5 mt-0.5">
                      <Clock className="w-3.5 h-3.5 text-[#e7581f]" />
                      {event.time}
                    </span>
                  </div>
                  <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-xs sm:text-sm font-inria">
                    <span className="text-white/55 block text-[11px] uppercase">Venue</span>
                    <span className="text-white font-bold flex items-center gap-1.5 mt-0.5">
                      <MapPin className="w-3.5 h-3.5 text-[#fb229e]" />
                      {event.venue}
                    </span>
                  </div>
                  <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-xs sm:text-sm font-inria">
                    <span className="text-white/55 block text-[11px] uppercase">
                      {event.prizePool ? "Prize Pool" : "Format"}
                    </span>
                    <span className="text-white font-bold flex items-center gap-1.5 mt-0.5">
                      {event.prizePool ? (
                        <>
                          <Trophy className="w-3.5 h-3.5 text-[#4ADE80]" />
                          {event.prizePool}
                        </>
                      ) : (
                        <>
                          <Users className="w-3.5 h-3.5 text-[#4ADE80]" />
                          {event.teamSize || "Open"}
                        </>
                      )}
                    </span>
                  </div>
                </div>

                <p className="text-sm sm:text-base font-inria leading-relaxed text-white/85 pt-1">
                  {event.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/15">
                <PaintButton href="/register" className="h-[52px] w-[200px]" textClassName="text-base md:text-lg">
                    Register Pass
                  </PaintButton>

                {event.rulebook && (
                  <a
                    href={event.rulebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/25 bg-white/10 hover:bg-white/20 text-white text-sm font-inria font-bold uppercase tracking-wider transition-colors"
                  >
                    <BookOpen className="w-4 h-4 text-[#fffabe]" />
                    <span>Rulebook ↗</span>
                  </a>
                )}
              </div>
            </div>
          </div>
      )}
    </Dialog>
  );
}

export default function EventsPage() {
  const { activeCategory, setActiveCategory, categories } = useEventCategory();
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedEvent, setSelectedEvent] = useState<FestEvent | null>(null);
  const [viewMode, setViewMode] = useState<"carousel" | "grid">("carousel");
  const [searchQuery, setSearchQuery] = useState("");
  const [dayFilter, setDayFilter] = useState<string>("ALL");
  const [clubFilter, setClubFilter] = useState<string>("ALL");

  const swiperRef = useRef<SwiperInstance | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const visible = useInView(stageRef, { margin: "80px" });
  const reduced = useReducedMotion();

  const currentCategoryEvents =
    EVENT_CATEGORIES[activeCategory] || EVENT_CATEGORIES["Flagship Events"]!;

  useEffect(() => {
    setActiveIndex(0);
  }, [activeCategory]);

  useEffect(() => {
    const swiper = swiperRef.current;
    if (!swiper || swiper.destroyed) return;
    if (selectedEvent || !visible || reduced || viewMode === "grid") swiper.autoplay?.stop();
    else swiper.autoplay?.start();
  }, [selectedEvent, visible, reduced, viewMode, activeCategory]);

  const activeEvent =
    currentCategoryEvents[activeIndex] || currentCategoryEvents[0]!;

  const filteredGridEvents = ALL_EVENTS.filter((ev) => {
    const matchesSearch =
      !searchQuery.trim() ||
      ev.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ev.club.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ev.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDay = dayFilter === "ALL" || ev.day.startsWith(dayFilter);
    const matchesClub = clubFilter === "ALL" || ev.club === clubFilter;
    return matchesSearch && matchesDay && matchesClub;
  });

  return (
    <div className="relative w-full min-h-screen overflow-hidden events-bg pt-24 md:pt-28 pb-24">
      <div className="fixed inset-0 bg-black/62 pointer-events-none [mask-image:radial-gradient(circle_at_center,transparent_25%,black_85%)]" />

      <div className="relative z-10 max-w-[92rem] mx-auto px-4 sm:px-6 flex flex-col gap-6">
        {/* Top Controls Bar: Category Pills (Mobile) + View Mode Switcher */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-inria uppercase tracking-[0.22em] text-[#fffabe]">
            <Sparkles className="w-4 h-4 text-[#fb229e]" />
            <span>IGNITIA 2027 • {ALL_EVENTS.length} Cultural Experiences</span>
          </div>

          <div className="flex max-w-full items-center gap-1 self-start sm:self-auto bg-black/50 backdrop-blur-md p-1 rounded-full border border-white/15">
            <button
              type="button"
              onClick={() => setViewMode("carousel")}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-[11px] sm:text-xs font-inria font-bold uppercase tracking-wider transition-all cursor-pointer ${
                viewMode === "carousel"
                  ? "bg-gradient-to-r from-[#e7581f] to-[#fb229e] text-white shadow"
                  : "text-white/70 hover:text-white"
              }`}
            >
              <GalleryHorizontalEnd className="w-3.5 h-3.5" />
              <span>Stage Showcase</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-[11px] sm:text-xs font-inria font-bold uppercase tracking-wider transition-all cursor-pointer ${
                viewMode === "grid"
                  ? "bg-gradient-to-r from-[#e7581f] to-[#fb229e] text-white shadow"
                  : "text-white/70 hover:text-white"
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>All Events ({ALL_EVENTS.length})</span>
            </button>
          </div>
        </div>

        {/* Mobile Horizontal Category Bar */}
        {viewMode === "carousel" && (
          <div className="flex lg:hidden items-center gap-2 overflow-x-auto pb-2 no-scrollbar min-w-0" data-lenis-prevent>
            {categories.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-calistoga uppercase whitespace-nowrap border transition-all ${
                    active
                      ? "bg-gradient-to-r from-[#EA0B0F] via-[#F3BC16] to-[#FF0092] text-white border-transparent"
                      : "bg-black/50 text-white/75 border-white/20"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        )}

        {viewMode === "carousel" ? (
          <>
            {/* =====================================================
                HERO POSTER SWIPER (Authentic ignitia.in Layout)
                ===================================================== */}
            <div className="relative w-full min-w-0 py-4" ref={stageRef} data-cursor="drag">
              <Swiper
                key={activeCategory}
                onSwiper={(sw) => (swiperRef.current = sw)}
                slidesPerView="auto"
                spaceBetween={28}
                loop={currentCategoryEvents.length > 2}
                speed={550}
                autoplay={{
                  delay: 6500,
                  disableOnInteraction: true,
                  pauseOnMouseEnter: true,
                }}
                keyboard={{ enabled: !selectedEvent, onlyInViewport: true }}
                grabCursor
                modules={[Keyboard, Autoplay]}
                onSlideChange={(sw) => setActiveIndex(sw.realIndex)}
                className="!overflow-visible"
              >
                {currentCategoryEvents.map((ev, idx) => {
                  const isCurrent = idx === activeIndex;
                  return (
                    <SwiperSlide
                      key={ev.id}
                      className="!w-[255px] sm:!w-[285px] md:!w-[305px] cursor-pointer"
                      onClick={() => {
                        swiperRef.current?.slideToLoop(idx);
                        if (isCurrent) setSelectedEvent(ev);
                      }}
                    >
                      <div
                        className={`relative h-[340px] md:h-[376px] w-full transition-all duration-500 ease-out origin-left rounded-2xl ${
                          isCurrent
                            ? "scale-100 opacity-100 z-20 shadow-[0_18px_55px_rgba(251,34,158,0.35)]"
                            : "scale-[0.83] opacity-55 hover:opacity-80 z-10"
                        }`}
                      >
                        {/* Active Rainbow Frame */}
                        <div
                          className={`absolute inset-0 rounded-2xl transition-opacity duration-500 ${
                            isCurrent ? "opacity-100" : "opacity-0"
                          }`}
                          style={{
                            background:
                              "linear-gradient(135deg, #fffabe, #e7581f, #8d2357, #055a44, #fb229e, #9906be, #ffffff)",
                          }}
                        />

                        <div className="absolute inset-[5px] md:inset-[6px] rounded-xl overflow-hidden bg-black">
                          <img loading="lazy"
                            src={ev.posterurl}
                            alt={ev.name}
                            className="w-full h-full object-cover" decoding="async"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
                          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-inria text-white/90">
                            <span className="px-2.5 py-0.5 rounded-full bg-black/65 border border-white/20">
                              {ev.day}
                            </span>
                            {ev.prizePool && (
                              <span className="px-2.5 py-0.5 rounded-full bg-[#fb229e]/85 font-bold">
                                {ev.prizePool}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </SwiperSlide>
                  );
                })}
              </Swiper>

              {/* Signature Decorative Brushstroke Lines */}
              <Lines
                className="hidden lg:block absolute top-[14px] left-[335px] right-0 pointer-events-none z-10 opacity-85"
                length={950}
                flowDirection="rtl"
              />
              <Lines
                className="hidden lg:block absolute bottom-[14px] left-[335px] right-0 pointer-events-none z-10 opacity-85"
                length={950}
                flowDirection="rtl"
              />

              {/* Prev / Next Carousel Controls */}
              <div className="flex items-center gap-2.5 mt-4 md:mt-2 md:justify-end pr-2">
                <button
                  type="button"
                  onClick={() => swiperRef.current?.slidePrev()}
                  aria-label="Previous Event"
                  className="w-10 h-10 rounded-full bg-black/60 hover:bg-white/20 border border-white/25 flex items-center justify-center text-white transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <span className="text-xs font-berry tracking-widest text-white/75 px-2">
                  {(activeIndex + 1).toString().padStart(2, "0")} /{" "}
                  {currentCategoryEvents.length.toString().padStart(2, "0")}
                </span>
                <button
                  type="button"
                  onClick={() => swiperRef.current?.slideNext()}
                  aria-label="Next Event"
                  className="w-10 h-10 rounded-full bg-black/60 hover:bg-white/20 border border-white/25 flex items-center justify-center text-white transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* =====================================================
                BOTTOM SPLIT: EVENT INFO (Left) + CATEGORIES (Right)
                ===================================================== */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pt-2">
              {/* Synced Event Info */}
              <div className="lg:col-span-7 min-w-0 min-h-[280px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeEvent.id}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -18 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-4"
                  >
                    <div className="flex flex-wrap items-center gap-2.5 text-xs font-inria">
                      {activeEvent.club && (
                        <span className="px-3 py-1 rounded-full bg-white/12 border border-white/20 text-[#fffabe] font-bold uppercase tracking-wider">
                          {activeEvent.club}
                        </span>
                      )}
                      <span className="px-3 py-1 rounded-full bg-black/45 border border-white/15 text-white/85 flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#fb229e]" />
                        {activeEvent.day} • {activeEvent.time}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-black/45 border border-white/15 text-white/85 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#e7581f]" />
                        {activeEvent.venue}
                      </span>
                    </div>

                    <h1 className="text-2xl sm:text-4xl font-calistoga uppercase tracking-wide text-white leading-tight">
                      {activeEvent.name}
                    </h1>

                    <p className="text-base sm:text-lg font-inria leading-relaxed text-white/85 max-w-2xl line-clamp-3">
                      {activeEvent.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-3.5 pt-2">
                      <button
                        type="button"
                        onClick={() => setSelectedEvent(activeEvent)}
                        className="px-6 py-2.5 rounded-full gradient-border-btn text-white font-inria font-bold text-sm sm:text-base uppercase tracking-wider hover:scale-105 transition-transform cursor-pointer"
                      >
                        Know More
                      </button>

                      <Link
                        href="/register"
                        className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#e7581f] via-[#fb229e] to-[#9906be] text-white font-inria font-bold text-sm sm:text-base uppercase tracking-wider hover:scale-105 transition-transform shadow-lg"
                      >
                        Register Pass
                      </Link>

                      {activeEvent.rulebook && (
                        <a
                          href={activeEvent.rulebook}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-5 py-2.5 rounded-full border border-white/25 hover:border-white text-white/90 hover:text-white font-inria text-sm font-semibold transition-colors"
                        >
                          Rulebook ↗
                        </a>
                      )}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Right Desktop Category List (Original ignitia.in Style) */}
              <div className="hidden lg:flex lg:col-span-5 min-w-0 flex-col items-end justify-start gap-4 pr-8 pt-2">
                {categories.map((category) => {
                  const isActive = activeCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setActiveCategory(category)}
                      className={`group relative flex items-center text-base xl:text-lg uppercase tracking-wide transition-colors duration-200 font-calistoga text-right cursor-pointer ${
                        isActive
                          ? "text-white"
                          : "font-light text-white/75 hover:text-white hover:translate-x-[-4px]"
                      }`}
                    >
                      <span
                        className={
                          isActive
                            ? "bg-clip-text text-transparent bg-gradient-to-l from-[#EA0B0F] via-[#F3BC16] to-[#FF0092]"
                            : ""
                        }
                      >
                        {category}
                      </span>

                      {isActive && (
                        <motion.div
                          layoutId="activeEventMandala"
                          className="absolute left-full ml-2 top-1/2 -translate-y-1/2 w-5 h-5"
                        >
                          <img decoding="async" loading="lazy"
                            src={NAVBAR_IMAGES.categoryIcon}
                            alt=""
                            className="w-full h-full object-contain rotate-90"
                          />
                        </motion.div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </>
        ) : (
          /* =====================================================
             ALL EVENTS SEARCH & FILTERABLE GRID VIEW
             ===================================================== */
          <div className="space-y-8 pt-2">
            <div className="form-container p-4 sm:p-6 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
              <div className="relative flex-1 min-w-0">
                <Search className="w-4 h-4 text-white/60 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by event name, club (Disha, Algo, Baston, Energy, Navrang, Prayas), or category..."
                  className="input-field w-full pl-11 pr-4 py-3 text-sm font-inria"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {["ALL", "Day 1", "Day 2", "Day 3"].map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDayFilter(d)}
                    className={`px-4 py-2 rounded-xl text-xs font-inria font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                      dayFilter === d
                        ? "bg-[#fb229e] text-white"
                        : "bg-white/10 text-white/75 hover:text-white"
                    }`}
                  >
                    {d === "ALL" ? "All 3 Days" : d}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {["ALL", "Disha Club", "Algo Club", "Baston Club", "Energy Club", "Navrang Club", "Prayas Club"].map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setClubFilter(c)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-inria font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                    clubFilter === c
                      ? "bg-[#fb229e] text-white"
                      : "bg-white/10 text-white/75 hover:text-white"
                  }`}
                >
                  {c === "ALL" ? "All Clubs" : c}
                </button>
              ))}
            </div>

            <p className="text-sm text-white/60" role="status">{filteredGridEvents.length} experiences found</p>
            {filteredGridEvents.length === 0 && <div className="py-16 text-center"><p className="text-lg text-white/80">No events match your search.</p><button type="button" className="mt-4 text-sm text-[#e9d8b5] underline underline-offset-4" onClick={() => { setSearchQuery(""); setDayFilter("ALL"); setClubFilter("ALL"); }}>Clear filters</button></div>}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredGridEvents.map((ev) => (
                <TiltCard key={ev.id} className="h-full">
                  <div
                    onClick={() => setSelectedEvent(ev)}
                    role="button" tabIndex={0} aria-label={`View ${ev.name}`} data-cursor="open"
                    onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setSelectedEvent(ev); } }}
                    className="gradient-border h-full rounded-2xl overflow-hidden flex flex-col cursor-pointer group"
                  >
                    <div className="relative aspect-[4/5] w-full overflow-hidden bg-black">
                      <img decoding="async" loading="lazy"
                        src={ev.posterurl}
                        alt={ev.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-inria font-bold uppercase bg-black/70 border border-white/20 text-[#fffabe]">
                        {ev.category}
                      </span>
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                      <div>
                        <p className="text-xs font-inria uppercase tracking-wider text-[#fb229e]">
                          {ev.club} • {ev.day}
                        </p>
                        <h3 className="text-lg font-calistoga text-white mt-1 line-clamp-1">
                          {ev.name}
                        </h3>
                        <p className="text-sm font-inria text-white/75 mt-1 line-clamp-2">
                          {ev.description}
                        </p>
                      </div>
                      <div className="flex items-center justify-between text-xs font-inria text-white/70 pt-2 border-t border-white/10">
                        <span>{ev.venue}</span>
                        <span className="text-[#fffabe] font-bold">Details →</span>
                      </div>
                    </div>
                  </div>
                </TiltCard>
              ))}
            </div>
          </div>
        )}
      </div>

      <EventDetailModal
        event={selectedEvent}
        onClose={() => setSelectedEvent(null)}
      />
    </div>
  );
}

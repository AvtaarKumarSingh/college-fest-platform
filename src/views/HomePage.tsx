"use client";
import { useState, useEffect, useCallback, useRef } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import AmbientMarquee from "../components/ui/AmbientMarquee";
import {
  Calendar,
  MapPin,
  ArrowRight,
  Trophy,
  Users,
  Music,
  Globe,
  Shirt,
  HelpCircle,
} from "lucide-react";
import {
  HERO_IMAGES,
  LOADER_IMAGES,
  BROCHURE_URL,
} from "../data/siteConfig";
import { FLAGSHIP_EVENTS, PRO_SHOWS } from "../data/eventsData";
import { FEST_TIMELINE, SPONSORS_LIST } from "../data/festContent";
import {
  useEventCategory,
  useRegistrationState,
} from "../contexts/AppContexts";
import {
  PaintButton,
  MainButton,
  SectionHeading,
  Reveal,
  TiltCard,
  AnimatedCounter,
} from "../components/ui/Primitives";
import { PreloaderSparks } from "../components/ui/FloatingControls";
import ParallaxHero from "../components/ui/ParallaxHero";
import { useScrollLock } from "../contexts/ScrollContext";
import Lines from "../components/svg/Lines";

const IMAGES_TO_PRELOAD = [
  typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches ? HERO_IMAGES.backgroundMobile : HERO_IMAGES.background,
  HERO_IMAGES.girl,
  HERO_IMAGES.logo,
];

function NitrutsavPreloaderText({
  onAnimationComplete,
}: {
  onAnimationComplete: () => void;
}) {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="relative w-full max-w-[1146px] aspect-[1146/303] rotate-[-1.5deg]">
        <motion.div
          className="absolute inset-0 z-20"
          initial={{ clipPath: "inset(100% 0 0 0)" }}
          animate={{ clipPath: "inset(0% 0 0 0)" }}
          transition={{ duration: 1.1, ease: [0.42, 0, 0.2, 1] }}
          onAnimationComplete={onAnimationComplete}
        >
          <img
            src={LOADER_IMAGES.filledSvg}
            alt="Nitrutsav Filled"
            className="w-full h-full object-contain"
          />
        </motion.div>

        <div className="absolute inset-0 pointer-events-none">
          <img
            src={LOADER_IMAGES.outlineSvg}
            alt="Nitrutsav Outline"
            className="w-full h-full object-contain"
          />
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  const { setActiveCategory } = useEventCategory();
  const { hasSeenPreloader, markPreloaderSeen } = useRegistrationState();
  const navigate = useRouter().push;

  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const [showPreloader, setShowPreloader] = useState(() => !hasSeenPreloader && (typeof window === "undefined" || !window.matchMedia("(prefers-reduced-motion: reduce)").matches));
  useScrollLock(showPreloader);
  const [loadProgress, setLoadProgress] = useState(0);
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const [textAnimDone, setTextAnimDone] = useState(false);

  const [activeDayIdx, setActiveDayIdx] = useState(0);
  const [spotlightTab, setSpotlightTab] = useState<"Flagship Events" | "Pro Shows">(
    "Flagship Events"
  );

  useEffect(() => {
    if (!showPreloader) return;
    const root = document.getElementById("root");
    if (root) root.inert = true;
    return () => { if (root) root.inert = false; };
  }, [showPreloader]);

  // Preload hero layers
  useEffect(() => {
    if (!showPreloader) return;
    let loaded = 0;
    let disposed = false;
    const total = IMAGES_TO_PRELOAD.length;

    const preload = (src: string) =>
      new Promise<void>((resolve) => {
        const img = new window.Image();
        img.src = src;
        const done = () => {
          if (disposed) return resolve();
          loaded++;
          setLoadProgress((current) => Math.max(current, Math.round((loaded / total) * 100)));
          resolve();
        };
        img.onload = done;
        img.onerror = done;
      });

    Promise.all(IMAGES_TO_PRELOAD.map(preload)).then(() => {
      if (!disposed) setImagesLoaded(true);
    });

    // Safety fallback timer so preloader is never stuck on slow networks
    const fallback = setTimeout(() => {
      setLoadProgress(100);
      setImagesLoaded(true);
    }, 2200);

    return () => { disposed = true; clearTimeout(fallback); };
  }, [showPreloader]);

  const canEnter = imagesLoaded && textAnimDone;

  const handleEnterCarnival = useCallback(
    (force = false) => {
      if (!canEnter && !force) return;
      markPreloaderSeen();
      setShowPreloader(false);
    },
    [canEnter, markPreloaderSeen]
  );

  const preloaderRef = useRef<HTMLDivElement>(null);
  useScrollLock(showPreloader);

  useEffect(() => {
    if (!showPreloader) return;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const root = document.getElementById("root");
    const wasInert = root?.inert ?? false;
    if (root) root.inert = true;

    const getFocusable = () =>
      [
        ...(preloaderRef.current?.querySelectorAll<HTMLElement>(
          'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex="0"]'
        ) ?? []),
      ].filter((el) => el.getClientRects().length > 0);

    const focusFrame = requestAnimationFrame(() =>
      (getFocusable()[0] ?? preloaderRef.current)?.focus({ preventScroll: true })
    );

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        handleEnterCarnival();
      } else if (e.key === "Escape") {
        handleEnterCarnival(true);
      } else if (e.key === "Tab") {
        const elements = getFocusable();
        const first = elements[0];
        const last = elements[elements.length - 1];
        if (!first || !last) {
          e.preventDefault();
          preloaderRef.current?.focus();
        } else if (e.shiftKey && (document.activeElement === first || document.activeElement === preloaderRef.current)) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(focusFrame);
      window.removeEventListener("keydown", onKey);
      if (root) root.inert = wasInert;
      if (previousFocus?.isConnected) previousFocus.focus({ preventScroll: true });
    };
  }, [showPreloader, handleEnterCarnival]);

  useEffect(() => {
    if (!showPreloader || !canEnter) return;
    const timer = setTimeout(() => handleEnterCarnival(), 2200);
    return () => clearTimeout(timer);
  }, [showPreloader, canEnter, handleEnterCarnival]);

  const spotlightItems =
    spotlightTab === "Flagship Events" ? FLAGSHIP_EVENTS.slice(0, 4) : PRO_SHOWS.slice(0, 4);

  return (
    <div className="relative w-full overflow-x-hidden bg-[#05020a]">
      {/* =====================================================
          PRELOADER OVERLAY (Original nitrutsav.in Experience)
          ===================================================== */}
      {mounted && createPortal(<AnimatePresence>
        {showPreloader && (
          <motion.div
            ref={preloaderRef}
            tabIndex={-1}
            key="preloader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.38, ease: "easeOut" }}
            onClick={() => handleEnterCarnival()}
            role="dialog" aria-label="Welcome to NITRUTSAV" aria-modal="true" data-lenis-prevent className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-white cursor-pointer select-none overflow-hidden"
          >
            <img
              src={LOADER_IMAGES.background}
              alt="Loading background"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <PreloaderSparks />

            {/* Skip Intro Quick Pill */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleEnterCarnival(true);
              }}
              className="absolute top-6 right-6 z-30 px-4 py-1.5 rounded-full border border-black/30 bg-white/60 backdrop-blur-sm text-black text-xs font-inria font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-colors cursor-pointer"
            >
              Skip Intro →
            </button>

            <div className="relative z-20 w-[84vw] max-w-[640px] flex flex-col items-center">
              <div className="w-full aspect-[1146/303]">
                <NitrutsavPreloaderText
                  onAnimationComplete={() => setTextAnimDone(true)}
                />
              </div>

              <div className="text-black mt-6 text-center font-berlins relative min-h-20 flex flex-col items-center justify-center w-full">
                {!canEnter ? (
                  <div className="flex flex-col items-center gap-3 w-full max-w-xs">
                    <span className="animate-pulse text-sm sm:text-lg tracking-[0.2em] font-bold">
                      LOADING... {loadProgress}%
                    </span>
                    <div className="w-full h-1.5 bg-black/15 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{
                          background:
                            "linear-gradient(90deg, #e7581f, #fb229e, #9906be)",
                        }}
                        initial={{ width: "0%" }}
                        animate={{ width: `${Math.max(loadProgress, 15)}%` }}
                      />
                    </div>
                  </div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col items-center gap-6"
                  >
                    <span className="text-base sm:text-xl md:text-2xl font-bold tracking-wider uppercase text-black drop-shadow-sm">
                      WELCOME TO THE CARNIVAL OF COLORS
                    </span>

                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.06, backgroundColor: "#000", color: "#fff" }}
                      whileTap={{ scale: 0.96 }}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleEnterCarnival(true);
                      }}
                      className="border-2 border-black px-10 py-2.5 text-base sm:text-lg font-bold uppercase tracking-[0.2em] text-black bg-white/75 backdrop-blur-sm shadow-lg transition-colors cursor-pointer"
                    >
                      Enter
                    </motion.button>
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>, document.body)}

      {/* =====================================================
          MULTI-LAYER PARALLAX HERO SECTION
          ===================================================== */}
      <ParallaxHero active={!showPreloader} />

      {/* =====================================================
          INFINITE CHROMATIC CARNIVAL MARQUEE
          ===================================================== */}
      <div className="relative z-20 py-3.5 border-y border-white/15 bg-gradient-to-r from-[#8d2357]/50 via-[#055a44]/40 to-[#9906be]/50 backdrop-blur-md">
        <AmbientMarquee speed={30} gradient={false} autoFill>
          <div className="flex items-center gap-8 px-4 font-berry tracking-widest text-sm md:text-lg uppercase text-white">
            <span className="text-[#fffabe]">✦ NITRUTSAV 2026</span>
            <span>CARNIVAL OF COLORS</span>
            <span className="text-[#fb229e]">✦ ODISHA&apos;S LARGEST CULTURAL FEST</span>
            <span>50+ EVENTS &amp; PRO SHOWS</span>
            <span className="text-[#e7581f]">✦ NITRIMUN CONFERENCE</span>
            <span>FEB 6 – 8 • NIT ROURKELA</span>
          </div>
        </AmbientMarquee>
      </div>

      {/* =====================================================
          CARNIVAL SHOWCASE WRAPPER (With Original Radial Bg)
          ===================================================== */}
      <div id="carnival-experience" className="relative events-bg">
        <div className="absolute inset-0 bg-[#05020a]/82 pointer-events-none" />

        {/* 1. LEGACY STATS COUNTER SECTION */}
        <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-20 md:pt-28 pb-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {[
              {
                icon: Users,
                target: 35000,
                suffix: "+",
                label: "Festival Footfall",
                accent: "text-[#fffabe]",
              },
              {
                icon: Music,
                target: 50,
                suffix: "+",
                label: "Competitions & Shows",
                accent: "text-[#fb229e]",
              },
              {
                icon: Trophy,
                target: 10,
                prefix: "₹",
                suffix: "L+",
                label: "Prizes & Goodies",
                accent: "text-[#e7581f]",
              },
              {
                icon: Globe,
                target: 120,
                suffix: "+",
                label: "Colleges Nationwide",
                accent: "text-[#4ADE80]",
              },
            ].map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <Reveal key={stat.label} delay={idx * 0.08} direction="up">
                  <TiltCard className="p-3 sm:p-6 md:p-8 text-center h-full flex flex-col items-center justify-center gap-2">
                    <div className="flex items-center justify-center mb-2 opacity-70">
                      <Icon className={`w-5 h-5 ${stat.accent}`} />
                    </div>
                    <div className="text-2xl sm:text-4xl md:text-5xl font-berry text-white tracking-wide">
                      <AnimatedCounter
                        target={stat.target}
                        prefix={stat.prefix}
                        suffix={stat.suffix}
                      />
                    </div>
                    <p className="text-xs sm:text-sm md:text-base font-inria uppercase tracking-widest text-white/70">
                      {stat.label}
                    </p>
                  </TiltCard>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* 2. ABOUT & OFFICIAL TEASER PREVIEW */}
        <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-24">
          <SectionHeading title="The Carnival Legacy" containerClassName="mb-14" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <Reveal direction="left" className="lg:col-span-6 space-y-6">
              <div className="about-card-body-2 p-6 sm:p-8 space-y-5 shadow-2xl">
                <span className="inline-block px-3.5 py-1 rounded-full text-xs font-inria font-bold uppercase tracking-widest bg-[#fb229e]/20 border border-[#fb229e]/40 text-[#fffabe]">
                  Eastern India&apos;s Cultural Jewel
                </span>
                <h3 className="text-2xl sm:text-3xl font-calistoga text-white leading-snug">
                  Where Literature, Rhythm, Drama &amp; Chromatic Magic Collide
                </h3>
                <p className="font-inria text-base sm:text-lg text-white/85 leading-relaxed">
                  NITRUTSAV&apos;26 is the annual literary and cultural extravaganza of NIT Rourkela
                  and Odisha&apos;s largest student-held cultural festival. Bringing together
                  performers, poets, dancers, filmmakers, and debaters from across India, this
                  three-day Carnival of Colors transforms the lush NITR campus into an unforgettable
                  stage of youthful artistry.
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <MainButton href="/about" className="h-[48px] px-6 text-base">
                      Our Story &amp; Patrons <ArrowRight className="w-4 h-4" />
                    </MainButton>
                  <a
                    href={BROCHURE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-full border border-white/25 hover:border-white text-sm font-inria font-bold uppercase tracking-wider text-white/90 hover:text-white transition-colors"
                  >
                    Download Brochure ↗
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal direction="right" className="lg:col-span-6">
              <div className="relative">
                <div className="hidden sm:block absolute -top-6 left-0 z-10">
                  <Lines length={200} flowDirection="rtl" />
                </div>
                <div className="video-card-body aspect-video w-full overflow-hidden rounded-2xl shadow-[0_0_50px_rgba(231,88,31,0.2)]">
                  <iframe loading="lazy"
                    className="w-full h-full rounded-xl border-0"
                    src="https://www.youtube.com/embed/tf1e1E3EwZE"
                    title="NITRUTSAV Official Theme & Aftermovie"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
                <div className="hidden sm:block absolute -bottom-6 right-0 z-10">
                  <Lines length={200} flowDirection="ltr" />
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 3. FEATURED FLAGSHIPS & PRO SHOWS */}
        <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-24">
          <SectionHeading title="Headliners & Flagships" containerClassName="mb-8" />

          {/* Category Pill Switcher */}
          <div className="flex justify-center gap-3 mb-12">
            {(["Flagship Events", "Pro Shows"] as const).map((tab) => {
              const active = spotlightTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setSpotlightTab(tab)}
                  className={`relative px-6 py-2.5 rounded-full font-calistoga text-sm sm:text-base tracking-wider uppercase transition-all cursor-pointer ${
                    active ? "text-white" : "text-white/65 hover:text-white bg-white/5"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="homeSpotlightPill"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#e7581f] via-[#fb229e] to-[#9906be] -z-10 shadow-[0_0_25px_rgba(251,34,158,0.45)]"
                    />
                  )}
                  {tab}
                </button>
              );
            })}
          </div>

          <motion.div
            key={spotlightTab}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {spotlightItems.map((ev) => (
              <TiltCard key={ev.id} className="group h-full">
                <div
                  onClick={() => {
                    setActiveCategory(ev.category);
                    navigate("/events");
                  }}
                  className="gradient-border h-full rounded-2xl overflow-hidden flex flex-col cursor-pointer hover:shadow-[0_0_35px_rgba(251,34,158,0.28)] transition-shadow"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden">
                    <img decoding="async" loading="lazy"
                      src={ev.posterurl}
                      alt={ev.name}
                      className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-[11px] font-inria font-bold uppercase tracking-wider bg-black/65 backdrop-blur-md border border-white/20 text-[#fffabe]">
                      {ev.day}
                    </span>
                    {ev.prizePool && (
                      <span className="absolute top-3 right-3 px-3 py-1 rounded-full text-[11px] font-inria font-bold bg-[#fb229e]/85 text-white">
                        {ev.prizePool}
                      </span>
                    )}
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                    <div>
                      <p className="text-xs font-inria uppercase tracking-widest text-[#fb229e] mb-1">
                        {ev.club}
                      </p>
                      <h3 className="text-lg font-calistoga text-white leading-snug line-clamp-1">
                        {ev.name}
                      </h3>
                      <p className="text-sm font-inria text-white/75 line-clamp-2 mt-1.5">
                        {ev.description}
                      </p>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-white/10 text-xs font-inria text-white/70">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#e7581f]" />
                        {ev.venue}
                      </span>
                      <span className="text-[#fffabe] font-bold group-hover:translate-x-1 transition-transform">
                        View →
                      </span>
                    </div>
                  </div>
                </div>
              </TiltCard>
            ))}
          </motion.div>

          <div className="flex justify-center mt-12">
            <PaintButton href="/events" className="h-[60px] w-[265px]">
                View All 32+ Events
              </PaintButton>
          </div>
        </section>

        {/* 4. INTERACTIVE 3-DAY CARNIVAL SCHEDULE */}
        <section className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-16 md:py-24">
          <SectionHeading title="3-Day Carnival Lineup" containerClassName="mb-12" />

          <div className="flex flex-wrap justify-center gap-3 md:gap-5 mb-10">
            {FEST_TIMELINE.map((d, idx) => {
              const active = activeDayIdx === idx;
              return (
                <button
                  key={d.day}
                  type="button"
                  onClick={() => setActiveDayIdx(idx)}
                  className={`relative px-6 py-3.5 rounded-2xl border transition-all cursor-pointer text-left min-w-[160px] ${
                    active
                      ? "border-white bg-white/15 shadow-[0_0_28px_rgba(251,34,158,0.3)]"
                      : "border-white/15 bg-black/40 hover:border-white/40"
                  }`}
                >
                  <div className="text-xs font-inria uppercase tracking-widest text-[#fffabe]">
                    {d.date}
                  </div>
                  <div className="text-xl font-berry text-white mt-0.5">
                    {d.day} — {d.theme}
                  </div>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeDayIdx}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35 }}
              className="form-container p-6 md:p-10 space-y-4"
            >
              {FEST_TIMELINE[activeDayIdx]!.slots.map((slot, sIdx) => (
                <motion.div
                  key={slot.title}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: sIdx * 0.06 }}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
                >
                  <div className="flex min-w-0 flex-col items-start sm:flex-row sm:items-center gap-3">
                    <span className="px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-[#e7581f]/30 to-[#fb229e]/30 border border-white/20 font-berry text-sm text-[#fffabe] whitespace-nowrap">
                      <Calendar className="w-3.5 h-3.5 inline mr-1.5 -mt-0.5" />
                      {slot.time}
                    </span>
                    <h4 className="font-inria font-bold text-base md:text-lg text-white">
                      {slot.title}
                    </h4>
                  </div>
                  <span className="text-xs md:text-sm font-inria text-white/70 flex items-center gap-1.5 sm:justify-end">
                    <MapPin className="w-4 h-4 text-[#fb229e]" />
                    {slot.venue}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </section>

        {/* 5. NITRIMUN & OFFICIAL MERCH DUAL SPOTLIGHT */}
        <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-14 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Reveal direction="left">
              <TiltCard className="form-container p-8 md:p-10 h-full flex flex-col justify-between gap-6 carnival-shimmer">
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-500/20 border border-blue-400/40 text-blue-200 text-xs font-inria font-bold uppercase tracking-widest">
                    <Globe className="w-3.5 h-3.5" />
                    <span>9 Councils • School &amp; College</span>
                  </div>
                  <h3 className="text-3xl md:text-4xl font-berlins text-white">
                    NITRIMUN 2026 Conference
                  </h3>
                  <p className="font-inria text-white/80 text-base md:text-lg leading-relaxed">
                    Hosted by Cognizen, simulate UNGA DISEC, UNHRC, ECOSOC, AIPPM, Overnight Crisis
                    Committees, International Press &amp; Constitutional Moot Court. Includes
                    complimentary full NITRUTSAV 2026 access!
                  </p>
                </div>
                <div>
                  <MainButton href="/register/mun" className="h-[50px] px-7 text-base">
                      Explore Councils &amp; Register <ArrowRight className="w-4 h-4" />
                    </MainButton>
                </div>
              </TiltCard>
            </Reveal>

            <Reveal direction="right">
              <TiltCard className="form-container p-8 md:p-10 h-full flex flex-col justify-between gap-6 carnival-shimmer">
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-pink-500/20 border border-pink-400/40 text-pink-200 text-xs font-inria font-bold uppercase tracking-widest">
                    <Shirt className="w-3.5 h-3.5" />
                    <span>Hue Riot &amp; Carniquad Drops</span>
                  </div>
                  <h3 className="text-3xl md:text-4xl font-berlins text-white">
                    Official Carnival Merchandise
                  </h3>
                  <p className="font-inria text-white/80 text-base md:text-lg leading-relaxed">
                    Wear the Carnival of Colors! Grab limited-edition 240 GSM Heavyweight Oversized
                    and Regular-Fit NITRUTSAV&apos;26 tees starting at just ₹379/-.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-4">
                  <MainButton href="/merch" className="h-[50px] px-7 text-base">
                      Shop Official Merch <ArrowRight className="w-4 h-4" />
                    </MainButton>
                  <Link
                    href="/faqs"
                    className="inline-flex items-center gap-1.5 text-sm font-inria font-bold text-white/80 hover:text-white underline underline-offset-4"
                  >
                    <HelpCircle className="w-4 h-4 text-[#fffabe]" />
                    <span>Have Questions? Read FAQs</span>
                  </Link>
                </div>
              </TiltCard>
            </Reveal>
          </div>
        </section>

        {/* 6. SPONSORS MARQUEE STRIP */}
        <section className="relative z-10 py-16 md:py-24">
          <SectionHeading title="Our Carnival Partners" containerClassName="mb-12 px-4" />

          <AmbientMarquee speed={30} pauseOnHover gradient={false} autoFill className="py-4">
            {SPONSORS_LIST.map((sp) => (
              <Link
                key={sp.name}
                href="/sponsors"
                className="mx-4 w-[210px] h-[120px] rounded-2xl bg-white/10 hover:bg-white/18 border border-white/15 hover:border-white/40 backdrop-blur-md flex flex-col items-center justify-center p-4 transition-all group"
              >
                <img decoding="async" loading="lazy"
                  src={sp.logo}
                  alt={sp.name}
                  className="max-h-14 max-w-[150px] object-contain group-hover:scale-105 transition-transform"
                />
                <span className="text-[11px] font-inria uppercase tracking-widest text-white/75 mt-2 line-clamp-1">
                  {sp.name}
                </span>
              </Link>
            ))}
          </AmbientMarquee>

          <div className="flex justify-center mt-10">
            <Link
              href="/sponsors"
              className="px-6 py-2.5 rounded-full border border-white/25 hover:border-white text-sm font-inria font-bold uppercase tracking-widest text-white/85 hover:text-white transition-colors"
            >
              View All Sponsors &amp; Tiers →
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}

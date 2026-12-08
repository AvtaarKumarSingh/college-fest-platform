"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Mail, Sparkles, BookOpen, Music2, Palette, Mic2 } from "lucide-react";
import {
  INSTITUTE_OFFICIALS,
  INSTITUTE_INFO,
  type Official,
} from "../data/siteConfig";
import {
  SectionHeading,
  Reveal,
  TiltCard,
  PaintButton,
} from "../components/ui/Primitives";
import Lines from "../components/svg/Lines";

function getLengths(width: number) {
  if (width >= 1140) {
    return { about: { l1: 140, l2: 70 }, video: { l1: 180, l2: 250, l3: 110 } };
  }
  if (width >= 900) {
    return { about: { l1: 95, l2: 50 }, video: { l1: 140, l2: 220, l3: 300 } };
  }
  return { about: { l1: 80, l2: 45 }, video: { l1: 120, l2: 190, l3: 240 } };
}

function OfficialCard({ official }: { official: Official }) {
  return (
    <TiltCard className="w-full max-w-sm">
      <div className="gradient-border rounded-2xl p-6 sm:p-8 w-full h-full carnival-shimmer text-center flex flex-col justify-between gap-2 shadow-xl">
        <div>
          <span className="inline-block px-3 py-1 rounded-full text-[11px] font-inria font-bold uppercase tracking-widest bg-white/10 text-[#fffabe] mb-3 border border-white/15">
            {official.title}
          </span>
          <h3 className="text-lg sm:text-xl font-bold text-white font-inria mb-1">
            {official.name}
          </h3>
          {official.designation && (
            <p className="text-sm text-white/80 font-inria">{official.designation}</p>
          )}
          {official.society && (
            <p className="text-xs sm:text-sm text-[#fb229e] italic mt-1 font-inria">
              {official.society}
            </p>
          )}
        </div>

        {official.email && (
          <a
            href={`mailto:${official.email}`}
            className="inline-flex items-center justify-center gap-1.5 text-xs sm:text-sm text-white/75 hover:text-[#fffabe] mt-3 pt-3 border-t border-white/10 transition-colors break-all"
          >
            <Mail className="w-3.5 h-3.5 text-[#e7581f]" />
            <span>{official.email}</span>
          </a>
        )}
      </div>
    </TiltCard>
  );
}

export default function AboutPage() {
  const [lengths, setLengths] = useState(() =>
    typeof window !== "undefined"
      ? getLengths(window.innerWidth)
      : { about: { l1: 120, l2: 60 }, video: { l1: 150, l2: 230, l3: 180 } }
  );
  const [isDesktopSkew, setIsDesktopSkew] = useState(false);

  useEffect(() => {
    const onResize = () => {
      setLengths(getLengths(window.innerWidth));
      setIsDesktopSkew(window.innerWidth >= 1100);
    };
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const director = INSTITUTE_OFFICIALS[0]!;
  const deanAndPresident = INSTITUTE_OFFICIALS.slice(1, 3);
  const vicePresidents = INSTITUTE_OFFICIALS.slice(3, 5);

  return (
    <div className="relative min-h-screen overflow-hidden pb-24">
      <div className="fixed inset-0 w-full h-full back-image -z-20" />
      <div className="fixed inset-0 w-full h-full bg-black/65 pointer-events-none [mask-image:radial-gradient(circle_at_center,transparent_25%,black_85%)] -z-10" />

      {/* =====================================================
          HERO SKEWED ABOUT & VIDEO SECTION (Original Layout)
          ===================================================== */}
      <section className="min-h-screen flex items-center pt-32 pb-16 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto w-full flex flex-col lmd:flex-row items-center justify-between gap-16 lmd:gap-10">
          {/* Left Skewed About Card */}
          <motion.div
            initial={{ opacity: 0, x: -18, skewY: isDesktopSkew ? -3 : 0 }}
            animate={{ opacity: 1, x: 0, skewY: isDesktopSkew ? -3 : 0 }}
            whileHover={{ skewY: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-lg w-full flex flex-col items-center gap-5"
          >
            <SectionHeading
              title="About Us"
              lineLength={lengths.about.l1}
              lineClassName="lsm:block hidden"
            />

            <div className="about-card-body-2 font-inria text-base sm:text-lg llg:text-xl leading-relaxed shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
              IGNITIA&apos;26 is the annual literary and cultural extravaganza of NIT Rourkela and
              Odisha&apos;s largest cultural fest— a celebration of creativity, talent, and youthful
              spirit. Bringing together artists, performers, and innovators from across the nation,
              the fest promises three days of high-energy events, captivating performances, and
              unforgettable experiences. With a renewed vision and bigger stage, IGNITIA&apos;26
              aims to redefine fest culture and create memories that last a lifetime.
            </div>

            <div className="flex items-center justify-center gap-4 w-full">
              <Lines length={lengths.about.l2} className="hidden lsm:block" />
              <div className="text-2xl llg:text-3xl text-white whitespace-nowrap font-berry tracking-wider">
                IGNITIA 2026
              </div>
              <Lines
                flowDirection="rtl"
                length={lengths.about.l2}
                className="hidden lsm:block"
              />
            </div>
          </motion.div>

          {/* Right Skewed Video Card */}
          <motion.div
            initial={{ opacity: 0, x: 18, skewY: isDesktopSkew ? 3 : 0 }}
            animate={{ opacity: 1, x: 0, skewY: isDesktopSkew ? 3 : 0 }}
            whileHover={{ skewY: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl w-full flex flex-col items-center my-8 lmd:my-0"
          >
            <div className="w-full relative">
              <div className="absolute -top-12 left-0 z-10 lsm:block hidden">
                <Lines length={lengths.video.l1} flowDirection="rtl" />
              </div>
              <div className="absolute -top-8 left-0 z-10 lsm:block hidden">
                <Lines length={lengths.video.l2} flowDirection="rtl" />
              </div>
              <div className="absolute -top-4 left-0 z-10 lsm:block hidden">
                <Lines length={lengths.video.l3} flowDirection="rtl" />
              </div>

              <div className="video-card-body relative w-full aspect-video overflow-hidden rounded-xl shadow-[0_20px_60px_rgba(251,34,158,0.22)]">
                <iframe loading="lazy"
                  className="w-full h-full rounded-lg border-0"
                  src="https://www.youtube.com/embed/S8imj1ZuAl0"
                  title="IGNITIA Official Theme Reveal"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>

              <div className="absolute -bottom-4 right-0 z-10 lsm:block hidden">
                <Lines length={lengths.video.l3} flowDirection="ltr" />
              </div>
              <div className="absolute -bottom-8 right-0 z-10 lsm:block hidden">
                <Lines length={lengths.video.l2} flowDirection="ltr" />
              </div>
              <div className="absolute -bottom-12 right-0 z-10 lsm:block hidden">
                <Lines length={lengths.video.l1} flowDirection="ltr" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          FOUR PILLARS OF CARNIVAL OF COLORS
          ===================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-24">
        <SectionHeading title="Vision & Pillars" containerClassName="mb-14" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: BookOpen,
              title: "Literary Odyssey",
              desc: "Debates, investigative journalism, slam poetry, mushairas, quizzes, and NITRIMUN councils.",
              color: "text-[#fffabe]",
            },
            {
              icon: Music2,
              title: "Sonic & Rhythm",
              desc: "From Footloose & Breakbeats street dance throwdowns to Battle of Bands and Sufi fusion nights.",
              color: "text-[#fb229e]",
            },
            {
              icon: Palette,
              title: "Visual & Fine Arts",
              desc: "Palette art galleries, VIVID illuminated darkrooms, Jhoti folk art, and terracotta pottery studios.",
              color: "text-[#e7581f]",
            },
            {
              icon: Mic2,
              title: "Stage & Spotlight",
              desc: "Lalkaar street plays, Spotlight monoacts, Fashionista haute couture, and international EDM Pro Shows.",
              color: "text-[#4ADE80]",
            },
          ].map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <Reveal key={pillar.title} delay={idx * 0.08}>
                <TiltCard className="h-full">
                  <div className="about-card-body h-full flex flex-col gap-3 p-6">
                    <div className="w-11 h-11 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center">
                      <Icon className={`w-5 h-5 ${pillar.color}`} />
                    </div>
                    <h3 className="text-xl font-calistoga text-white">{pillar.title}</h3>
                    <p className="font-inria text-sm sm:text-base text-white/80 leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* =====================================================
          INSTITUTE OFFICIALS & PATRONS HIERARCHY
          ===================================================== */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <SectionHeading title="Institute Patrons" containerClassName="mb-16" />

        <div className="flex flex-col items-center gap-10">
          {/* Director */}
          <Reveal className="w-full flex justify-center">
            <OfficialCard official={director} />
          </Reveal>

          {/* Dean SW & SAC President */}
          <div className="flex flex-col sm:flex-row items-stretch justify-center gap-6 sm:gap-10 w-full">
            {deanAndPresident.map((off, idx) => (
              <Reveal
                key={off.name}
                delay={idx * 0.1}
                className="w-full max-w-sm mx-auto sm:mx-0 flex"
              >
                <OfficialCard official={off} />
              </Reveal>
            ))}
          </div>

          {/* Vice Presidents */}
          <div className="flex flex-col sm:flex-row items-stretch justify-center gap-6 sm:gap-10 w-full">
            {vicePresidents.map((off, idx) => (
              <Reveal
                key={off.name}
                delay={idx * 0.1}
                className="w-full max-w-sm mx-auto sm:mx-0 flex"
              >
                <OfficialCard official={off} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          INSTITUTE LEGAL ADDRESS & CTA
          ===================================================== */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 pt-10 pb-8 flex flex-col items-center gap-12">
        <Reveal className="w-full">
          <div className="about-card-body-2 p-8 sm:p-10 w-full text-center sm:text-left space-y-6">
            <div className="flex items-center gap-2 text-xs font-inria uppercase tracking-[0.25em] text-[#fffabe]">
              <Sparkles className="w-4 h-4 text-[#fb229e]" />
              <span>Host Institution</span>
            </div>
            <div>
              <p className="text-xs font-semibold text-white/50 uppercase tracking-widest font-inria">
                Legal Name
              </p>
              <h3 className="text-xl sm:text-2xl font-bold text-white uppercase font-inria mt-1">
                {INSTITUTE_INFO.name}
              </h3>
            </div>
            <div>
              <p className="text-xs font-semibold text-white/50 uppercase tracking-widest font-inria">
                Official Campus Address
              </p>
              <p className="text-base sm:text-lg font-semibold text-white/90 uppercase leading-relaxed font-inria mt-1">
                {INSTITUTE_INFO.location}
              </p>
            </div>
          </div>
        </Reveal>

        <div className="flex flex-wrap justify-center gap-5">
          <PaintButton to="/register" className="h-[60px] w-[240px]">Join The Carnival</PaintButton>
          <PaintButton to="/team" className="h-[60px] w-[240px]">Meet The Team</PaintButton>
        </div>
      </section>
    </div>
  );
}

"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useIsPresent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { Toaster } from "sonner";

import {
  AudioProvider,
  EventCategoryProvider,
  RegistrationProvider,
} from "@/contexts/AppContexts";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AnimatedCursor from "@/components/ui/AnimatedCursor";
import { FloatingControls } from "@/components/ui/FloatingControls";
import { SmoothScrollProvider, useSmoothScroll } from "@/contexts/ScrollContext";

const pageTitles: Record<string, string> = {
  "/": "Carnival of Colors",
  "/about": "Our Story",
  "/events": "Explore Events",
  "/team": "The Team",
  "/contact": "Contact",
  "/merch": "Official Merchandise",
  "/sponsors": "Our Partners",
  "/faqs": "Frequently Asked Questions",
  "/register": "Fest Registration",
  "/register/mun": "NITRIMUN Registration",
};

function ScrollProgressRibbon() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 25,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{
        scaleX,
        background:
          "linear-gradient(90deg, #fffabe, #e7581f, #fb229e, #9906be, #4ADE80)",
      }}
      className="fixed top-0 left-0 right-0 h-[3px] origin-left z-[1000] pointer-events-none"
    />
  );
}

function RouteStage({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? "/";
  const { scrollTo } = useSmoothScroll();
  const reduced = useReducedMotion();
  const present = useIsPresent();
  const mainRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const hash = typeof window !== "undefined" ? window.location.hash.slice(1) : "";
    const search = typeof window !== "undefined" ? window.location.search : "";
    const anchor = hash || new URLSearchParams(search).get("section");
    const target = anchor ? document.getElementById(anchor) : null;
    scrollTo(target ?? 0, true, target ? -100 : 0);
    document.title = `${pageTitles[pathname] ?? "Nitrutsav"} | NITRUTSAV 2026`;
  }, [pathname, scrollTo]);

  return (
    <motion.main
      ref={mainRef}
      id="main-content"
      tabIndex={-1}
      inert={!present}
      className="route-stage"
      initial={{ opacity: reduced ? 1 : 0 }}
      animate={{
        opacity: 1,
        transition: { duration: reduced ? 0 : 0.34, ease: [0.22, 1, 0.36, 1] },
      }}
      exit={{
        opacity: 0,
        transition: { duration: reduced ? 0 : 0.13, ease: "easeOut" },
      }}
      onAnimationComplete={() => {
        if (present && document.activeElement?.closest("header,footer")) {
          mainRef.current?.focus({ preventScroll: true });
        }
      }}
    >
      {children}
    </motion.main>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? "/";

  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
    >
      <SmoothScrollProvider>
        <AudioProvider>
          <EventCategoryProvider>
            <RegistrationProvider>
              <ScrollProgressRibbon />
              <AnimatedCursor />
              <FloatingControls />
              <Toaster position="bottom-right" richColors closeButton />

              <div className="site-shell min-h-screen flex flex-col justify-between text-white">
                <a
                  href="#main-content"
                  className="skip-link"
                  onClick={(event) => {
                    event.preventDefault();
                    document
                      .getElementById("main-content")
                      ?.focus({ preventScroll: true });
                  }}
                >
                  Skip to content
                </a>
                <Navbar />
                <div className="flex-1 min-w-0">
                  <AnimatePresence mode="wait" initial={false}>
                    <RouteStage key={pathname}>{children}</RouteStage>
                  </AnimatePresence>
                </div>
                <Footer />
              </div>
            </RegistrationProvider>
          </EventCategoryProvider>
        </AudioProvider>
      </SmoothScrollProvider>
    </MotionConfig>
  );
}

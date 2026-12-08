"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { useSmoothScroll } from "@/contexts/ScrollContext";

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

export default function Template({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? "/";
  const { scrollTo } = useSmoothScroll();
  const reduced = useReducedMotion();
  const mainRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const hash = typeof window !== "undefined" ? window.location.hash.slice(1) : "";
    const search = typeof window !== "undefined" ? window.location.search : "";
    const anchor = hash || new URLSearchParams(search).get("section");
    const target = anchor ? document.getElementById(anchor) : null;
    scrollTo(target ?? 0, true, target ? -100 : 0);
    document.title = `${pageTitles[pathname] ?? "Ignitia"} | IGNITIA 2026`;
  }, [pathname, scrollTo]);

  return (
    <motion.main
      ref={mainRef}
      id="main-content"
      tabIndex={-1}
      className="route-stage"
      initial={{ opacity: reduced ? 1 : 0 }}
      animate={{
        opacity: 1,
        transition: { duration: reduced ? 0 : 0.34, ease: [0.22, 1, 0.36, 1] },
      }}
      onAnimationComplete={() => {
        if (document.activeElement?.closest("header,footer")) {
          mainRef.current?.focus({ preventScroll: true });
        }
      }}
    >
      {children}
    </motion.main>
  );
}

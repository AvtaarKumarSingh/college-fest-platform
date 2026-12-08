"use client";

import { type ReactNode } from "react";
import { MotionConfig, motion, useScroll, useSpring } from "framer-motion";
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
import { SmoothScrollProvider } from "@/contexts/ScrollContext";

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

export function AppShell({ children }: { children: ReactNode }) {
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
                <div className="flex-1 min-w-0">{children}</div>
                <Footer />
              </div>
            </RegistrationProvider>
          </EventCategoryProvider>
        </AudioProvider>
      </SmoothScrollProvider>
    </MotionConfig>
  );
}

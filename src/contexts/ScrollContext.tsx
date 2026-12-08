import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  type ReactNode,
} from "react";
import { cancelFrame, frame } from "framer-motion";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useMediaQuery } from "../hooks/useMediaQuery";

type ScrollTarget = number | string | HTMLElement;

interface ScrollControls {
  scrollTo: (target: ScrollTarget, immediate?: boolean, offset?: number) => void;
  acquireLock: () => () => void;
}

const ScrollContext = createContext<ScrollControls | null>(null);

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const locks = useRef(0);
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const finePointer = useMediaQuery("(hover: hover) and (pointer: fine)");

  useEffect(() => {
    if (reducedMotion || !finePointer) return;

    const lenis = new Lenis({
      autoRaf: false,
      lerp: 0.14,
      smoothWheel: true,
      syncTouch: false,
      prevent: (node) => node.hasAttribute("data-lenis-prevent"),
    });
    lenisRef.current = lenis;
    if (locks.current > 0) lenis.stop();

    // Use Motion's scheduler rather than starting another permanent RAF loop.
    const update = ({ timestamp }: { timestamp: number }) => lenis.raf(timestamp);
    frame.update(update, true);

    return () => {
      cancelFrame(update);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion, finePointer]);

  const scrollTo = useCallback(
    (target: ScrollTarget, immediate = false, offset = 0) => {
      const element = typeof target === "string" ? document.querySelector<HTMLElement>(target) : target;
      if (element === null) return;
      const instant = immediate || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const lenis = lenisRef.current;
      if (lenis) {
        lenis.resize();
        lenis.scrollTo(element, { immediate: instant, force: true, offset, duration: 0.85 });
      } else {
        const top = typeof element === "number" ? element : element.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top: top + offset, behavior: instant ? "instant" : "smooth" });
      }
    },
    []
  );

  const acquireLock = useCallback(() => {
    locks.current += 1;
    if (locks.current === 1) {
      lenisRef.current?.stop();
      document.documentElement.classList.add("scroll-locked");
    }

    let released = false;
    return () => {
      if (released) return;
      released = true;
      locks.current = Math.max(0, locks.current - 1);
      if (locks.current === 0) {
        document.documentElement.classList.remove("scroll-locked");
        lenisRef.current?.start();
      }
    };
  }, []);

  const value = useMemo(() => ({ scrollTo, acquireLock }), [scrollTo, acquireLock]);
  return <ScrollContext.Provider value={value}>{children}</ScrollContext.Provider>;
}

export function useSmoothScroll() {
  const context = useContext(ScrollContext);
  if (!context) throw new Error("useSmoothScroll requires SmoothScrollProvider");
  return context;
}

export function useScrollLock(locked: boolean) {
  const { acquireLock } = useSmoothScroll();
  useEffect(() => {
    if (locked) return acquireLock();
  }, [locked, acquireLock]);
}
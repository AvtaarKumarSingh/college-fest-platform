import { useEffect, useRef, type ReactNode } from "react";
import Link from "next/link";
import {
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { HERO_IMAGES } from "../../data/siteConfig";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { useSmoothScroll } from "../../contexts/ScrollContext";
import { PaintButton, FireworksCanvas } from "./Primitives";
import { CarnivalLightStrings } from "./FloatingControls";

function Layer({ x, y, progress, depth, rotation = 0, children, className }: {
  x: MotionValue<number>;
  y: MotionValue<number>;
  progress: MotionValue<number>;
  depth: number;
  rotation?: number;
  children: ReactNode;
  className: string;
}) {
  const transform = useTransform([x, y, progress], ([px, py, scroll]) =>
    `translate3d(${Number(px) * depth}px,${Number(py) * depth + Number(scroll) * depth * 32}px,0) rotate(${rotation}deg)`
  );
  return <motion.div className={className} style={{ transform }}>{children}</motion.div>;
}

export default function ParallaxHero({ active }: { active: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const visible = useInView(ref);
  const canAnimate = useMediaQuery("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 120, damping: 20, restDelta: 0.05 });
  const y = useSpring(rawY, { stiffness: 120, damping: 20, restDelta: 0.05 });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const progress = useTransform(scrollYProgress, (value) => canAnimate ? Math.min(value, 1) : 0);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const hero = ref.current;
    if (!hero || !canAnimate || !active || !visible) return;
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      rawX.set((event.clientX / window.innerWidth - 0.5) * 48);
      rawY.set((event.clientY / window.innerHeight - 0.5) * 32);
    };
    const reset = () => { rawX.set(0); rawY.set(0); };
    hero.addEventListener("pointermove", move, { passive: true });
    hero.addEventListener("pointerleave", reset);
    return () => {
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", reset);
      reset();
    };
  }, [canAnimate, active, visible, rawX, rawY]);

  useEffect(() => {
    if (canAnimate || reduced || !active || !visible || typeof window === "undefined") return;
    const hero = ref.current;
    if (!hero) return;

    const onOrientation = (event: DeviceOrientationEvent) => {
      if (event.gamma === null && event.beta === null) return;
      const gx = Math.max(-24, Math.min(24, (event.gamma ?? 0) * 0.8));
      const gy = Math.max(-16, Math.min(16, ((event.beta ?? 45) - 45) * 0.5));
      rawX.set(gx);
      rawY.set(gy);
    };

    const DeviceOrientation = window.DeviceOrientationEvent as unknown as {
      requestPermission?: () => Promise<"granted" | "denied">;
    } | undefined;

    let listening = false;
    const startListening = () => {
      if (listening) return;
      listening = true;
      window.addEventListener("deviceorientation", onOrientation, { passive: true });
    };

    if (DeviceOrientation && typeof DeviceOrientation.requestPermission === "function") {
      const requestOnTouch = () => {
        DeviceOrientation.requestPermission?.()
          .then((state) => { if (state === "granted") startListening(); })
          .catch(() => {});
      };
      hero.addEventListener("touchstart", requestOnTouch, { once: true, passive: true });
      return () => {
        hero.removeEventListener("touchstart", requestOnTouch);
        window.removeEventListener("deviceorientation", onOrientation);
        rawX.set(0);
        rawY.set(0);
      };
    }

    startListening();
    return () => {
      window.removeEventListener("deviceorientation", onOrientation);
      rawX.set(0);
      rawY.set(0);
    };
  }, [canAnimate, reduced, active, visible, rawX, rawY]);

  const shared = { x, y, progress };
  return (
    <section ref={ref} className="carnival-hero hero-bg" aria-label="IGNITIA 2026, Carnival of Colors">
      <Layer {...shared} depth={0.4} className="hero-scenery">
        <picture>
          <source media="(max-width: 767px)" srcSet={HERO_IMAGES.backgroundMobile} />
          <img src={HERO_IMAGES.background} alt="" className="hero-scenery-image" fetchPriority="high" decoding="async" />
        </picture>
      </Layer>
      <FireworksCanvas active={active} />
      {visible && active && !reduced && <CarnivalLightStrings />}

      <Layer {...shared} depth={1.2} rotation={-8} className="hero-ornament hero-ornament--left">
        <img src={HERO_IMAGES.owlLeft} alt="" decoding="async" />
      </Layer>
      <Layer {...shared} depth={1.2} rotation={8} className="hero-ornament hero-ornament--right">
        <img src={HERO_IMAGES.owlLeft} alt="" decoding="async" />
      </Layer>
      <Layer {...shared} depth={1.5} rotation={38} className="hero-ornament hero-ornament--peacock">
        <img src={HERO_IMAGES.peacockLeft} alt="" decoding="async" />
      </Layer>
      <Layer {...shared} depth={1.1} rotation={-31} className="hero-ornament hero-ornament--owl">
        <img src={HERO_IMAGES.owlRight} alt="" decoding="async" />
      </Layer>

      <div className="hero-title-position">
        <Layer {...shared} depth={0.6} className="hero-title">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: active ? 1 : 0, y: active ? 0 : 16 }}
            transition={{ duration: reduced ? 0 : 0.7, delay: 0.1 }}
          >
            <p className="hero-edition">PSIT KANPUR <span aria-hidden="true">/</span> FEB 06 - 08, 2027</p>
            <h1 className="hero-wordmark">
              <span className="sr-only">IGNITIA 2026</span>
              <img src={HERO_IMAGES.logo} alt="" fetchPriority="high" decoding="async" />
            </h1>
          </motion.div>
        </Layer>
      </div>

      <div className="hero-character-position">
        <Layer {...shared} depth={1.7} className="hero-character">
          <img src={HERO_IMAGES.girl} alt="Illustrated Carnival of Colors performer" fetchPriority="high" decoding="async" />
        </Layer>
      </div>

      <div className="hero-vignette" />
      <motion.div
        className="hero-actions"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: active ? 1 : 0, y: active ? 0 : 12 }}
        transition={{ duration: reduced ? 0 : 0.6, delay: 0.2 }}
      >
        <div className="hero-cta-group">
          <PaintButton to="/register" className="h-14 w-[220px]">Join the Carnival <ArrowUpRight size={17} /></PaintButton>
          <Link href="/events" className="hero-secondary-link">Explore the lineup <ArrowUpRight size={16} /></Link>
        </div>
        <button type="button" onClick={() => scrollTo("#carnival-experience", false, -72)} className="hero-scroll-cue">
          <span>Discover the experience</span><ArrowDown size={14} aria-hidden="true" />
        </button>
      </motion.div>
    </section>
  );
}
import React, { memo, useEffect, useRef } from "react";
import Link from "next/link";
import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import Lines from "../svg/Lines";
import ActiveButtonSvg from "../svg/ActiveButtonSvg";
import InactiveButtonSvg from "../svg/InactiveButtonSvg";
import { cn } from "../../utils/cn";
import { useMediaQuery } from "../../hooks/useMediaQuery";

const MotionLink = motion.create(Link);

/* =====================================================
   HAND-PAINTED CARNIVAL BUTTON (Original nitrutsav.in)
   ===================================================== */
interface PaintButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children?: React.ReactNode;
  textClassName?: string;
  to?: string;
  href?: string;
}

export function PaintButton({
  children = "Register Now",
  className,
  textClassName,
  to,
  href,
  ...props
}: PaintButtonProps) {
  const target = to ?? href;
  const Component = target ? MotionLink : motion.button;
  return (
    <Component
      {...(target ? { href: target } : { type: "button" }) as any}
      whileHover={{ scale: 1.018, y: -1 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 420, damping: 30 }}
      className={cn("paint-button relative inline-flex items-center justify-center group rounded-full px-6 py-3 select-none max-w-full", className)}
      {...(props as any)}
    >
      <div className="absolute inset-0 transition-opacity duration-300 group-hover:opacity-0">
        <InactiveButtonSvg />
      </div>
      <div className="absolute inset-0 transition-opacity duration-300 opacity-0 group-hover:opacity-100">
        <ActiveButtonSvg />
      </div>
      <span
        className={cn(
          "relative z-10 min-w-0 font-inria text-base md:text-lg font-bold text-white tracking-wide flex items-center justify-center gap-2 text-center leading-snug",
          textClassName
        )}
      >
        {children}
      </span>
    </Component>
  );
}

/* =====================================================
   MAIN PILL GRADIENT BUTTON
   ===================================================== */
export function MainButton({
  children = "Register Now",
  className,
  to,
  href,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { to?: string; href?: string }) {
  const target = to ?? href;
  const Component = target ? MotionLink : motion.button;
  return (
    <Component
      {...(target ? { href: target } : { type: "button" }) as any}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.985 }}
      className={cn(
        "main-button relative inline-flex items-center justify-center min-h-11 px-6 py-3 rounded-full font-inria text-base font-bold text-white group overflow-hidden max-w-full",
        className
      )}
      style={{
        backgroundImage:
          "linear-gradient(77deg, rgba(170, 22, 126, 0.65) 2.5%, rgba(62, 113, 217, 0.65) 100%)",
      }}
      {...(props as any)}
    >
      <span className="absolute inset-0 rounded-[48px] border border-white/25 group-hover:border-white/60 transition-colors duration-300 pointer-events-none" />
      <span className="absolute -inset-0.5 rounded-[48px] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-[inset_-4px_-4px_20px_0px_rgba(255,255,255,0.25),inset_4px_4px_20px_0px_rgba(255,255,255,0.65)]" />
      <span className="relative z-10 flex min-w-0 items-center justify-center gap-2 leading-snug text-center">{children}</span>
    </Component>
  );
}

/* =====================================================
   SECTION HEADING WITH ANIMATED BRUSHSTROKE LINES
   ===================================================== */
interface SectionHeadingProps {
  title: React.ReactNode;
  showLines?: boolean;
  className?: string;
  containerClassName?: string;
  textClassName?: string;
  lineLength?: number;
  lineClassName?: string;
}

export function SectionHeading({
  title,
  showLines = true,
  className = "",
  containerClassName = "",
  textClassName = "",
  lineLength = 260,
  lineClassName = "",
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "section-heading w-full max-w-5xl mx-auto flex min-w-0 items-center justify-center gap-4 md:gap-6",
        containerClassName
      )}
    >
      {showLines && (
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
          className={cn("heading-line hidden md:block min-w-0 flex-1 origin-right", lineClassName)}
        >
          <Lines length={lineLength} />
        </motion.div>
      )}
      <motion.div
        className={cn(
          "section-heading-text min-w-0 max-w-full py-3",
          className
        )}
      >
        <h2
          className={cn(
            "font-berry uppercase text-xl md:text-2xl lg:text-3xl text-white tracking-wide text-center text-balance leading-snug",
            textClassName
          )}
        >
          {title}
        </h2>
      </motion.div>
      {showLines && (
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
          className={cn("heading-line hidden md:block min-w-0 flex-1 origin-left", lineClassName)}
        >
          <Lines flowDirection="rtl" length={lineLength} />
        </motion.div>
      )}
    </motion.div>
  );
}

/* =====================================================
   SCROLL REVEAL WRAPPER
   ===================================================== */
interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "scale";
  className?: string;
}

export function Reveal({
  children,
  delay = 0,
  direction = "up",
  className,
}: RevealProps) {
  const reduced = useReducedMotion();
  const initialMap = {
    up: { opacity: 0, y: 18 },
    down: { opacity: 0, y: -18 },
    left: { opacity: 0, x: -18 },
    right: { opacity: 0, x: 18 },
    scale: { opacity: 0, scale: 0.98 },
  };

  return (
    <motion.div
      initial={reduced ? false : initialMap[direction]}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "0px 0px -24px 0px" }}
      transition={{
        duration: reduced ? 0 : 0.5,
        delay: Math.min(delay, 0.2),
        ease: [0.22, 1, 0.36, 1],
      }}
      className={cn("min-w-0", className)}
    >
      {children}
    </motion.div>
  );
}

/* =====================================================
   3D INTERACTIVE TILT CARD WITH SPOTLIGHT
   ===================================================== */
export const TiltCard = memo(function TiltCard({
  children,
  className,
  intensity = 3,
}: {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const enabled = useMediaQuery("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
  const bounds = useRef<DOMRect | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [intensity, -intensity]), {
    stiffness: 260,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-intensity, intensity]), {
    stiffness: 260,
    damping: 22,
  });

  const handleMouseMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!ref.current || !enabled || e.pointerType !== "mouse") return;
    const rect = bounds.current ?? ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    x.set(px - 0.5);
    y.set(py - 0.5);
    glowRef.current?.style.setProperty("--spot-x", `${px * 100}%`);
    glowRef.current?.style.setProperty("--spot-y", `${py * 100}%`);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    bounds.current = null;
  };

  return (
    <motion.div
      ref={ref}
      onPointerEnter={() => { bounds.current = ref.current?.getBoundingClientRect() ?? null; }}
      onPointerMove={enabled ? handleMouseMove : undefined}
      onPointerLeave={handleMouseLeave}
      style={{
        rotateX: enabled ? rotateX : 0,
        rotateY: enabled ? rotateY : 0,
        transformPerspective: 1100,
      }}
      className={cn("tilt-surface relative min-w-0", className)}
    >
      <div
        ref={glowRef}
        className="tilt-spotlight pointer-events-none absolute inset-0 rounded-[inherit] z-20"
      />
      {children}
    </motion.div>
  );
});

/* =====================================================
   ANIMATED NUMBER COUNTER
   ===================================================== */
export function AnimatedCounter({
  target,
  suffix = "",
  prefix = "",
  duration = 1800,
}: {
  target: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!inView || !ref.current) return;
    if (reduced) {
      ref.current.textContent = `${prefix}${target.toLocaleString()}${suffix}`;
      return;
    }
    let start: number | null = null;
    let rafId = 0;

    const step = (ts: number) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      if (ref.current) ref.current.textContent = `${prefix}${Math.round(eased * target).toLocaleString()}${suffix}`;
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target, duration, prefix, suffix, reduced]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {reduced ? target.toLocaleString() : "0"}
      {suffix}
    </span>
  );
}

/* =====================================================
   CUSTOM HIGH-FPS CARNIVAL FIREWORKS & EMBERS CANVAS
   ===================================================== */
interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  color: string;
  size: number;
}

interface Rocket {
  x: number;
  y: number;
  vy: number;
  targetY: number;
  color: string;
}

const CARNIVAL_COLORS = [
  "#FFD700",
  "#FFC107",
  "#FFF3B0",
  "#FFB300",
  "#FB229E",
  "#E7581F",
  "#FFFABE",
];

export function FireworksCanvas({ className, active = true }: { className?: string; active?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const inView = useInView(canvasRef, { margin: "40px" });
  const reduced = useReducedMotion();
  const compact = useMediaQuery("(max-width: 767px)");

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !inView || !active || reduced) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let width = 0;
    let height = 0;
    let previousTime = 0;
    let nextLaunch = 0;
    const particles: Particle[] = [];
    const rockets: Rocket[] = [];

    // Pre-render each glow once; per-particle canvas shadows are expensive.
    const sprites = CARNIVAL_COLORS.map((color) => {
      const sprite = document.createElement("canvas");
      sprite.width = sprite.height = 24;
      const paint = sprite.getContext("2d")!;
      const glow = paint.createRadialGradient(12, 12, 0, 12, 12, 12);
      glow.addColorStop(0, "#fff8df");
      glow.addColorStop(0.22, color);
      glow.addColorStop(1, "transparent");
      paint.fillStyle = glow;
      paint.fillRect(0, 0, 24, 24);
      return sprite;
    });

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.25);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    const spawnExplosion = (x: number, y: number, baseColor: string) => {
      const count = compact ? 16 : 26;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
        const speed = 1.4 + Math.random() * 3.4;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.012 + Math.random() * 0.008,
          color:
            Math.random() > 0.35
              ? baseColor
              : CARNIVAL_COLORS[Math.floor(Math.random() * CARNIVAL_COLORS.length)]!,
          size: 1.6 + Math.random() * 1.8,
        });
      }
    };

    const render = (time: number) => {
      animId = requestAnimationFrame(render);
      if (time - previousTime < 32) return;
      const delta = Math.min((time - previousTime) / 16.67, 2);
      previousTime = time;
      ctx.clearRect(0, 0, width, height);

      if (time > nextLaunch && rockets.length < 2 && particles.length < 80) {
        nextLaunch = time + (compact ? 2400 : 1700);
        rockets.push({
          x: width * (0.12 + Math.random() * 0.76),
          y: height * 0.8,
          vy: -(5 + Math.random() * 2),
          targetY: height * (0.12 + Math.random() * 0.3),
          color: CARNIVAL_COLORS[Math.floor(Math.random() * CARNIVAL_COLORS.length)]!,
        });
      }

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i]!;
        r.y += r.vy * delta;
        r.vy *= Math.pow(0.993, delta);

        ctx.globalAlpha = 0.7;
        ctx.fillStyle = r.color;
        ctx.beginPath();
        ctx.arc(r.x, r.y, 1.4, 0, Math.PI * 2);
        ctx.fill();

        if (r.y <= r.targetY || Math.abs(r.vy) < 1.5) {
          spawnExplosion(r.x, r.y, r.color);
          rockets.splice(i, 1);
        }
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]!;
        p.x += p.vx * delta;
        p.y += p.vy * delta;
        p.vy += 0.025 * delta;
        p.vx *= Math.pow(0.985, delta);
        p.alpha -= p.decay * delta;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.globalAlpha = p.alpha;
        const sprite = sprites[Math.max(0, CARNIVAL_COLORS.indexOf(p.color))]!;
        ctx.drawImage(sprite, p.x - p.size * 2, p.y - p.size * 2, p.size * 4, p.size * 4);
      }
    };

    const resume = () => {
      cancelAnimationFrame(animId);
      if (!document.hidden) {
        previousTime = performance.now();
        animId = requestAnimationFrame(render);
      }
    };
    document.addEventListener("visibilitychange", resume);
    resume();
    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      document.removeEventListener("visibilitychange", resume);
      ctx.clearRect(0, 0, width, height);
    };
  }, [inView, active, reduced, compact]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn("absolute inset-0 w-full h-full pointer-events-none z-[14]", className)}
    />
  );
}

/* =====================================================
   SOCIAL BRAND ICONS
   ===================================================== */
export function InstagramIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function WhatsAppIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M12.031 2C6.508 2 2.023 6.485 2.023 12.007c0 1.766.461 3.49 1.337 5.01L2 22l5.122-1.343a9.967 9.967 0 0 0 4.906 1.287h.004c5.522 0 10.007-4.485 10.007-10.007 0-2.674-1.041-5.188-2.932-7.079A9.944 9.944 0 0 0 12.031 2Zm5.822 14.307c-.246.693-1.434 1.326-1.994 1.41-.511.077-1.158.109-1.869-.117-.431-.137-.984-.32-1.693-.626-2.979-1.286-4.925-4.286-5.074-4.485-.148-.198-1.211-1.611-1.211-3.073 0-1.462.766-2.181 1.038-2.478.273-.297.594-.372.792-.372.198 0 .396.002.569.01.183.009.428-.069.669.511.248.594.841 2.056.915 2.205.074.149.124.322.025.52-.099.198-.149.322-.297.495-.148.174-.312.388-.445.52-.149.149-.304.31-.131.607.173.297.769 1.269 1.651 2.055 1.135 1.012 2.091 1.326 2.388 1.474.297.149.47.124.644-.074.173-.198.742-.867.94-1.164.198-.297.396-.248.668-.149.273.099 1.732.817 2.029.966.297.148.495.223.569.346.074.124.074.718-.172 1.411Z" />
    </svg>
  );
}

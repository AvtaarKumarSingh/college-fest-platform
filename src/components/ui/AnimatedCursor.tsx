import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useMediaQuery } from "../../hooks/useMediaQuery";

const INTERACTIVE = 'a,button,[role="button"],summary,[data-cursor],.swiper';
const NATIVE = 'input,textarea,select,iframe,[contenteditable="true"],[data-cursor="native"]';
const SPARK_COLORS = ["#fb229e", "#e7581f", "#fffabe", "#9906be"] as const;
const SPARK_ANGLES = Array.from({ length: 12 }, (_, i) => (i * Math.PI * 2) / 12);

interface Burst {
  id: number;
  x: number;
  y: number;
}

function FirecrackerBurst({ x, y }: { x: number; y: number }) {
  return (
    <div
      style={{
        position: "fixed",
        left: x,
        top: y,
        width: 0,
        height: 0,
        pointerEvents: "none",
      }}
    >
      <motion.span
        initial={{ scale: 0.2, opacity: 0.9 }}
        animate={{ scale: 2.2, opacity: 0 }}
        transition={{ duration: 0.42, ease: "easeOut" }}
        style={{
          position: "absolute",
          left: -14,
          top: -14,
          width: 28,
          height: 28,
          borderRadius: "50%",
          border: "1.5px solid #fffabe",
          boxShadow: "0 0 12px #fb229e",
        }}
      />
      {SPARK_ANGLES.map((angle, index) => {
        const distance = index % 2 === 0 ? 34 : 22;
        const size = index % 3 === 0 ? 5 : 3.5;
        const color = SPARK_COLORS[index % SPARK_COLORS.length];
        return (
          <motion.span
            key={index}
            initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
            animate={{
              x: Math.cos(angle) * distance,
              y: Math.sin(angle) * distance,
              scale: 0,
              opacity: 0,
            }}
            transition={{ duration: 0.52, ease: "easeOut" }}
            style={{
              position: "absolute",
              left: -size / 2,
              top: -size / 2,
              width: size,
              height: size,
              borderRadius: "50%",
              backgroundColor: color,
              boxShadow: `0 0 8px ${color}`,
            }}
          />
        );
      })}
    </div>
  );
}

function Cursor() {
  const rootRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const nextBurstId = useRef(0);
  const timersRef = useRef<number[]>([]);
  const [bursts, setBursts] = useState<Burst[]>([]);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 650, damping: 42, mass: 0.45 });
  const ringY = useSpring(y, { stiffness: 650, damping: 42, mass: 0.45 });

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    let positioned = false;

    const hide = () => {
      root.dataset.visible = "false";
      document.documentElement.classList.remove("custom-cursor-active");
    };
    const show = () => {
      root.dataset.visible = "true";
      document.documentElement.classList.add("custom-cursor-active");
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      if (!positioned) {
        ringX.jump(event.clientX);
        ringY.jump(event.clientY);
        positioned = true;
      }
      x.set(event.clientX);
      y.set(event.clientY);
      if (!(event.target instanceof Element) || !event.target.closest(NATIVE)) show();
    };
    const over = (event: PointerEvent) => {
      if (!(event.target instanceof Element)) return;
      if (event.target.closest(NATIVE)) {
        hide();
        return;
      }
      const interactive = event.target.closest<HTMLElement>(INTERACTIVE);
      const drag = interactive?.closest(".swiper") && !interactive.closest("button,a");
      root.dataset.mode = drag ? "drag" : interactive ? "link" : "default";
      if (labelRef.current) {
        const label = interactive?.dataset.cursor;
        labelRef.current.textContent = drag ? "DRAG" : label === "open" ? "OPEN" : "";
      }
    };
    const press = (event: PointerEvent) => {
      root.dataset.pressed = "true";
      if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;
      const id = ++nextBurstId.current;
      setBursts((prev) => [...prev.slice(-7), { id, x: event.clientX, y: event.clientY }]);
      const timer = window.setTimeout(() => {
        setBursts((prev) => prev.filter((burst) => burst.id !== id));
        timersRef.current = timersRef.current.filter((t) => t !== timer);
      }, 600);
      timersRef.current.push(timer);
    };
    const release = () => { root.dataset.pressed = "false"; };
    const keyboard = (event: KeyboardEvent) => { if (event.key === "Tab") hide(); };
    const leave = (event: PointerEvent) => { if (!event.relatedTarget) hide(); };
    const visibility = () => { if (document.hidden) hide(); };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    window.addEventListener("pointerout", leave, { passive: true });
    window.addEventListener("pointerdown", press, { passive: true });
    window.addEventListener("pointerup", release, { passive: true });
    window.addEventListener("blur", hide);
    window.addEventListener("keydown", keyboard);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      hide();
      timersRef.current.forEach((timer) => window.clearTimeout(timer));
      timersRef.current = [];
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      window.removeEventListener("pointerout", leave);
      window.removeEventListener("pointerdown", press);
      window.removeEventListener("pointerup", release);
      window.removeEventListener("blur", hide);
      window.removeEventListener("keydown", keyboard);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, [x, y, ringX, ringY]);

  return createPortal(
    <>
      <div
        aria-hidden="true"
        style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 20000 }}
      >
        {bursts.map((burst) => (
          <FirecrackerBurst key={burst.id} x={burst.x} y={burst.y} />
        ))}
      </div>
      <div ref={rootRef} className="custom-cursor" data-visible="false" data-mode="default" aria-hidden="true">
        <motion.div className="cursor-position" style={{ x: ringX, y: ringY }}>
          <div className="cursor-ring"><span ref={labelRef} className="cursor-label" /></div>
        </motion.div>
        <motion.div className="cursor-position" style={{ x, y }}>
          <div className="cursor-dot" />
        </motion.div>
      </div>
    </>,
    document.body
  );
}

export default function AnimatedCursor() {
  const enabled = useMediaQuery("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
  return enabled ? <Cursor /> : null;
}
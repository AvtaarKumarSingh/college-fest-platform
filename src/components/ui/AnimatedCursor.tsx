import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useMediaQuery } from "../../hooks/useMediaQuery";

const INTERACTIVE = 'a,button,[role="button"],summary,[data-cursor],.swiper';
const NATIVE = 'input,textarea,select,iframe,[contenteditable="true"],[data-cursor="native"]';

function Cursor() {
  const rootRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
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
    const press = () => { root.dataset.pressed = "true"; };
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
    <div ref={rootRef} className="custom-cursor" data-visible="false" data-mode="default" aria-hidden="true">
      <motion.div className="cursor-position" style={{ x: ringX, y: ringY }}>
        <div className="cursor-ring"><span ref={labelRef} className="cursor-label" /></div>
      </motion.div>
      <motion.div className="cursor-position" style={{ x, y }}>
        <div className="cursor-dot" />
      </motion.div>
    </div>,
    document.body
  );
}

export default function AnimatedCursor() {
  const enabled = useMediaQuery("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
  return enabled ? <Cursor /> : null;
}
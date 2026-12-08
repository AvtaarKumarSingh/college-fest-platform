import { useState } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { ArrowUp, Volume2, VolumeX } from "lucide-react";
import { useAudio } from "../../contexts/AppContexts";
import { useSmoothScroll } from "../../contexts/ScrollContext";

/* =====================================================
   TWINKLING CARNIVAL FAIRY LIGHT STRINGS (Hero Top)
   ===================================================== */
export function CarnivalLightStrings() {
  const bulbsLeft = [
    { cx: 40, cy: 18, color: "#FFFABE", delay: 0 },
    { cx: 95, cy: 34, color: "#FB229E", delay: 0.3 },
    { cx: 155, cy: 46, color: "#FFD700", delay: 0.6 },
    { cx: 220, cy: 50, color: "#E7581F", delay: 0.9 },
    { cx: 285, cy: 44, color: "#4ADE80", delay: 1.2 },
    { cx: 345, cy: 28, color: "#FFFABE", delay: 0.4 },
  ];

  const bulbsRight = [
    { cx: 55, cy: 28, color: "#FFFABE", delay: 0.2 },
    { cx: 115, cy: 44, color: "#9906BE", delay: 0.5 },
    { cx: 180, cy: 50, color: "#FFD700", delay: 0.8 },
    { cx: 245, cy: 46, color: "#FB229E", delay: 1.1 },
    { cx: 305, cy: 34, color: "#E7581F", delay: 0.3 },
    { cx: 360, cy: 18, color: "#FFFABE", delay: 0.7 },
  ];

  return (
    <div className="pointer-events-none absolute top-0 inset-x-0 z-[22] hidden md:flex justify-between px-4 opacity-90">
      <motion.svg
        width="400"
        height="80"
        viewBox="0 0 400 80"
        fill="none"
        animate={{ rotate: [0, 0.8, 0, -0.8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="origin-top-left"
      >
        <path
          d="M0 4 Q 200 88 400 6"
          stroke="rgba(255,250,190,0.45)"
          strokeWidth="1.5"
          fill="none"
        />
        {bulbsLeft.map((b, idx) => (
          <g key={idx}>
            <motion.circle
              cx={b.cx}
              cy={b.cy}
              r="7"
              fill={b.color}
              animate={{ opacity: [0.35, 0.95, 0.35], scale: [0.9, 1.25, 0.9] }}
              transition={{
                duration: 2.2,
                delay: b.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{ filter: "blur(4px)" }}
            />
            <circle cx={b.cx} cy={b.cy} r="3" fill="#ffffff" />
          </g>
        ))}
      </motion.svg>

      <motion.svg
        width="400"
        height="80"
        viewBox="0 0 400 80"
        fill="none"
        animate={{ rotate: [0, -0.8, 0, 0.8, 0] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
        className="origin-top-right"
      >
        <path
          d="M0 6 Q 200 88 400 4"
          stroke="rgba(255,250,190,0.45)"
          strokeWidth="1.5"
          fill="none"
        />
        {bulbsRight.map((b, idx) => (
          <g key={idx}>
            <motion.circle
              cx={b.cx}
              cy={b.cy}
              r="7"
              fill={b.color}
              animate={{ opacity: [0.4, 1, 0.4], scale: [0.9, 1.25, 0.9] }}
              transition={{
                duration: 2.4,
                delay: b.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{ filter: "blur(4px)" }}
            />
            <circle cx={b.cx} cy={b.cy} r="3" fill="#ffffff" />
          </g>
        ))}
      </motion.svg>
    </div>
  );
}

/* =====================================================
   FLOATING CHROMATIC MOTES FOR PRELOADER
   ===================================================== */
const MOTES = [
  { left: "12%", size: 8, color: "#E7581F", dur: 4.5, delay: 0 },
  { left: "24%", size: 10, color: "#FB229E", dur: 5.2, delay: 0.4 },
  { left: "38%", size: 6, color: "#9906BE", dur: 4.8, delay: 0.8 },
  { left: "52%", size: 9, color: "#055A44", dur: 5.5, delay: 0.2 },
  { left: "66%", size: 7, color: "#F3BC16", dur: 4.3, delay: 0.6 },
  { left: "78%", size: 11, color: "#8D2357", dur: 5.0, delay: 0.3 },
  { left: "88%", size: 8, color: "#FB229E", dur: 4.7, delay: 0.9 },
];

export function PreloaderSparks() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden z-10">
      {MOTES.map((m, idx) => (
        <motion.span
          key={idx}
          initial={{ y: "105vh", opacity: 0, scale: 0.6 }}
          animate={{
            y: "-10vh",
            opacity: [0, 0.65, 0.65, 0],
            scale: [0.6, 1.15, 0.8],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: m.dur,
            delay: m.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            left: m.left,
            width: m.size,
            height: m.size,
            backgroundColor: m.color,
          }}
          className="absolute rounded-full blur-[0.5px]"
        />
      ))}
    </div>
  );
}

/* =====================================================
   FLOATING SCROLL-TO-TOP & SOUND QUICK DOCK
   ===================================================== */
export function FloatingControls() {
  const [visible, setVisible] = useState(false);
  const { scrollYProgress, scrollY } = useScroll();
  const { isPlaying, toggle } = useAudio();
  const { scrollTo } = useSmoothScroll();

  useMotionValueEvent(scrollY, "change", (value) => {
    setVisible((previous) => previous === (value > 500) ? previous : value > 500);
  });

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          className="floating-controls fixed bottom-5 left-4 sm:bottom-6 sm:left-6 z-[850] flex items-center gap-2.5"
        >
          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.92 }}
            onClick={() => scrollTo(0)}
            aria-label="Scroll to top"
            className="relative w-12 h-12 rounded-full bg-black/75 backdrop-blur-xl border border-white/20 flex items-center justify-center text-white shadow-[0_8px_30px_rgba(0,0,0,0.6)] cursor-pointer"
          >
            <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 48 48">
              <circle
                cx="24"
                cy="24"
                r="21"
                fill="none"
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="2.5"
              />
              <motion.circle
                cx="24"
                cy="24"
                r="21"
                fill="none"
                stroke="#fb229e"
                strokeWidth="2.5"
                strokeLinecap="round"
                style={{ pathLength: scrollYProgress }}
              />
            </svg>
            <ArrowUp className="w-4 h-4 text-[#fffabe]" />
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            onClick={toggle}
            aria-label={isPlaying ? "Mute Carnival Audio" : "Play Carnival Audio"}
            className="hidden sm:flex w-10 h-10 rounded-full bg-black/90 border border-white/20 items-center justify-center text-white cursor-pointer"
          >
            {isPlaying ? (
              <Volume2 className="w-4 h-4 text-[#4ADE80]" />
            ) : (
              <VolumeX className="w-4 h-4 text-white/65" />
            )}
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

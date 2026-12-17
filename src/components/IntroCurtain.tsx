"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const SESSION_KEY = "pritam-calm-curtain-seen";

/**
 * Classy session-once architectural split curtain inspired by horizontal shoji/scroll openings.
 * Fast (~0.85s), skips automatically under prefers-reduced-motion or repeat visits,
 * and never blocks SEO/SSR markup underneath.
 */
export function IntroCurtain() {
  const prefersReducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<"hidden" | "counting" | "opening">("hidden");
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) return;
    try {
      if (window.sessionStorage.getItem(SESSION_KEY)) return;
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      return;
    }

    const startFrame = window.requestAnimationFrame(() => setPhase("counting"));
    const startedAt = performance.now();
    const duration = 520;
    let raf = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startedAt) / duration);
      setCount(Math.round(progress * 100));
      if (progress < 1) {
        raf = window.requestAnimationFrame(tick);
      } else {
        setPhase("opening");
      }
    };

    raf = window.requestAnimationFrame(tick);
    const doneTimer = window.setTimeout(() => setPhase("hidden"), 1250);

    return () => {
      window.cancelAnimationFrame(startFrame);
      window.cancelAnimationFrame(raf);
      window.clearTimeout(doneTimer);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion || phase === "hidden") return null;

  const isOpening = phase === "opening";

  return (
    <AnimatePresence>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[110] flex overflow-hidden"
      >
        {/* Left Sliding Panel */}
        <motion.div
          initial={{ x: "0%" }}
          animate={{ x: isOpening ? "-100%" : "0%" }}
          transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
          className="relative h-full w-1/2 border-r border-[rgba(213,182,142,0.22)] bg-[#11171B]"
        />

        {/* Right Sliding Panel */}
        <motion.div
          initial={{ x: "0%" }}
          animate={{ x: isOpening ? "100%" : "0%" }}
          transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
          className="relative h-full w-1/2 border-l border-[rgba(213,182,142,0.22)] bg-[#11171B]"
        />

        {/* Center Monospace Counter & Tagline */}
        <motion.div
          animate={{ opacity: isOpening ? 0 : 1, scale: isOpening ? 0.96 : 1 }}
          transition={{ duration: 0.25 }}
          className="absolute inset-0 flex flex-col items-center justify-center text-center"
        >
          <span className="font-mono text-3xl font-medium tracking-[0.18em] text-[#E9E8E0] tabular-nums sm:text-4xl">
            {String(count).padStart(3, "0")}
          </span>
          <span className="mt-2 font-mono text-[11px] tracking-[0.28em] text-[#D5B68E] uppercase">
            CALM IN CHAOS
          </span>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { KakashiMotif } from "@/components/KakashiMotif";

const SESSION_KEY = "pritam-calm-curtain-v2";

/**
 * Brief architectural entrance overlay:
 * Displays minimal geometric mark + "INITIALIZING EXPERIENCE..." -> "DEBABRATA PRITAM"
 * then parts horizontally into the dark slate canvas. Skipped under prefers-reduced-motion.
 */
export function IntroCurtain() {
  const prefersReducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<
    "hidden" | "init" | "reveal-name" | "opening"
  >("hidden");

  useEffect(() => {
    if (prefersReducedMotion) return;
    try {
      if (window.sessionStorage.getItem(SESSION_KEY)) return;
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      return;
    }

    const startFrame = window.requestAnimationFrame(() => setPhase("init"));
    const nameTimer = window.setTimeout(() => setPhase("reveal-name"), 440);
    const openTimer = window.setTimeout(() => setPhase("opening"), 880);
    const doneTimer = window.setTimeout(() => setPhase("hidden"), 1500);

    return () => {
      window.cancelAnimationFrame(startFrame);
      window.clearTimeout(nameTimer);
      window.clearTimeout(openTimer);
      window.clearTimeout(doneTimer);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion || phase === "hidden") return null;

  const isOpening = phase === "opening";
  const showName = phase === "reveal-name" || isOpening;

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
          transition={{ duration: 0.62, ease: [0.76, 0, 0.24, 1] }}
          className="h-full w-1/2 border-r border-[rgba(213,182,142,0.22)] bg-[#11171B]"
        />

        {/* Right Sliding Panel */}
        <motion.div
          initial={{ x: "0%" }}
          animate={{ x: isOpening ? "100%" : "0%" }}
          transition={{ duration: 0.62, ease: [0.76, 0, 0.24, 1] }}
          className="h-full w-1/2 border-l border-[rgba(213,182,142,0.22)] bg-[#11171B]"
        />

        {/* Center Identity Sequence */}
        <motion.div
          animate={{ opacity: isOpening ? 0 : 1, scale: isOpening ? 0.97 : 1 }}
          transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
          className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
          >
            <KakashiMotif className="h-10 w-10" />
          </motion.div>

          <p className="mt-5 font-mono text-[11px] tracking-[0.26em] text-[#9FB3BF] uppercase">
            {showName ? "CALM IN CHAOS" : "INITIALIZING EXPERIENCE..."}
          </p>

          <div className="mt-3 h-px w-44 overflow-hidden bg-[rgba(197,203,201,0.18)]">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: showName ? 1 : 0.45 }}
              transition={{ duration: 0.42, ease: [0.23, 1, 0.32, 1] }}
              style={{ transformOrigin: "left" }}
              className="h-full w-full bg-[#D5B68E]"
            />
          </div>

          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: showName ? 1 : 0, y: showName ? 0 : 6 }}
            transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
            className="mt-4 font-[family-name:var(--font-display)] text-2xl font-bold tracking-[0.06em] text-[#E9E8E0] sm:text-3xl"
          >
            DEBABRATA PRITAM
          </motion.p>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

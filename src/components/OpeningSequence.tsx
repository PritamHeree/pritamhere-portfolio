"use client";

import { useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { profile } from "@/data/profile";
import { useReducedMotionPref } from "@/hooks/useMedia";
import { useScrollLock } from "@/hooks/smoothScroll";
import { OpeningEyes } from "@/components/OpeningEyes";
import { EyeEmblemFallback } from "@/components/EyeEmblem3D";
import { MagneticButton } from "@/components/MagneticButton";

const EyeEmblem3D = dynamic(
  () => import("@/components/EyeEmblem3D").then((m) => m.EyeEmblem3D),
  { ssr: false, loading: () => <EyeEmblemFallback className="h-64 w-64 sm:h-80 sm:w-80" /> }
);

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * 6-Stage Cinematic Eye-Opening Opening Sequence:
 * Stage 01: Obsidian darkness & deep burgundy ambient glow
 * Stage 02: Closed eyes emerge
 * Stage 03: Eyes open smoothly revealing crimson Mangekyo-inspired irises & blink naturally
 * Stage 04: Name, academic details, role & CALM IN CHAOS reveal beneath
 * Stage 05: Subtle crimson reflection, drifting dark feather silhouettes & 3D ring depth
 * Stage 06: ENTER PORTFOLIO -> smooth crimson circular iris-mask expansion exit
 */
export function OpeningSequence({ onDone }: { onDone: () => void }) {
  useScrollLock(true);
  const reduced = useReducedMotionPref();
  const [stage, setStage] = useState(reduced ? 6 : 1);
  const [exiting, setExiting] = useState(false);

  const triggerExit = useCallback(() => {
    if (reduced) {
      onDone();
      return;
    }
    setExiting(true);
    window.setTimeout(() => {
      onDone();
    }, 520);
  }, [onDone, reduced]);

  useEffect(() => {
    if (reduced) return;
    const timers = [
      window.setTimeout(() => setStage(2), 200),  // Closed eyes emerge
      window.setTimeout(() => setStage(3), 520),  // Eyes begin opening & blinking
      window.setTimeout(() => setStage(4), 1450), // Name & academic details reveal
      window.setTimeout(() => setStage(5), 1850), // Role & CALM IN CHAOS
      window.setTimeout(() => setStage(6), 2180), // ENTER PORTFOLIO button active
    ];
    return () => timers.forEach(clearTimeout);
  }, [reduced]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter") triggerExit();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [triggerExit]);

  const handleEyesReady = useCallback(() => {
    setStage((prev) => Math.max(prev, 4));
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-[120] flex flex-col items-center justify-center overflow-hidden bg-[#070709] px-5 py-8 text-center"
      initial={{ opacity: 1 }}
      animate={
        exiting
          ? {
              opacity: 0,
              clipPath: "circle(150% at 50% 42%)",
              scale: 1.04,
            }
          : {
              opacity: 1,
              clipPath: "circle(150% at 50% 42%)",
              scale: 1,
            }
      }
      exit={{ opacity: 0 }}
      transition={{ duration: 0.52, ease: EASE }}
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio opening sequence"
    >
      {/* Iris-expansion exit crimson aperture flash */}
      {exiting ? (
        <motion.div
          aria-hidden="true"
          initial={{ scale: 0.08, opacity: 0.85 }}
          animate={{ scale: 18, opacity: 0 }}
          transition={{ duration: 0.52, ease: EASE }}
          className="pointer-events-none fixed top-[42%] left-1/2 z-50 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-[#B5122B] bg-[#3D1019]/50"
        />
      ) : null}

      {/* Top & bottom cinema letterbox bars */}
      <motion.div
        className="pointer-events-none absolute inset-x-0 top-0 z-30 h-[4.5vh] bg-[#040406]"
        initial={{ y: 0 }}
        animate={{ y: stage >= 6 ? "-100%" : 0 }}
        transition={{ duration: 0.75, ease: EASE }}
      />
      <motion.div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[4.5vh] bg-[#040406]"
        initial={{ y: 0 }}
        animate={{ y: stage >= 6 ? "100%" : 0 }}
        transition={{ duration: 0.75, ease: EASE }}
      />

      {/* Stage 01: Obsidian & Deep Burgundy atmospheric glow */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(54% 48% at 50% 40%, rgba(128,14,32,0.28), rgba(61,16,25,0.34) 36%, rgba(17,16,20,0.92) 72%, rgba(7,7,9,1) 100%)",
        }}
        initial={{ opacity: 0.1 }}
        animate={{ opacity: stage >= 2 ? 1 : 0.35 }}
        transition={{ duration: 0.9 }}
      />

      {/* Fine film grain */}
      <div
        aria-hidden="true"
        className="bg-fine-grain pointer-events-none absolute inset-0 opacity-65"
      />

      {/* Stage 05: Subtle floating dark feather silhouettes */}
      {!reduced ? (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {[
            { top: "18%", left: "12%", rot: -28, dur: 9 },
            { top: "68%", left: "16%", rot: 36, dur: 11 },
            { top: "24%", right: "14%", rot: 22, dur: 10 },
            { top: "72%", right: "12%", rot: -42, dur: 12 },
          ].map((f, i) => (
            <motion.svg
              key={i}
              viewBox="0 0 40 16"
              className="absolute h-4 w-10 text-[#211116]"
              style={{ top: f.top, left: f.left, right: f.right }}
              initial={{ opacity: 0, rotate: f.rot }}
              animate={
                stage >= 3
                  ? {
                      opacity: [0.15, 0.48, 0.18],
                      y: [-8, 12, -8],
                      x: [0, i % 2 === 0 ? 10 : -10, 0],
                      rotate: [f.rot, f.rot + 12, f.rot],
                    }
                  : { opacity: 0 }
              }
              transition={{ duration: f.dur, repeat: Infinity, ease: "easeInOut" }}
              fill="currentColor"
              stroke="#800E20"
              strokeWidth="0.6"
            >
              <path d="M2 10 C12 2, 28 2, 38 6 C28 11, 14 13, 2 10 Z" />
            </motion.svg>
          ))}
        </div>
      ) : null}

      {/* Center Stage Content */}
      <div className="relative z-10 flex w-full max-w-3xl flex-col items-center">
        {/* Background subtle 3D concentric geometric metallic ring */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 left-1/2 -z-10 -translate-x-1/2 sm:-top-20"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={stage >= 3 ? { opacity: 0.24, scale: 1 } : {}}
          transition={{ duration: 1.0, ease: EASE }}
        >
          <EyeEmblem3D className="h-64 w-64 sm:h-80 sm:w-80" />
        </motion.div>

        {/* Stage 02 & 03: Large Sculpted Closed -> Opening -> Blinking Eyes */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={
            stage >= 2
              ? { opacity: 1, scale: 1, y: stage >= 4 ? -12 : 0 }
              : {}
          }
          transition={{ duration: 0.7, ease: EASE }}
          className="mb-6 sm:mb-8"
        >
          <OpeningEyes reducedMotion={reduced} onSequenceReady={handleEyesReady} />
        </motion.div>

        {/* Stage 04: Name + Academic Info */}
        <motion.h2
          initial={{ opacity: 0, y: 16, letterSpacing: "0.2em" }}
          animate={
            stage >= 4 ? { opacity: 1, y: 0, letterSpacing: "0.06em" } : {}
          }
          transition={{ duration: 0.65, ease: EASE }}
          className="font-cinema text-[clamp(2.8rem,8.8vw,5.6rem)] leading-[0.88] text-[#EAE5E6] drop-shadow-[0_6px_32px_rgba(128,14,32,0.45)]"
        >
          DEBABRATA PRITAM
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={stage >= 4 ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.1, ease: EASE }}
          className="mt-3 space-y-0.5 font-mono text-[11px] text-[#D8D2D3] sm:text-xs"
        >
          <p>Department of Computer Science and Engineering</p>
          <p className="text-[#ABA3A9]">{profile.university}</p>
        </motion.div>

        {/* Role & Exact Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={stage >= 5 ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, ease: EASE }}
          className="mt-5 space-y-2.5"
        >
          <p className="font-mono text-[10.5px] font-semibold tracking-[0.2em] text-[#D8D2D3] uppercase sm:text-xs sm:tracking-[0.26em]">
            <span className="block sm:inline">ASPIRING AI &amp; ML ENGINEER</span>
            <span className="mx-2 hidden text-[#800E20] sm:inline">·</span>
            <span className="mt-0.5 block sm:mt-0 sm:inline">FULL-STACK DEVELOPER</span>
          </p>
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-[#800E20]" aria-hidden="true" />
            <span className="font-mono text-xs font-bold tracking-[0.34em] text-[#D32943] uppercase sm:text-sm">
              {profile.brandStatement}
            </span>
            <span className="h-px w-8 bg-[#800E20]" aria-hidden="true" />
          </div>
        </motion.div>

        {/* Stage 06: ENTER PORTFOLIO */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={stage >= 6 ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45, ease: EASE }}
          className="mt-8"
        >
          <MagneticButton>
            <button
              type="button"
              data-cursor="play"
              onClick={triggerExit}
              tabIndex={stage >= 6 ? 0 : -1}
              className="group inline-flex items-center gap-3 rounded-[2px] border border-[#B5122B] bg-[#3D1019] px-8 py-3.5 font-mono text-xs font-bold tracking-[0.2em] text-[#EAE5E6] uppercase shadow-[0_0_38px_rgba(128,14,32,0.45)] transition hover:bg-[#B5122B] hover:text-[#EAE5E6]"
            >
              <span>Enter Portfolio</span>
              <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">
                →
              </span>
            </button>
          </MagneticButton>
        </motion.div>
      </div>

      {/* Skip control always accessible */}
      <button
        type="button"
        onClick={triggerExit}
        className="absolute top-[calc(4.5vh+14px)] right-4 z-40 rounded-[2px] border border-[rgba(216,210,211,0.28)] bg-[#111014]/88 px-4 py-2 font-mono text-[10.5px] font-semibold tracking-[0.2em] text-[#D8D2D3] transition hover:border-[#B5122B] hover:text-[#EAE5E6]"
      >
        SKIP INTRO
      </button>
    </motion.div>
  );
}

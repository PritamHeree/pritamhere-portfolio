"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { profile } from "@/data/profile";
import { useReducedMotionPref } from "@/hooks/useMedia";
import { useScrollLock } from "@/hooks/smoothScroll";
import { EyeEmblemFallback } from "@/components/EyeEmblem3D";
import { MagneticButton } from "@/components/MagneticButton";

const EyeEmblem3D = dynamic(
  () => import("@/components/EyeEmblem3D").then((m) => m.EyeEmblem3D),
  { ssr: false, loading: () => <EyeEmblemFallback className="h-44 w-44 sm:h-52 sm:w-52" /> }
);

const EASE = [0.22, 1, 0.36, 1] as const;

const TIMELINE = [
  { at: 120, beat: 1 }, // Crimson eclipse emergence
  { at: 420, beat: 2 }, // Abstract 3D emblem reveal
  { at: 760, beat: 3 }, // Name + academic affiliation
  { at: 1080, beat: 4 }, // Role + CALM IN CHAOS
  { at: 1380, beat: 5 }, // Enter Portfolio CTA
];

/**
 * Session-once cinematic opening sequence before the 4-persona selector.
 * Features obsidian + deep burgundy eclipse atmosphere, original 3D geometric
 * eye-inspired emblem, academic details, role, and exact tagline CALM IN CHAOS.
 * Fast, replayable, reduced-motion safe, and never blocks entry on WebGL failure.
 */
export function OpeningSequence({ onDone }: { onDone: () => void }) {
  useScrollLock(true);
  const reduced = useReducedMotionPref();
  const [beat, setBeat] = useState(reduced ? 5 : 0);

  useEffect(() => {
    if (reduced) return;
    const timers = TIMELINE.map(({ at, beat: b }) =>
      window.setTimeout(() => setBeat(b), at)
    );
    return () => timers.forEach(clearTimeout);
  }, [reduced]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter") onDone();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[120] flex flex-col items-center justify-center overflow-hidden bg-[#08080B] px-5 py-8 text-center"
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.55, ease: EASE }}
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio opening sequence"
    >
      {/* Top & bottom letterbox bars */}
      <motion.div
        className="absolute inset-x-0 top-0 z-30 h-[5vh] bg-[#040406]"
        initial={{ y: 0 }}
        animate={{ y: beat >= 5 ? "-100%" : 0 }}
        transition={{ duration: 0.8, ease: EASE }}
      />
      <motion.div
        className="absolute inset-x-0 bottom-0 z-30 h-[5vh] bg-[#040406]"
        initial={{ y: 0 }}
        animate={{ y: beat >= 5 ? "100%" : 0 }}
        transition={{ duration: 0.8, ease: EASE }}
      />

      {/* Deep burgundy + crimson eclipse atmospheric lighting */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(52% 48% at 50% 42%, rgba(185,35,61,0.22), rgba(40,19,27,0.5) 38%, rgba(8,8,11,0.98) 76%)",
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: beat >= 1 ? 1 : 0 }}
        transition={{ duration: 0.9 }}
      />

      {/* Subtle fine grain */}
      <div
        aria-hidden="true"
        className="bg-fine-grain pointer-events-none absolute inset-0 opacity-60"
      />

      <div className="relative z-10 flex max-w-2xl flex-col items-center">
        {/* Original Abstract 3D Eye-Inspired Emblem */}
        <motion.div
          initial={{ opacity: 0, scale: 0.86 }}
          animate={beat >= 2 ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.75, ease: EASE }}
          className="mb-4 flex items-center justify-center sm:mb-6"
        >
          <EyeEmblem3D className="h-40 w-40 sm:h-52 sm:w-52" />
        </motion.div>

        {/* Name — NO trailing full stop */}
        <motion.h2
          initial={{ opacity: 0, y: 14, letterSpacing: "0.18em" }}
          animate={
            beat >= 3 ? { opacity: 1, y: 0, letterSpacing: "0.06em" } : {}
          }
          transition={{ duration: 0.65, ease: EASE }}
          className="font-cinema text-[clamp(2.8rem,9vw,5.4rem)] leading-[0.9] text-[#F0ECEB] drop-shadow-[0_6px_32px_rgba(185,35,61,0.28)]"
        >
          DEBABRATA PRITAM
        </motion.h2>

        {/* Academic Info */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={beat >= 3 ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.1, ease: EASE }}
          className="mt-3 space-y-0.5 font-mono text-[11px] text-[#ADB3BD] sm:text-xs"
        >
          <p>Department of Computer Science and Engineering</p>
          <p className="text-[#999096]">{profile.university}</p>
        </motion.div>

        {/* Role & Exact Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={beat >= 4 ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, ease: EASE }}
          className="mt-5 space-y-2.5"
        >
          <p className="font-mono text-[10.5px] font-semibold tracking-[0.2em] text-[#ADB3BD] uppercase sm:text-xs sm:tracking-[0.26em]">
            {profile.displayTitle}
          </p>
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-[#6F1528]" aria-hidden="true" />
            <span className="font-mono text-xs font-bold tracking-[0.34em] text-[#D04A57] uppercase sm:text-sm">
              {profile.brandStatement}
            </span>
            <span className="h-px w-8 bg-[#6F1528]" aria-hidden="true" />
          </div>
        </motion.div>

        {/* Enter Portfolio CTA */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={beat >= 5 ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45, ease: EASE }}
          className="mt-8"
        >
          <MagneticButton>
            <button
              type="button"
              data-cursor="play"
              onClick={onDone}
              tabIndex={beat >= 5 ? 0 : -1}
              className="group inline-flex items-center gap-3 rounded-[2px] border border-[#D04A57]/60 bg-[#B9233D] px-8 py-3.5 font-mono text-xs font-bold tracking-[0.2em] text-[#F0ECEB] uppercase shadow-[0_0_40px_rgba(185,35,61,0.35)] transition hover:bg-[#F0ECEB] hover:text-[#08080B]"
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
        onClick={onDone}
        className="absolute top-[calc(5vh+14px)] right-4 z-40 rounded-[2px] border border-[rgba(173,179,189,0.25)] bg-[#151116]/85 px-4 py-2 font-mono text-[10.5px] font-semibold tracking-[0.2em] text-[#ADB3BD] transition hover:border-[#B9233D] hover:text-[#F0ECEB]"
      >
        SKIP INTRO
      </button>
    </motion.div>
  );
}

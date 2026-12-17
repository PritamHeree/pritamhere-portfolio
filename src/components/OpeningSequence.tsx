"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { profile } from "@/data/profile";
import { useReducedMotionPref } from "@/hooks/useMedia";
import { useScrollLock } from "@/hooks/smoothScroll";
import { MagneticButton } from "@/components/MagneticButton";

const EASE = [0.22, 1, 0.36, 1] as const;

const TIMELINE = [
  { at: 180, beat: 1 }, // Studio card ("CALM IN CHAOS")
  { at: 780, beat: 2 }, // Name ("DEBABRATA PRITAM")
  { at: 1220, beat: 3 }, // "THE SERIES"
  { at: 1620, beat: 4 }, // Portrait rim-light reveal
  { at: 2020, beat: 5 }, // Role tagline
  { at: 2350, beat: 6 }, // Enter button
];

/**
 * Theatrical premiere opening sequence ("DEBABRATA PRITAM · THE SERIES").
 * Fast, skippable via Esc / Enter / SKIP INTRO, and reduced-motion friendly.
 */
export function OpeningSequence({ onDone }: { onDone: () => void }) {
  useScrollLock(true);
  const reduced = useReducedMotionPref();
  const [beat, setBeat] = useState(reduced ? 6 : 0);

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
      className="fixed inset-0 z-[120] overflow-hidden bg-[#0D1115]"
      exit={{ opacity: 0, scale: 1.03, filter: "blur(10px)" }}
      transition={{ duration: 0.65, ease: EASE }}
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio opening sequence"
    >
      {/* Top & bottom cinema letterbox bars */}
      <motion.div
        className="absolute inset-x-0 top-0 z-30 h-[6vh] bg-[#07090C]"
        initial={{ y: 0 }}
        animate={{ y: beat >= 6 ? "-100%" : 0 }}
        transition={{ duration: 0.9, ease: EASE }}
      />
      <motion.div
        className="absolute inset-x-0 bottom-0 z-30 h-[6vh] bg-[#07090C]"
        initial={{ y: 0 }}
        animate={{ y: beat >= 6 ? "100%" : 0 }}
        transition={{ duration: 0.9, ease: EASE }}
      />

      {/* Warm sunlight radial glow */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 55%, rgba(213, 182, 142, 0.2), rgba(130, 154, 168, 0.08) 45%, transparent 72%)",
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: beat >= 2 ? 1 : 0 }}
        transition={{ duration: 0.9 }}
      />

      {/* Beat 1: Studio Original Card */}
      <AnimatePresence>
        {beat === 1 ? (
          <motion.div
            key="studio"
            className="absolute inset-0 flex items-center justify-center px-4 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <motion.p
              className="font-mono text-xs font-medium text-[#9FB3BF] uppercase sm:text-sm"
              initial={{ letterSpacing: "0.2em", opacity: 0 }}
              animate={{ letterSpacing: "0.45em", opacity: 1 }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              CALM IN CHAOS · A DEBABRATA PRITAM ORIGINAL
            </motion.p>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Portrait Reveal */}
      <motion.div
        className="absolute inset-x-0 bottom-0 z-0 mx-auto flex h-[62vh] max-w-[780px] items-end justify-center"
        initial={{ opacity: 0, scale: 1.08 }}
        animate={beat >= 4 ? { opacity: 0.92, scale: 1 } : {}}
        transition={{ duration: 1.0, ease: EASE }}
      >
        <Image
          src={profile.photo.src}
          alt={profile.photo.alt}
          width={profile.photo.width}
          height={profile.photo.height}
          priority
          className="h-full w-auto max-w-none object-contain object-bottom [mask-image:radial-gradient(closest-side,black_58%,transparent_98%)]"
        />
      </motion.div>
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] bg-[radial-gradient(70%_60%_at_50%_40%,transparent_28%,rgba(13,17,21,0.92)_100%)]"
      />

      {/* Primary Lockup — NO trailing period after DEBABRATA PRITAM */}
      <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-4 text-center">
        <motion.h2
          className="font-cinema leading-[0.86] text-[#E9E8E0] drop-shadow-[0_8px_40px_rgba(0,0,0,0.85)]"
          style={{ fontSize: "clamp(3.6rem, 12vw, 9.5rem)" }}
          initial={{ opacity: 0, scale: 1.18, letterSpacing: "0.28em" }}
          animate={
            beat >= 2
              ? {
                  opacity: 1,
                  scale: 1,
                  letterSpacing: "0.04em",
                  y: beat >= 4 ? "-26vh" : 0,
                }
              : {}
          }
          transition={{ duration: 0.85, ease: EASE }}
        >
          DEBABRATA PRITAM
        </motion.h2>
        <motion.p
          className="mt-1 font-mono text-xs font-bold tracking-[0.55em] text-[#D5B68E] uppercase sm:text-sm"
          initial={{ opacity: 0 }}
          animate={
            beat >= 3
              ? { opacity: 1, y: beat >= 4 ? "-26vh" : 0 }
              : {}
          }
          transition={{ duration: 0.65, ease: EASE }}
        >
          THE SERIES
        </motion.p>
      </div>

      {/* Role + Enter Button */}
      <div className="absolute inset-x-0 bottom-[9vh] z-20 flex flex-col items-center gap-5 px-4 text-center">
        <motion.p
          className="font-mono text-[10px] font-semibold tracking-[0.24em] text-[#E9E8E0]/90 uppercase sm:text-xs sm:tracking-[0.34em]"
          initial={{ opacity: 0, y: 12 }}
          animate={beat >= 5 ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, ease: EASE }}
        >
          {profile.displayTitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={beat >= 6 ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.45, ease: EASE }}
        >
          <MagneticButton>
            <button
              type="button"
              data-cursor="play"
              onClick={onDone}
              tabIndex={beat >= 6 ? 0 : -1}
              className="group flex items-center gap-3 rounded-full bg-[#D5B68E] px-8 py-3.5 font-mono text-xs font-bold tracking-[0.16em] text-[#151B20] uppercase shadow-[0_0_50px_rgba(213,182,142,0.38)] transition hover:bg-[#E9E8E0]"
            >
              <span className="text-sm transition-transform group-hover:scale-125">
                ▶
              </span>
              <span>Enter Series</span>
            </button>
          </MagneticButton>
        </motion.div>
      </div>

      <button
        type="button"
        onClick={onDone}
        className="absolute top-[calc(6vh+14px)] right-4 z-40 rounded-full border border-white/20 bg-[#151B20]/75 px-4 py-2 font-mono text-[11px] font-semibold tracking-[0.2em] text-[#C5CBC9] transition hover:border-[#D5B68E] hover:text-[#E9E8E0]"
      >
        SKIP INTRO
      </button>
    </motion.div>
  );
}

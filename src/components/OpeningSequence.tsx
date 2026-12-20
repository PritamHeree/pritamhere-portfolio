"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useReducedMotionPref } from "@/hooks/useMedia";
import { useScrollLock } from "@/hooks/smoothScroll";
import { OpeningEyes } from "@/components/OpeningEyes";
import { OpeningLiveWallpaper } from "@/components/OpeningLiveWallpaper";
import { EyeTransitionOverlay } from "@/components/EyeTransitionOverlay";
import { MagneticButton } from "@/components/MagneticButton";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Total single-eye portal duration — inside the requested 1.2–2.0s band. */
const EXIT_MS = 1500;
/** Brief initial eye flash — inside the requested 0.1–0.25s band. */
const FLASH_MS = 200;

/**
 * Theatrical opening sequence:
 * 1. ~0.2s crimson eye flash.
 * 2. Full-viewport moonlit Itachi-inspired live wallpaper (original artwork + motion).
 * 3. Original Sharingan-inspired blinking eyes with source-measured rhythm.
 * 4. Identity hierarchy: name -> title -> academic details (once) -> location -> tagline.
 * 5. ENTER PORTFOLIO / SKIP INTRO.
 * 6. 1.5s single-eye iris-expansion portal into the four-persona page.
 *
 * The sequence is session-gated by SeriesHomeClient (sessionStorage) so it does
 * not re-play on internal navigation; a Replay action is available in the footer.
 */
export function OpeningSequence({ onDone }: { onDone: () => void }) {
  useScrollLock(true);
  const reduced = useReducedMotionPref();
  const [stage, setStage] = useState(reduced ? 6 : 1);
  const [introFlash, setIntroFlash] = useState(!reduced);
  const [exiting, setExiting] = useState(false);
  const exitTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (exitTimerRef.current !== null) {
        window.clearTimeout(exitTimerRef.current);
      }
    };
  }, []);

  const triggerExit = useCallback(() => {
    if (reduced) {
      onDone();
      return;
    }
    if (exiting) return;
    setExiting(true);
    exitTimerRef.current = window.setTimeout(() => {
      exitTimerRef.current = null;
      onDone();
    }, EXIT_MS);
  }, [onDone, reduced, exiting]);

  useEffect(() => {
    if (reduced) return;
    const timers: number[] = [
      window.setTimeout(() => {
        setStage(1);
        setIntroFlash(true);
      }, 0),
      window.setTimeout(() => setIntroFlash(false), FLASH_MS),
      window.setTimeout(() => setStage(2), 240),
      window.setTimeout(() => setStage(3), 620),
      window.setTimeout(() => setStage(4), 1260),
      window.setTimeout(() => setStage(5), 1700),
      window.setTimeout(() => setStage(6), 2100),
    ];
    return () => timers.forEach((id) => window.clearTimeout(id));
  }, [reduced]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") triggerExit();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [triggerExit]);

  return (
    <motion.div
      className="fixed inset-0 z-[120] flex flex-col items-center justify-center overflow-hidden bg-[#070709] px-5 py-8 text-center"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: EASE }}
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio opening sequence — Debabrata Pritam"
      aria-busy={exiting}
    >
      {/* Brief ~0.2s single-eye pre-landing flash */}
      {introFlash && !reduced ? (
        <EyeTransitionOverlay variant="flash" duration={FLASH_MS / 1000} />
      ) : null}

      {/* 1.5s single-eye iris expansion into the persona screen */}
      {exiting && !reduced ? <EyeTransitionOverlay variant="portal" duration={1.5} /> : null}

      {/* Full-screen live wallpaper: original artwork + atmospheric motion layers */}
      <OpeningLiveWallpaper reduced={reduced} paused={exiting} />

      {/* Cinema letterbox bars slide away as the action row arrives */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-30 h-[4.5vh] bg-[#040406]"
        initial={{ y: 0 }}
        animate={{ y: stage >= 6 ? "-100%" : 0 }}
        transition={{ duration: 0.75, ease: EASE }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[4.5vh] bg-[#040406]"
        initial={{ y: 0 }}
        animate={{ y: stage >= 6 ? "100%" : 0 }}
        transition={{ duration: 0.75, ease: EASE }}
      />

      {/* Center stage — one clean identity hierarchy */}
      <div className="relative z-10 flex w-full max-w-3xl flex-col items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={stage >= 2 ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, ease: EASE }}
          className="mb-5 sm:mb-7"
        >
          <OpeningEyes reducedMotion={reduced} />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 16, letterSpacing: "0.18em" }}
          animate={stage >= 4 ? { opacity: 1, y: 0, letterSpacing: "0.055em" } : {}}
          transition={{ duration: 0.65, ease: EASE }}
          className="font-cinema text-[clamp(2.35rem,8.5vw,5.2rem)] leading-[0.9] text-[#F0ECEB] drop-shadow-[0_6px_32px_rgba(128,14,32,0.45)]"
        >
          DEBABRATA PRITAM
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={stage >= 4 ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.1, ease: EASE }}
          className="mt-4 max-w-xl font-mono text-[10.5px] font-semibold tracking-[0.16em] text-[#D8D2D3] uppercase sm:text-xs sm:tracking-[0.2em]"
        >
          Aspiring AI &amp; ML Engineer · Full-Stack Developer
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={stage >= 5 ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, ease: EASE }}
          className="mt-4 space-y-0.5 font-mono text-[10.5px] leading-relaxed text-[#A99FA3] sm:text-[11.5px]"
        >
          <p>Department of Computer Science and Engineering</p>
          <p className="text-[#C3BABB]">American International University-Bangladesh (AIUB)</p>
          <p className="pt-1 text-[#8F858B]">CSE, AIUB</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={stage >= 5 ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.12, ease: EASE }}
          className="mt-5 flex items-center justify-center gap-3"
        >
          <span className="h-px w-8 bg-[#800E20]" aria-hidden="true" />
          <span className="font-mono text-xs font-bold tracking-[0.34em] text-[#D32943] uppercase sm:text-sm">
            CALM IN CHAOS
          </span>
          <span className="h-px w-8 bg-[#800E20]" aria-hidden="true" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={stage >= 5 ? { opacity: 1 } : {}}
          transition={{ duration: 0.55, delay: 0.2, ease: EASE }}
          className="mt-2 font-[family-name:var(--font-script)] text-lg text-[#B8AEB1] sm:text-xl"
        >
          A quiet mind. A steady smile. An unstoppable spirit.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={stage >= 6 ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45, ease: EASE }}
          className="mt-7"
        >
          <MagneticButton>
            <button
              type="button"
              data-cursor="play"
              onClick={triggerExit}
              tabIndex={stage >= 6 ? 0 : -1}
              className="group inline-flex items-center gap-3 rounded-[2px] border border-[#B5122B] bg-[#3D1019] px-8 py-3.5 font-mono text-xs font-bold tracking-[0.2em] text-[#F0ECEB] uppercase shadow-[0_0_38px_rgba(128,14,32,0.45)] transition hover:bg-[#B5122B] hover:text-[#F0ECEB]"
            >
              <span>Enter Portfolio</span>
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </button>
          </MagneticButton>
        </motion.div>
      </div>

      {/* Skip is always visible and reachable by keyboard from the first frame */}
      <button
        type="button"
        onClick={triggerExit}
        disabled={exiting}
        className="absolute top-[calc(4.5vh+14px)] right-4 z-40 rounded-[2px] border border-[rgba(216,210,211,0.28)] bg-[#111014]/88 px-4 py-2 font-mono text-[10.5px] font-semibold tracking-[0.2em] text-[#D8D2D3] transition hover:border-[#B5122B] hover:text-[#EAE5E6] disabled:opacity-50"
      >
        SKIP INTRO
      </button>
    </motion.div>
  );
}

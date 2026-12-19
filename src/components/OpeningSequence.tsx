"use client";

import { useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { profile } from "@/data/profile";
import { useReducedMotionPref } from "@/hooks/useMedia";
import { useScrollLock } from "@/hooks/smoothScroll";
import { OpeningEyes } from "@/components/OpeningEyes";
import { EyeTransitionOverlay } from "@/components/EyeTransitionOverlay";
import { EyeEmblemFallback } from "@/components/EyeEmblem3D";
import { MagneticButton } from "@/components/MagneticButton";

const EyeEmblem3D = dynamic(
  () => import("@/components/EyeEmblem3D").then((m) => m.EyeEmblem3D),
  { ssr: false, loading: () => <EyeEmblemFallback className="h-64 w-64 sm:h-80 sm:w-80" /> }
);

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Theatrical Landing / Opening Sequence:
 * - Pre-landing ~0.28s single rotating crimson-eye entrance reveal
 * - Low-brightness moody crimson eclipse moon backdrop with slow drifting burgundy clouds & 3D mouse parallax
 * - Continuously blinking crimson eye pair emerging from obsidian darkness
 * - Clean identity hierarchy (name, CSE/AIUB once, AI & ML role, CALM IN CHAOS)
 * - ENTER PORTFOLIO -> ~0.30s single rotating crimson-eye transition into "Who's exploring?"
 */
export function OpeningSequence({ onDone }: { onDone: () => void }) {
  useScrollLock(true);
  const reduced = useReducedMotionPref();
  const [stage, setStage] = useState(reduced ? 6 : 1);
  const [introFlash, setIntroFlash] = useState(!reduced);
  const [exiting, setExiting] = useState(false);

  // Subtle 3D mouse parallax for moonlit wallpaper depth
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const px = useSpring(rawX, { stiffness: 45, damping: 18 });
  const py = useSpring(rawY, { stiffness: 45, damping: 18 });

  useEffect(() => {
    if (reduced) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * -18;
      const ny = (e.clientY / window.innerHeight - 0.5) * -12;
      rawX.set(nx);
      rawY.set(ny);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduced, rawX, rawY]);

  const triggerExit = useCallback(() => {
    if (reduced) {
      onDone();
      return;
    }
    if (exiting) return;
    setExiting(true);
    // Crisp ~0.3s single-eye crimson transition into Page 2 ("Who's exploring?")
    window.setTimeout(() => {
      onDone();
    }, 310);
  }, [onDone, reduced, exiting]);

  useEffect(() => {
    if (reduced) return;
    const timers = [
      window.setTimeout(() => setIntroFlash(false), 300), // Brief ~0.28s single-eye pre-landing flash
      window.setTimeout(() => setStage(2), 280),          // Closed eyes emerge over moonlit sky
      window.setTimeout(() => setStage(3), 580),          // Eyes open smoothly & begin blinking loop
      window.setTimeout(() => setStage(4), 1480),         // Name & academic details reveal
      window.setTimeout(() => setStage(5), 1860),         // Role & CALM IN CHAOS
      window.setTimeout(() => setStage(6), 2180),         // ENTER PORTFOLIO button active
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
      animate={{ opacity: exiting ? 0.15 : 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: EASE }}
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio opening sequence"
    >
      {/* Brief ~0.28s single rotating crimson eye flash before landing reveals */}
      {introFlash && !reduced ? <EyeTransitionOverlay duration={0.28} /> : null}

      {/* Brief ~0.30s single rotating crimson eye transition moving from Page 1 -> Page 2 */}
      {exiting && !reduced ? <EyeTransitionOverlay duration={0.3} /> : null}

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

      {/* Live low-brightness crimson moonlit backdrop with subtle 3D parallax & slow breathing */}
      <motion.div
        aria-hidden="true"
        style={reduced ? undefined : { x: px, y: py }}
        className="pointer-events-none absolute -inset-6"
      >
        <motion.div
          className="relative h-full w-full"
          animate={reduced ? undefined : { scale: [1.02, 1.065, 1.02] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        >
          <Image
            src="/images/art/opening-moon-backdrop.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-[0.6] brightness-[0.82] contrast-[1.08]"
          />
        </motion.div>
      </motion.div>

      {/* Slowly drifting dark burgundy cloud veil (live wallpaper depth) */}
      {!reduced ? (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 -left-1/4 w-[150%] opacity-[0.38]"
          animate={{ x: ["-6%", "6%", "-6%"] }}
          transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
          style={{
            background:
              "radial-gradient(42% 28% at 32% 62%, rgba(61,16,25,0.65) 0%, transparent 72%), radial-gradient(38% 24% at 68% 58%, rgba(128,14,32,0.32) 0%, transparent 72%)",
          }}
        />
      ) : null}

      {/* Obsidian & Deep Burgundy atmospheric radial vignette keeping foreground razor-readable */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(58% 52% at 50% 42%, rgba(128,14,32,0.12), rgba(33,17,22,0.22) 48%, rgba(7,7,9,0.78) 82%, rgba(7,7,9,0.96) 100%)",
        }}
        initial={{ opacity: 0.45 }}
        animate={{ opacity: stage >= 2 ? 1 : 0.6 }}
        transition={{ duration: 0.9 }}
      />

      {/* Fine film grain */}
      <div
        aria-hidden="true"
        className="bg-fine-grain pointer-events-none absolute inset-0 opacity-65"
      />

      {/* Subtle floating dark feather silhouettes */}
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

        {/* Continuously blinking vivid crimson eyes */}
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

        {/* Name + Academic Info (once) */}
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

        {/* ENTER PORTFOLIO */}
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

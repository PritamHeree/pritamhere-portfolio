"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useMotionValue } from "framer-motion";
import { profile } from "@/data/profile";
import { introSlides } from "@/data/series";
import { useScrollLock } from "@/hooks/smoothScroll";
import { useReducedMotionPref } from "@/hooks/useMedia";

const SLIDE_MS = 3800;
const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Full-screen "▶ Play Highlight Reel" modal built strictly from verified facts
 * with Stories-style progress bars, Space pause, arrow navigation, and Esc close.
 */
export function PlayIntro({ onClose }: { onClose: () => void }) {
  useScrollLock(true);
  const reduced = useReducedMotionPref();
  const [phase, setPhase] = useState<"zoom" | "reel" | "end">(
    reduced ? "reel" : "zoom"
  );
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const progress = useMotionValue(0);

  useEffect(() => {
    if (phase !== "zoom") return;
    const t = window.setTimeout(() => setPhase("reel"), 1350);
    return () => clearTimeout(t);
  }, [phase]);

  const next = useCallback(() => {
    setIndex((i) => {
      if (i >= introSlides.length - 1) {
        setPhase("end");
        return i;
      }
      return i + 1;
    });
    progress.set(0);
  }, [progress]);

  const prev = useCallback(() => {
    setIndex((i) => Math.max(0, i - 1));
    progress.set(0);
  }, [progress]);

  useEffect(() => {
    if (phase !== "reel" || paused) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const v = progress.get() + (now - last) / SLIDE_MS;
      last = now;
      if (v >= 1) {
        next();
        return;
      }
      progress.set(v);
      raf = window.requestAnimationFrame(tick);
    };
    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [phase, paused, index, next, progress]);

  useEffect(() => {
    if (phase !== "end") return;
    const t = window.setTimeout(onClose, 1800);
    return () => clearTimeout(t);
  }, [phase, onClose]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
      if (e.key === " ") {
        e.preventDefault();
        setPaused((p) => !p);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, next, prev]);

  const slide = introSlides[index] ?? introSlides[0];

  return (
    <motion.div
      className="fixed inset-0 z-[130] overflow-hidden bg-[#08080B]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45 }}
      role="dialog"
      aria-modal="true"
      aria-label="Highlight reel"
    >
      {/* Zoom into verified portrait */}
      <motion.div
        className="pointer-events-none absolute inset-0 flex items-end justify-center"
        initial={{ scale: 1, opacity: 1 }}
        animate={
          phase === "zoom"
            ? { scale: [1, 1.06, 2.2], opacity: [0.9, 1, 0] }
            : { opacity: 0.14, scale: 1.15 }
        }
        transition={{
          duration: phase === "zoom" ? 1.35 : 0.9,
          ease: [0.7, 0, 0.2, 1],
        }}
        style={{ transformOrigin: "50% 35%" }}
      >
        <Image
          src={profile.photo.src}
          alt=""
          width={profile.photo.width}
          height={profile.photo.height}
          className="h-[82vh] w-auto max-w-none object-contain [mask-image:linear-gradient(to_bottom,black_58%,transparent)]"
        />
      </motion.div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_45%,rgba(185,35,61,0.16),transparent_72%)]"
      />

      {/* Slide Progress Indicators */}
      {phase !== "zoom" ? (
        <div className="absolute inset-x-0 top-0 z-20 flex gap-1.5 px-4 pt-4 sm:px-10 sm:pt-6">
          {introSlides.map((s, i) => (
            <div
              key={s.kicker}
              className="h-[3px] flex-1 overflow-hidden rounded bg-white/15"
            >
              <motion.div
                className="h-full origin-left bg-[#B9233D]"
                style={{
                  scaleX:
                    i === index && phase === "reel"
                      ? progress
                      : i < index || phase === "end"
                        ? 1
                        : 0,
                }}
              />
            </div>
          ))}
        </div>
      ) : null}

      {/* Main Slide Content */}
      <div className="relative z-10 flex h-full items-center justify-center px-6 text-center">
        <AnimatePresence mode="wait">
          {phase === "reel" ? (
            <motion.div
              key={index}
              className="max-w-4xl"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.45, ease: EASE }}
            >
              <p className="mb-3 font-mono text-[11px] font-bold tracking-[0.4em] text-[#B9233D] uppercase sm:text-xs">
                Episode {String(index + 1).padStart(2, "0")} · {slide.kicker}
              </p>
              <h2
                className="font-cinema leading-[0.88] text-[#F0ECEB]"
                style={{ fontSize: "clamp(2.8rem, 9vw, 7.5rem)" }}
              >
                {slide.title}
              </h2>
              <div className="mt-5 space-y-2">
                {slide.lines.map((line) => (
                  <p
                    key={line}
                    className="text-base text-[#F0ECEB]/85 sm:text-xl"
                  >
                    {line}
                  </p>
                ))}
              </div>
              {slide.chips ? (
                <div className="mt-6 flex flex-wrap justify-center gap-2">
                  {slide.chips.map((c) => (
                    <span
                      key={c}
                      className="border border-[rgba(173,179,189,0.22)] bg-[#151116]/80 px-3 py-1 font-mono text-xs text-[#ADB3BD]"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              ) : null}
            </motion.div>
          ) : null}

          {phase === "end" ? (
            <motion.div
              key="end"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, ease: EASE }}
            >
              <p className="font-cinema text-5xl text-[#F0ECEB] sm:text-7xl">
                CALM IN CHAOS
              </p>
              <p className="mt-2 font-mono text-xs font-semibold tracking-[0.35em] text-[#B9233D] uppercase">
                DEBABRATA PRITAM
              </p>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      {/* Left/Right Tap Navigation */}
      {phase === "reel" ? (
        <>
          <button
            type="button"
            aria-label="Previous highlight"
            className="absolute inset-y-0 left-0 z-[5] w-1/4"
            onClick={prev}
          />
          <button
            type="button"
            aria-label="Next highlight"
            data-cursor="play"
            className="absolute inset-y-0 right-0 z-[5] w-1/4"
            onClick={next}
          />
        </>
      ) : null}

      {/* Controls Bar */}
      <div className="absolute inset-x-0 bottom-0 z-20 flex items-center justify-between px-4 pb-6 sm:px-10 sm:pb-8">
        <div className="flex items-center gap-3">
          {phase === "reel" ? (
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Resume reel" : "Pause reel"}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 font-mono text-xs text-[#F0ECEB] transition hover:border-[#B9233D] hover:text-[#B9233D]"
            >
              {paused ? "▶" : "❚❚"}
            </button>
          ) : null}
          <span className="hidden font-mono text-[11px] tracking-[0.18em] text-[#999096] sm:block">
            SPACE · ← → · ESC
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          data-cursor="close"
          className="rounded-full bg-[#F0ECEB] px-5 py-2.5 font-mono text-xs font-bold tracking-[0.14em] text-[#08080B] uppercase transition hover:bg-[#B9233D] hover:text-[#F0ECEB]"
        >
          Back to Portfolio
        </button>
      </div>
    </motion.div>
  );
}

"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, Download, FileText, Sparkles, X } from "lucide-react";
import { profile } from "@/data/profile";
import { ProfileImage } from "@/components/ProfileImage";
import { MagneticButton } from "@/components/MagneticButton";
import { QuietOrbitFallback } from "@/components/QuietOrbit";
import { SlotText } from "@/components/SlotText";
import { IntroCurtain } from "@/components/IntroCurtain";

const QuietOrbit = dynamic(
  () => import("@/components/QuietOrbit").then((mod) => mod.QuietOrbitCanvas),
  {
    ssr: false,
    loading: () => <QuietOrbitFallback />,
  }
);

export function Hero() {
  const [noteOpen, setNoteOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const pulseOrbit = () => {
    window.dispatchEvent(new CustomEvent("quiet-orbit-pulse"));
  };

  useEffect(() => {
    if (!noteOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setNoteOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [noteOpen]);

  return (
    <>
      <IntroCurtain />
      <section
        aria-labelledby="hero-heading"
        className="relative pt-10 pb-12 sm:pt-16 sm:pb-16"
      >
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
        {/* LEFT COLUMN: Exact Editorial Typography & Narrative Hierarchy */}
        <div className="lg:col-span-7">
          {/* 1. Small Introductory Label (Discipline + Location) */}
          <motion.div
            initial={{ opacity: 0.9, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-start gap-3 font-mono text-[11px] leading-snug tracking-[0.18em] text-[#9FB3BF] uppercase sm:text-xs"
          >
            <span className="mt-2 h-px w-7 shrink-0 bg-[#D5B68E]" aria-hidden="true" />
            <div>
              <span className="block">{profile.heroIntroLines[0]}</span>
              <span className="mt-0.5 block text-[#C5CBC9]">
                {profile.heroIntroLines[1]}
              </span>
            </div>
          </motion.div>

          {/* 2. Primary Heading — DEBABRATA PRITAM (No trailing punctuation) */}
          <motion.h1
            id="hero-heading"
            initial={{ opacity: 0.95, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 font-[family-name:var(--font-display)] text-5xl leading-[0.95] font-bold tracking-[-0.03em] text-[#E9E8E0] sm:text-6xl lg:text-7xl"
          >
            <span className="block">DEBABRATA</span>
            <span className="mt-1 block text-[#C5CBC9]">PRITAM</span>
          </motion.h1>

          {/* 3. Professional Designation */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 font-mono text-xs font-medium tracking-[0.14em] text-[#9FB3BF] uppercase sm:text-sm"
          >
            {profile.title}
          </motion.p>

          {/* 4. Main Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 font-[family-name:var(--font-display)] text-xl font-semibold tracking-tight text-[#D5B68E] sm:text-2xl"
          >
            {profile.brandStatement}
          </motion.p>

          {/* 5. Supporting Description & Focus Line */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 max-w-xl space-y-2.5"
          >
            <p className="text-base leading-relaxed text-[#E9E8E0]">
              {profile.heroDescription}
            </p>
            <p className="text-sm leading-relaxed text-[#C5CBC9]">
              {profile.heroFocusLine}
            </p>
          </motion.div>

          {/* 6. Primary CTAs with Slot-Roll Labels */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticButton>
              <Link
                href="/projects"
                className="group/slot inline-flex items-center gap-3 rounded-[2px] bg-[#D5B68E] px-6 py-3.5 font-mono text-xs font-semibold tracking-[0.14em] text-[#151B20] uppercase transition-colors hover:bg-[#E9E8E0]"
              >
                <SlotText>Explore My Work</SlotText>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover/slot:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </MagneticButton>

            <MagneticButton>
              <a
                href={profile.resume.href}
                download={profile.resume.filename}
                className="group/slot inline-flex items-center gap-2.5 rounded-[2px] border border-[rgba(197,203,201,0.3)] bg-[#202B31]/80 px-6 py-3.5 font-mono text-xs font-medium tracking-[0.14em] text-[#E9E8E0] uppercase transition-colors hover:border-[#D5B68E] hover:text-[#D5B68E]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <SlotText>Download Resume</SlotText>
              </a>
            </MagneticButton>
          </motion.div>

          {/* 7. Subtle Hairline Metadata & Social Row */}
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[rgba(197,203,201,0.14)] pt-6 font-mono text-xs">
            {profile.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.type === "email" ? undefined : "_blank"}
                rel={social.type === "email" ? undefined : "noopener noreferrer"}
                className="text-[#C5CBC9] transition-colors hover:text-[#D5B68E]"
              >
                <SlotText>{social.label} ↗</SlotText>
              </a>
            ))}
            <span className="hidden h-3 w-px bg-[rgba(197,203,201,0.18)] sm:inline-block" />
            <span className="text-[#9FB3BF]">
              AIUB · {profile.degree}
            </span>
          </div>
        </div>

        {/* RIGHT COLUMN: Framed Portrait + Desktop Quiet Orbit + Spatial Controls */}
        <div className="relative lg:col-span-5">
          <div className="relative mx-auto max-w-[440px] py-4">
            <QuietOrbit />
            <ProfileImage variant="hero" priority />

            {/* Tactile Desktop Artifacts (Hidden on small mobile to preserve clarity) */}
            <div className="mt-3 hidden flex-wrap items-center justify-between gap-2.5 md:flex">
              <button
                type="button"
                onClick={() => setNoteOpen(true)}
                aria-label="Open personal engineering reflection note"
                className="group inline-flex items-center gap-2 border border-[rgba(213,182,142,0.45)] bg-[#11171B]/95 px-3 py-2 font-mono text-[11px] whitespace-nowrap text-[#E9E8E0] shadow-lg backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-[#D5B68E] hover:text-[#D5B68E]"
              >
                <FileText className="h-3.5 w-3.5 shrink-0 text-[#D5B68E]" aria-hidden="true" />
                <span>NOTE // 01</span>
                <span className="text-[#9FB3BF] group-hover:text-[#D5B68E]">
                  Read ethos
                </span>
              </button>

              <button
                type="button"
                onClick={pulseOrbit}
                aria-label="Send rotational pulse to The Quiet Orbit 3D rings"
                className="group inline-flex items-center gap-2 border border-[rgba(130,154,168,0.35)] bg-[#11171B]/90 px-3 py-2 font-mono text-[11px] whitespace-nowrap text-[#9FB3BF] transition-all hover:-translate-y-0.5 hover:border-[#D5B68E] hover:text-[#D5B68E]"
              >
                <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#829AA8] group-hover:text-[#D5B68E]" aria-hidden="true" />
                <span>ORBIT // 3D PULSE</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Scroll Cue */}
      <div className="mt-10 hidden justify-center md:flex">
        <a
          href="#identity"
          className="group/slot inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#9FB3BF] uppercase transition-colors hover:text-[#D5B68E]"
        >
          <SlotText>Keep Exploring</SlotText>
          <ArrowDown
            className={`h-3.5 w-3.5 text-[#D5B68E] ${
              prefersReducedMotion ? "" : "animate-bounce"
            }`}
            aria-hidden="true"
          />
        </a>
      </div>

      {/* Folded Reflection Note Modal */}
      <AnimatePresence>
        {noteOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setNoteOpen(false)}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label="Personal reflection note"
          >
            <motion.div
              initial={{ opacity: 0, y: 16, rotate: -1 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md border border-[#151B20]/20 bg-[#E9E8E0] p-7 text-[#151B20] shadow-2xl sm:p-9"
            >
              <div className="flex items-center justify-between border-b border-[#151B20]/15 pb-3 font-mono text-[11px] tracking-widest text-[#3F4E59] uppercase">
                <span>DESK NOTE // CALM IN CHAOS</span>
                <button
                  type="button"
                  onClick={() => setNoteOpen(false)}
                  aria-label="Close reflection note"
                  className="p-1 text-[#151B20] hover:text-[#788F7B]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-5 space-y-4 font-[family-name:var(--font-script)] text-2xl leading-snug text-[#151B20]">
                <p>
                  &ldquo;Calm in chaos. A quiet mind. A steady smile. An
                  unstoppable spirit.&rdquo;
                </p>
                <p className="text-xl text-[#2C3942]">
                  No shortcuts—just reading carefully, understanding systems
                  deeply, and building software and AI models people can trust.
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#151B20]/15 pt-4 font-mono text-xs text-[#3F4E59]">
                <span>— Debabrata Pritam</span>
                <span>Dhaka, Bangladesh</span>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
    </>
  );
}

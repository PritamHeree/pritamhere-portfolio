"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowDown,
  Download,
  FileText,
  Play,
  SlidersHorizontal,
  Sparkles,
  X,
} from "lucide-react";
import { getActiveSocials, profile } from "@/data/profile";
import { projects } from "@/data/projects";
import type { ProfileId } from "@/data/series";
import { ProfileImage } from "@/components/ProfileImage";
import { ProfileAvatar } from "@/components/ProfileSelector";
import { MagneticButton } from "@/components/MagneticButton";
import { QuietOrbitFallback } from "@/components/QuietOrbit";
import { SlotText } from "@/components/SlotText";
import { SeriesMark } from "@/components/Poster";
import { useFinePointer } from "@/hooks/useMedia";

const QuietOrbit = dynamic(
  () => import("@/components/QuietOrbit").then((mod) => mod.QuietOrbitCanvas),
  {
    ssr: false,
    loading: () => <QuietOrbitFallback />,
  }
);

interface HeroProps {
  onPlayIntro?: () => void;
  onOpenResume?: () => void;
  onSwitchProfile?: () => void;
  viewerName?: string;
  viewerProfileId?: ProfileId;
}

const FLOATING_CHIPS = [
  {
    text: "AIUB · B.Sc. CSE",
    sub: "Dhaka, Bangladesh",
    pos: "-top-2 right-2",
    depth: 14,
  },
  {
    text: "NLP · XAI · LLMs",
    sub: "Research Focus",
    pos: "top-1/3 -left-6",
    depth: -12,
  },
  {
    text: "Next.js · Python · PyTorch",
    sub: `${projects.length} Public Builds`,
    pos: "bottom-32 -right-5",
    depth: 10,
  },
];

export function Hero({
  onPlayIntro,
  onOpenResume,
  onSwitchProfile,
  viewerName,
  viewerProfileId = "debabrata",
}: HeroProps) {
  const [noteOpen, setNoteOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const finePointer = useFinePointer();

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useSpring(mx, { stiffness: 70, damping: 20 });
  const py = useSpring(my, { stiffness: 70, damping: 20 });
  const chipBaseX = useTransform(px, [-1, 1], [1, -1]);
  const chipBaseY = useTransform(py, [-1, 1], [1, -1]);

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
    <section
      aria-labelledby="hero-heading"
      onPointerMove={(e) => {
        if (!finePointer || prefersReducedMotion) return;
        mx.set((e.clientX / window.innerWidth) * 2 - 1);
        my.set((e.clientY / window.innerHeight) * 2 - 1);
      }}
      className="relative mx-auto max-w-6xl overflow-x-clip px-5 pt-10 pb-12 sm:px-8 sm:pt-14 sm:pb-16 lg:px-10"
    >
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
        {/* LEFT COLUMN: Editorial Billboard Hierarchy */}
        <div className="lg:col-span-7">
          <div className="mb-3 flex flex-wrap items-center gap-4">
            <SeriesMark />
            {viewerName && onSwitchProfile ? (
              <button
                type="button"
                onClick={onSwitchProfile}
                className="group inline-flex items-center gap-2 border border-[rgba(216,210,211,0.22)] bg-[#211116]/80 py-1 pr-2.5 pl-1.5 font-mono text-[10.5px] text-[#D8D2D3] transition hover:border-[#800E20] hover:text-[#EAE5E6]"
              >
                <ProfileAvatar id={viewerProfileId} size="sm" />
                <SlidersHorizontal className="h-3 w-3 opacity-80" aria-hidden="true" />
                <span>Lens: {viewerName}</span>
              </button>
            ) : null}
          </div>

          {/* 1. Discipline & Location Label */}
          <motion.div
            initial={{ opacity: 0.92, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-start gap-3 font-mono text-[11px] leading-snug tracking-[0.18em] text-[#ABA3A9] uppercase sm:text-xs"
          >
            <span className="mt-2 h-px w-7 shrink-0 bg-[#B5122B]" aria-hidden="true" />
            <div>
              <span className="block">{profile.heroIntroLines[0]}</span>
              <span className="mt-0.5 block text-[#D8D2D3]">
                {profile.heroIntroLines[1]}
              </span>
            </div>
          </motion.div>

          {/* 2. Primary Heading — DEBABRATA PRITAM (No trailing full stop) */}
          <motion.h1
            id="hero-heading"
            initial={{ opacity: 0.95, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 font-[family-name:var(--font-display)] text-5xl leading-[0.94] font-bold tracking-[-0.03em] text-[#EAE5E6] sm:text-6xl lg:text-7xl"
          >
            <span className="shimmer-cinema block">DEBABRATA</span>
            <span className="mt-1 block text-[#D8D2D3]">PRITAM</span>
          </motion.h1>

          {/* 3. Professional Designation + Compact Academic Line */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 space-y-1.5"
          >
            <p className="font-mono text-xs font-medium tracking-[0.14em] text-[#D8D2D3] uppercase sm:text-sm">
              {profile.title}
            </p>
            <p className="font-mono text-[11px] text-[#ABA3A9]">
              Department of Computer Science and Engineering · {profile.university}
            </p>
          </motion.div>

          {/* 4. Main Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 font-[family-name:var(--font-display)] text-xl font-semibold tracking-tight text-[#D32943] sm:text-2xl"
          >
            {profile.brandStatement}
          </motion.p>

          {/* 5. Supporting Description */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 max-w-xl space-y-2.5"
          >
            <p className="text-base leading-relaxed text-[#EAE5E6]">
              {profile.heroDescription}
            </p>
            <p className="text-sm leading-relaxed text-[#D8D2D3]">
              {profile.heroFocusLine}
            </p>
          </motion.div>

          {/* 6. Streaming Billboard Actions */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            {onPlayIntro ? (
              <MagneticButton>
                <button
                  type="button"
                  onClick={onPlayIntro}
                  data-cursor="play"
                  className="group/slot inline-flex items-center gap-2.5 rounded-[2px] bg-[#EAE5E6] px-6 py-3.5 font-mono text-xs font-bold tracking-[0.14em] text-[#070709] uppercase transition-colors hover:bg-[#800E20] hover:text-[#EAE5E6]"
                >
                  <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  <SlotText>Play Intro</SlotText>
                </button>
              </MagneticButton>
            ) : null}

            <MagneticButton>
              <Link
                href="/projects"
                className="group/slot inline-flex items-center gap-2.5 rounded-[2px] border border-[rgba(128,14,32,0.85)] bg-[#800E20] px-6 py-3.5 font-mono text-xs font-semibold tracking-[0.14em] text-[#EAE5E6] uppercase transition-colors hover:bg-[#3D1019] hover:border-[#800E20]"
              >
                <SlotText>Explore My Work</SlotText>
              </Link>
            </MagneticButton>

            {onOpenResume ? (
              <MagneticButton>
                <button
                  type="button"
                  onClick={onOpenResume}
                  data-cursor="view"
                  className="group/slot inline-flex items-center gap-2.5 rounded-[2px] border border-[rgba(216,210,211,0.3)] bg-[#211116]/80 px-5 py-3.5 font-mono text-xs font-medium tracking-[0.14em] text-[#EAE5E6] uppercase transition-colors hover:border-[#800E20] hover:bg-[#3D1019]/75"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <SlotText>Download Resume</SlotText>
                </button>
              </MagneticButton>
            ) : (
              <MagneticButton>
                <a
                  href={profile.resume.href}
                  download={profile.resume.filename}
                  className="group/slot inline-flex items-center gap-2.5 rounded-[2px] border border-[rgba(216,210,211,0.3)] bg-[#211116]/80 px-5 py-3.5 font-mono text-xs font-medium tracking-[0.14em] text-[#EAE5E6] uppercase transition-colors hover:border-[#800E20] hover:bg-[#3D1019]/75"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <SlotText>Download Resume</SlotText>
                </a>
              </MagneticButton>
            )}
          </motion.div>

          {/* 7. Social & Affiliation Metadata Row */}
          <div className="mt-10 border-t border-[rgba(216,210,211,0.14)] pt-6 font-mono text-xs">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5">
              {getActiveSocials().map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.type === "email" ? undefined : "_blank"}
                  rel={social.type === "email" ? undefined : "noopener noreferrer"}
                  className="text-[#D8D2D3] transition-colors hover:text-[#EAE5E6] hover:underline hover:decoration-[#800E20] hover:underline-offset-4"
                >
                  <SlotText>{social.label} ↗</SlotText>
                </a>
              ))}
            </div>
            <p className="mt-2.5 text-[#ABA3A9]">
              AIUB · {profile.location}
            </p>
          </div>
        </div>

        {/* RIGHT COLUMN: Framed Portrait + Red Eclipse 3D Halo + Floating Telemetry Chips */}
        <div className="relative lg:col-span-5">
          <div className="relative isolate mx-auto max-w-[440px] py-4">
            <QuietOrbit />
            <div className="relative z-10">
              <ProfileImage variant="hero" priority />
            </div>

            {/* Floating Desktop Parallax Info Chips */}
            {FLOATING_CHIPS.map((chip, idx) => (
              <ParallaxChip
                key={chip.text}
                text={chip.text}
                sub={chip.sub}
                pos={chip.pos}
                depth={chip.depth}
                index={idx}
                baseX={chipBaseX}
                baseY={chipBaseY}
              />
            ))}

            {/* Tactile Interactive Desk Artifacts */}
            <div className="relative z-10 mt-3 flex flex-wrap items-center justify-center gap-2.5 md:justify-between">
              <button
                type="button"
                onClick={() => setNoteOpen(true)}
                aria-label="Open personal engineering reflection note"
                className="group inline-flex min-h-10 items-center gap-2 border border-[rgba(128,14,32,0.55)] bg-[#070709]/95 px-3 py-2 font-mono text-[11px] whitespace-nowrap text-[#EAE5E6] shadow-lg backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-[#800E20] hover:bg-[#211116]"
              >
                <FileText className="h-3.5 w-3.5 shrink-0 text-[#800E20]" aria-hidden="true" />
                <span>NOTE // 01</span>
                <span className="text-[#ABA3A9] group-hover:text-[#EAE5E6]">
                  Read ethos
                </span>
              </button>

              <button
                type="button"
                onClick={pulseOrbit}
                aria-label="Send pulse wave through the crimson 3D orbital halo"
                className="group hidden min-h-10 items-center gap-2 border border-[rgba(128,14,32,0.55)] bg-[#070709]/92 px-3 py-2 font-mono text-[11px] whitespace-nowrap text-[#D8D2D3] transition-all hover:-translate-y-0.5 hover:border-[#B5122B] hover:text-[#EAE5E6] md:inline-flex"
              >
                <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#B5122B]" aria-hidden="true" />
                <span>ECLIPSE // PULSE</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Scroll Cue */}
      <div className="mt-8 hidden justify-center md:flex">
        <a
          href="#episodes"
          className="group/slot inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#ABA3A9] uppercase transition-colors hover:text-[#EAE5E6]"
        >
          <SlotText>Start Series</SlotText>
          <ArrowDown
            className={`h-3.5 w-3.5 text-[#800E20] ${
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
            className="fixed inset-0 z-[130] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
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
              className="relative w-full max-w-md border border-[#111014]/20 bg-[#EAE5E6] p-7 text-[#111014] shadow-2xl sm:p-9"
            >
              <div className="flex items-center justify-between border-b border-[#111014]/15 pb-3 font-mono text-[11px] tracking-widest text-[#4A3A42] uppercase">
                <span>DESK NOTE // CALM IN CHAOS</span>
                <button
                  type="button"
                  onClick={() => setNoteOpen(false)}
                  aria-label="Close reflection note"
                  className="p-1 text-[#111014] hover:text-[#800E20]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-5 space-y-4 font-[family-name:var(--font-script)] text-2xl leading-snug text-[#111014]">
                <p>
                  &ldquo;Calm in chaos. A quiet mind. A steady smile. An
                  unstoppable spirit.&rdquo;
                </p>
                <p className="text-xl text-[#4A3A42]">
                  No shortcuts—just reading carefully, understanding systems
                  deeply, and building software and AI models people can trust.
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#111014]/15 pt-4 font-mono text-xs text-[#4A3A42]">
                <span>— Debabrata Pritam</span>
                <span>Dhaka, Bangladesh</span>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}

type MotionNumber = ReturnType<typeof useTransform<number, number>>;

function ParallaxChip({
  text,
  sub,
  pos,
  depth,
  index,
  baseX,
  baseY,
}: {
  text: string;
  sub: string;
  pos: string;
  depth: number;
  index: number;
  baseX: MotionNumber;
  baseY: MotionNumber;
}) {
  const x = useTransform(baseX, (v) => v * depth);
  const y = useTransform(baseY, (v) => v * depth);

  return (
    <motion.div
      style={{ x, y }}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.42, delay: 0.14 + index * 0.06 }}
      className={`pointer-events-none absolute z-20 hidden border border-[rgba(216,210,211,0.24)] bg-[#070709]/90 px-3 py-2 backdrop-blur-md xl:block ${pos}`}
    >
      <p className="font-mono text-[11px] font-semibold text-[#EAE5E6]">{text}</p>
      <p className="font-mono text-[9.5px] tracking-wider text-[#ABA3A9] uppercase">
        {sub}
      </p>
    </motion.div>
  );
}

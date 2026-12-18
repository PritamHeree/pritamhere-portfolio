"use client";

import { useLayoutEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { projects, type Project } from "@/data/projects";
import { profile } from "@/data/profile";
import { projectPosterPalettes } from "@/data/series";
import { useDesktop, useReducedMotionPref } from "@/hooks/useMedia";
import { ProjectInterfacePreview } from "@/components/ProjectInterfacePreview";
import { Tilt3D } from "@/components/Tilt3D";
import { RailButtons } from "@/components/Rail";

/**
 * Sticky vertical-to-horizontal pinned sequence on desktop,
 * gracefully switching to a clean touch swipe rail on mobile / reduced motion.
 */
export function Originals({ onOpen }: { onOpen: (project: Project) => void }) {
  const desktop = useDesktop();
  const reduced = useReducedMotionPref();
  return desktop && !reduced ? (
    <PinnedOriginals onOpen={onOpen} />
  ) : (
    <RailOriginals onOpen={onOpen} />
  );
}

function IntroBlock() {
  return (
    <div className="flex w-full shrink-0 flex-col justify-center lg:w-[32vw]">
      <p className="mb-3 flex items-center gap-3 font-mono text-[11px] font-semibold tracking-[0.26em] text-[#D5B68E] uppercase">
        <span className="h-px w-8 bg-[#D5B68E]" aria-hidden="true" />
        <span>
          {projects.length} Originals · {projects[0]?.year ?? "2026"}
        </span>
      </p>
      <h2 className="font-cinema text-[clamp(3.2rem,8vw,6.8rem)] leading-[0.86] text-[#E9E8E0]">
        ORIGINALS
      </h2>
      <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#C5CBC9] sm:text-base">
        Flagship domain work alongside verified full-stack, machine learning,
        and graphics builds from GitHub. Select any title to inspect its full
        architecture.
      </p>
      <p className="mt-6 hidden font-mono text-xs tracking-[0.22em] text-[#9FB3BF] lg:block">
        SCROLL TO BROWSE →
      </p>
    </div>
  );
}

function OutroCard() {
  return (
    <a
      href={profile.socials[0].href}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor="link"
      className="group flex aspect-[3/4] w-[70vw] shrink-0 snap-start flex-col items-center justify-center gap-4 border border-dashed border-[rgba(197,203,201,0.24)] bg-[#11171B]/70 text-center transition hover:border-[#D5B68E] sm:w-[44vw] lg:aspect-auto lg:h-[min(62vh,540px)] lg:w-[270px] xl:w-[22vw]"
    >
      <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[rgba(197,203,201,0.3)] font-mono text-xl text-[#E9E8E0] transition group-hover:scale-110 group-hover:border-[#D5B68E] group-hover:text-[#D5B68E]">
        ↗
      </span>
      <span className="font-cinema text-3xl tracking-wide text-[#E9E8E0]">
        More on GitHub
      </span>
      <span className="font-mono text-xs text-[#9FB3BF]">
        github.com/PritamHeree
      </span>
    </a>
  );
}

function OriginalCard({
  project,
  index,
  onOpen,
}: {
  project: Project;
  index: number;
  onOpen: () => void;
}) {
  const posterMeta =
    projectPosterPalettes[project.slug] ??
    projectPosterPalettes["urochithi-me"];

  return (
    <div className="w-[74vw] shrink-0 snap-start sm:w-[46vw] lg:h-[min(62vh,540px)] lg:w-[300px] xl:w-[26vw]">
      <Tilt3D maxTilt={5} className="h-full">
        <motion.button
          type="button"
          onClick={onOpen}
          data-cursor="view"
          className="group relative flex aspect-[3/4] h-full w-full flex-col overflow-hidden border border-[rgba(197,203,201,0.2)] bg-[#151B20] text-left transition-colors duration-300 hover:border-[#D5B68E] lg:aspect-auto"
          whileTap={{ scale: 0.99 }}
        >
          {/* Upper Interface / Live Screenshot Viewport */}
          <motion.div
            layoutId={`orig-art-${project.slug}`}
            className="relative h-[50%] w-full shrink-0 overflow-hidden border-b border-[rgba(197,203,201,0.16)] bg-[#11171B]"
          >
            {project.screenshot ? (
              <Image
                src={project.screenshot.src}
                alt={project.screenshot.alt}
                fill
                sizes="(max-width: 768px) 78vw, 380px"
                className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            ) : (
              <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.02]">
                <ProjectInterfacePreview slug={project.slug} compact />
              </div>
            )}

            <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between gap-2 p-2.5 font-mono text-[9.5px]">
              <span className="border border-[rgba(213,182,142,0.45)] bg-[#11171B]/90 px-2 py-0.5 text-[#D5B68E] backdrop-blur-sm">
                {project.screenshot ? "LIVE · " + project.year : posterMeta.genre}
              </span>
              <span className="border border-white/15 bg-[#11171B]/85 px-1.5 py-0.5 text-[#E9E8E0] backdrop-blur-sm">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>
          </motion.div>

          {/* Lower Editorial Details */}
          <div className="relative z-10 flex flex-1 flex-col justify-between p-4 sm:p-5">
            <div>
              <p className="font-mono text-[10px] tracking-wider text-[#9FB3BF] uppercase">
                {project.category} · {project.year}
              </p>
              <motion.h3
                layoutId={`orig-title-${project.slug}`}
                className="mt-1 font-cinema text-2xl leading-[0.94] tracking-wide text-[#E9E8E0] transition-colors group-hover:text-[#D5B68E] sm:text-3xl"
              >
                {project.title}
              </motion.h3>
              <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#C5CBC9]">
                {project.summary}
              </p>
            </div>

            <div className="mt-3 pt-2 border-t border-white/10">
              <div className="flex flex-wrap gap-1">
                {project.technologies.slice(0, 3).map((t) => (
                  <span
                    key={t}
                    className="border border-white/15 bg-[#11171B]/90 px-1.5 py-0.5 font-mono text-[9.5px] text-[#E9E8E0]"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <span className="mt-2.5 inline-flex items-center gap-1.5 font-mono text-[11px] text-[#D5B68E]">
                <span>Inspect Original</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </div>
          </div>
        </motion.button>
      </Tilt3D>
    </div>
  );
}

function PinnedOriginals({ onOpen }: { onOpen: (p: Project) => void }) {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);
  const distMV = useMotionValue(0);

  useLayoutEffect(() => {
    const measure = () => {
      if (!track.current) return;
      const d = Math.max(0, track.current.scrollWidth - window.innerWidth);
      setDist(d);
      distMV.set(d);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [distMV]);

  const { scrollYProgress } = useScroll({
    target: wrap,
    offset: ["start start", "end end"],
  });
  const raw = useTransform(
    [scrollYProgress, distMV],
    ([p, d]: number[]) => -p * d
  );
  const x = useSpring(raw, { stiffness: 120, damping: 28, mass: 0.35 });
  const bar = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div
      ref={wrap}
      style={{ height: dist > 0 ? `calc(100vh + ${dist}px)` : "auto" }}
      className="relative py-10 lg:py-0"
    >
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_60%_at_70%_50%,rgba(213,182,142,0.08),transparent_70%)]"
        />
        <motion.div
          ref={track}
          style={{ x }}
          data-cursor="drag"
          className="relative flex items-center gap-6 px-6 pr-[10vw] sm:px-10"
        >
          <IntroBlock />
          {projects.map((p, i) => (
            <OriginalCard
              key={p.slug}
              project={p}
              index={i}
              onOpen={() => onOpen(p)}
            />
          ))}
          <OutroCard />
        </motion.div>

        <div className="absolute inset-x-0 bottom-7 mx-auto flex max-w-6xl items-center gap-4 px-5 sm:px-8">
          <span className="font-mono text-[10px] font-bold tracking-[0.28em] text-[#9FB3BF]">
            ORIGINALS
          </span>
          <div className="h-[2px] flex-1 overflow-hidden bg-white/15">
            <motion.div
              className="h-full origin-left bg-[#D5B68E]"
              style={{ scaleX: bar }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function RailOriginals({ onOpen }: { onOpen: (p: Project) => void }) {
  const rail = useRef<HTMLDivElement>(null);
  return (
    <div className="py-10">
      <div className="mx-auto mb-6 max-w-6xl px-5 sm:px-8">
        <IntroBlock />
      </div>
      <div className="group/rail relative">
        <div
          ref={rail}
          className="rail mx-auto flex max-w-6xl snap-x snap-mandatory gap-4 overflow-x-auto px-5 py-4 sm:px-8"
          data-cursor="drag"
        >
          {projects.map((p, i) => (
            <OriginalCard
              key={p.slug}
              project={p}
              index={i}
              onOpen={() => onOpen(p)}
            />
          ))}
          <OutroCard />
        </div>
        <RailButtons rail={rail} />
      </div>
    </div>
  );
}

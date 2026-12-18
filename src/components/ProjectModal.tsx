"use client";

import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ExternalLink, Info, X } from "lucide-react";
import { projects, type Project } from "@/data/projects";
import { projectPosterPalettes } from "@/data/series";
import { useScrollLock } from "@/hooks/smoothScroll";
import { ProjectInterfacePreview } from "@/components/ProjectInterfacePreview";
import { ProjectArt } from "@/components/Poster";
import { ProjectArchitectureDiagram } from "@/components/ProjectArchitectureDiagram";
import { GitHubIcon } from "@/components/SocialIcons";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Full-screen shared-element billboard overlay for inspecting any project Original.
 */
export function ProjectModal({
  project,
  onClose,
  onSwitch,
}: {
  project: Project;
  onClose: () => void;
  onSwitch: (p: Project) => void;
}) {
  useScrollLock(true);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const meta =
    projectPosterPalettes[project.slug] ??
    projectPosterPalettes["urochithi-me"];
  const more = projects.filter((p) => p.slug !== project.slug).slice(0, 2);

  return (
    <motion.div
      className="fixed inset-0 z-[135] overflow-y-auto bg-black/80 p-3 backdrop-blur-md sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} details`}
    >
      <div className="mx-auto max-w-5xl py-4">
        <motion.div
          onClick={(e) => e.stopPropagation()}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.35, ease: EASE }}
          className="overflow-hidden border border-[rgba(173,179,189,0.22)] bg-[#151116] shadow-2xl"
        >
          {/* Poster / Interface Preview Billboard Header */}
          <div className="relative overflow-hidden border-b border-[rgba(173,179,189,0.16)] bg-[#08080B]">
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project overlay"
              data-cursor="close"
              className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#08080B]/90 text-[#F0ECEB] transition hover:border-[#B9233D] hover:text-[#B9233D]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <motion.div
              layoutId={`orig-art-${project.slug}`}
              className="relative h-56 w-full overflow-hidden border-b border-white/10 sm:h-72"
            >
              {project.screenshot ? (
                <Image
                  src={project.screenshot.src}
                  alt={project.screenshot.alt}
                  fill
                  sizes="(max-width: 1024px) 95vw, 960px"
                  className="object-cover object-top"
                />
              ) : (
                <ProjectInterfacePreview slug={project.slug} />
              )}
            </motion.div>

            <div className="relative z-10 flex flex-col justify-end bg-[#151116] px-6 py-5 sm:px-8 sm:py-6">
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                <span className="border border-[rgba(185,35,61,0.45)] bg-[#08080B]/85 px-2.5 py-0.5 text-[#B9233D]">
                  {meta.genre}
                </span>
                <span className="text-[#ADB3BD]">
                  {project.category} · {project.year}
                </span>
                <span className="text-[10.5px] text-[#999096] uppercase">
                  · {project.screenshot ? "Verified Live Screenshot" : "Repo UI Preview"}
                </span>
              </div>
              <motion.h2
                layoutId={`orig-title-${project.slug}`}
                className="mt-2 font-cinema text-3xl leading-none tracking-wide text-[#F0ECEB] sm:text-5xl"
              >
                {project.title}
              </motion.h2>
            </div>
          </div>

          <div className="space-y-8 p-6 sm:p-8">
            <p className="max-w-3xl text-base leading-relaxed text-[#F0ECEB]">
              {project.tagline}
            </p>

            {/* Primary Links */}
            <div className="flex flex-wrap gap-3">
              <Link
                href={`/projects/${project.slug}`}
                onClick={onClose}
                className="inline-flex items-center gap-2 rounded-[2px] bg-[#B9233D] px-5 py-2.5 font-mono text-xs font-semibold tracking-wider text-[#F0ECEB] uppercase hover:bg-[#F0ECEB] hover:text-[#08080B]"
              >
                <span>Open Full Case Study</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-[2px] border border-[rgba(173,179,189,0.28)] px-4 py-2.5 font-mono text-xs text-[#F0ECEB] uppercase hover:border-[#B9233D] hover:text-[#B9233D]"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>
              ) : null}
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-[2px] border border-[rgba(173,179,189,0.22)] px-4 py-2.5 font-mono text-xs text-[#ADB3BD] hover:border-[#B9233D] hover:text-[#B9233D]"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {project.isPendingRelease
                      ? "urochithi.me (Domain Configured)"
                      : "Live Site"}
                  </span>
                </a>
              ) : null}
            </div>

            {project.isPendingRelease ? (
              <div className="flex items-start gap-3 border border-dashed border-[rgba(185,35,61,0.4)] bg-[rgba(185,35,61,0.05)] p-4 font-mono text-xs text-[#ADB3BD]">
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#B9233D]"
                  aria-hidden="true"
                />
                <p className="leading-relaxed">
                  Verified domain CNAME in{" "}
                  <code className="text-[#F0ECEB]">
                    PritamHeree/PritamHeree.github.io
                  </code>
                  ; full live application deployment is pending.
                </p>
              </div>
            ) : null}

            {/* Interactive System Architecture Flow */}
            <ProjectArchitectureDiagram project={project} />

            {/* Problem, Stack & Contributions */}
            <div className="grid gap-8 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-7">
                <h3 className="font-mono text-xs tracking-wider text-[#B9233D] uppercase">
                  Problem &amp; Contribution
                </h3>
                <p className="text-sm leading-relaxed text-[#ADB3BD]">
                  {project.problemStatement}
                </p>
                <ul className="space-y-2 text-sm text-[#F0ECEB]">
                  {project.implementation.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#B9233D]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-5 lg:col-span-5">
                <div>
                  <h3 className="font-mono text-xs tracking-wider text-[#999096] uppercase">
                    Tech Stack
                  </h3>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {project.technologies.map((t) => (
                      <span
                        key={t}
                        className="border border-[rgba(173,179,189,0.2)] bg-[#08080B] px-2.5 py-1 font-mono text-xs text-[#F0ECEB]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-mono text-xs tracking-wider text-[#999096] uppercase">
                    Verified Features
                  </h3>
                  <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-[#ADB3BD]">
                    {project.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <span className="text-[#6F1528]">✓</span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* More Originals Switcher */}
            <div className="border-t border-[rgba(173,179,189,0.14)] pt-6">
              <p className="mb-3 font-mono text-xs text-[#999096] uppercase">
                Switch Original
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                {more.map((p) => (
                  <button
                    key={p.slug}
                    type="button"
                    data-cursor="view"
                    onClick={() => onSwitch(p)}
                    className="group relative flex h-28 items-end overflow-hidden border border-[rgba(173,179,189,0.18)] p-4 text-left transition hover:border-[#B9233D]"
                  >
                    <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105">
                      <ProjectArt slug={p.slug} />
                    </div>
                    <div className="relative z-10">
                      <span className="font-mono text-[10px] text-[#B9233D]">
                        {p.category}
                      </span>
                      <p className="font-cinema text-2xl leading-none text-[#F0ECEB]">
                        {p.title}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

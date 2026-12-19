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
          className="overflow-hidden border border-[rgba(216,210,211,0.22)] bg-[#111014] shadow-2xl"
        >
          {/* Poster / Interface Preview Billboard Header */}
          <div className="relative overflow-hidden border-b border-[rgba(216,210,211,0.16)] bg-[#070709]">
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project overlay"
              data-cursor="close"
              className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#070709]/90 text-[#EAE5E6] transition hover:border-[#B5122B] hover:text-[#B5122B]"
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

            <div className="relative z-10 flex flex-col justify-end bg-[#111014] px-6 py-5 sm:px-8 sm:py-6">
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                <span className="border border-[rgba(181,18,43,0.45)] bg-[#070709]/85 px-2.5 py-0.5 text-[#B5122B]">
                  {meta.genre}
                </span>
                <span className="text-[#D8D2D3]">
                  {project.category} · {project.year}
                </span>
                <span className="text-[10.5px] text-[#ABA3A9] uppercase">
                  · {project.screenshot ? "Verified Live Screenshot" : "Repo UI Preview"}
                </span>
              </div>
              <motion.h2
                layoutId={`orig-title-${project.slug}`}
                className="mt-2 font-cinema text-3xl leading-none tracking-wide text-[#EAE5E6] sm:text-5xl"
              >
                {project.title}
              </motion.h2>
            </div>
          </div>

          <div className="space-y-8 p-6 sm:p-8">
            <p className="max-w-3xl text-base leading-relaxed text-[#EAE5E6]">
              {project.tagline}
            </p>

            {/* Primary Links */}
            <div className="flex flex-wrap gap-3">
              <Link
                href={`/projects/${project.slug}`}
                onClick={onClose}
                className="inline-flex items-center gap-2 rounded-[2px] bg-[#B5122B] px-5 py-2.5 font-mono text-xs font-semibold tracking-wider text-[#EAE5E6] uppercase hover:bg-[#EAE5E6] hover:text-[#070709]"
              >
                <span>Open Full Case Study</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-[2px] border border-[rgba(216,210,211,0.28)] px-4 py-2.5 font-mono text-xs text-[#EAE5E6] uppercase hover:border-[#B5122B] hover:text-[#B5122B]"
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
                  className="inline-flex items-center gap-1.5 rounded-[2px] border border-[rgba(216,210,211,0.22)] px-4 py-2.5 font-mono text-xs text-[#D8D2D3] hover:border-[#B5122B] hover:text-[#B5122B]"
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
              <div className="flex items-start gap-3 border border-dashed border-[rgba(181,18,43,0.4)] bg-[rgba(181,18,43,0.05)] p-4 font-mono text-xs text-[#D8D2D3]">
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#B5122B]"
                  aria-hidden="true"
                />
                <p className="leading-relaxed">
                  Verified domain CNAME in{" "}
                  <code className="text-[#EAE5E6]">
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
                <h3 className="font-mono text-xs tracking-wider text-[#B5122B] uppercase">
                  Problem &amp; Contribution
                </h3>
                <p className="text-sm leading-relaxed text-[#D8D2D3]">
                  {project.problemStatement}
                </p>
                <ul className="space-y-2 text-sm text-[#EAE5E6]">
                  {project.implementation.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#B5122B]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-5 lg:col-span-5">
                <div>
                  <h3 className="font-mono text-xs tracking-wider text-[#ABA3A9] uppercase">
                    Tech Stack
                  </h3>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {project.technologies.map((t) => (
                      <span
                        key={t}
                        className="border border-[rgba(216,210,211,0.2)] bg-[#070709] px-2.5 py-1 font-mono text-xs text-[#EAE5E6]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-mono text-xs tracking-wider text-[#ABA3A9] uppercase">
                    Verified Features
                  </h3>
                  <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-[#D8D2D3]">
                    {project.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <span className="text-[#800E20]">✓</span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* More Originals Switcher */}
            <div className="border-t border-[rgba(216,210,211,0.14)] pt-6">
              <p className="mb-3 font-mono text-xs text-[#ABA3A9] uppercase">
                Switch Original
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                {more.map((p) => (
                  <button
                    key={p.slug}
                    type="button"
                    data-cursor="view"
                    onClick={() => onSwitch(p)}
                    className="group relative flex h-28 items-end overflow-hidden border border-[rgba(216,210,211,0.18)] p-4 text-left transition hover:border-[#B5122B]"
                  >
                    <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105">
                      <ProjectArt slug={p.slug} />
                    </div>
                    <div className="relative z-10">
                      <span className="font-mono text-[10px] text-[#B5122B]">
                        {p.category}
                      </span>
                      <p className="font-cinema text-2xl leading-none text-[#EAE5E6]">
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

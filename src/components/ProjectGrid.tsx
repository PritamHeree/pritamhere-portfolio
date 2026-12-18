"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ExternalLink, Eye, X } from "lucide-react";
import { GitHubIcon } from "@/components/SocialIcons";
import { SpotlightCard } from "@/components/MotionPrimitives";
import { ProjectInterfacePreview } from "@/components/ProjectInterfacePreview";
import { Tilt3D } from "@/components/Tilt3D";
import { projects, type Project, type ProjectCategory } from "@/data/projects";

const categories: Array<"All" | Exclude<ProjectCategory, "Featured">> = [
  "All",
  "Full-Stack Development",
  "AI / Machine Learning",
  "Software Engineering",
  "Computer Graphics",
];

function slugifyFilter(cat: string) {
  return cat.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export function ProjectGrid() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [modalProject, setModalProject] = useState<Project | null>(null);

  useEffect(() => {
    if (!modalProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalProject(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [modalProject]);

  const filtered =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <div>
      {/* Filter Bar */}
      <div className="mb-10 flex flex-col justify-between gap-4 border-y border-[rgba(173,179,189,0.14)] py-4 sm:flex-row sm:items-center">
        <div className="font-mono text-xs text-[#999096]">
          <span className="text-[#D04A57]">$</span> cat ~/projects/
          <span className="text-[#B9233D]">
            {slugifyFilter(selectedCategory)}.json
          </span>
          <span className="ml-2 text-[#ADB3BD]">({filtered.length})</span>
        </div>

        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap gap-2"
        >
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`border px-3 py-1.5 font-mono text-xs transition-colors ${
                  active
                    ? "border-[#B9233D] bg-[#28131B] text-[#B9233D]"
                    : "border-[rgba(173,179,189,0.16)] bg-[#151116] text-[#ADB3BD] hover:border-[#999096] hover:text-[#F0ECEB]"
                }`}
              >
                {active ? `> ${cat}` : cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* 2-Column Editorial Project Grid (Larger architectural frames instead of tiny cards) */}
      <div className="grid gap-8 md:grid-cols-2">
        {filtered.map((project, index) => (
          <motion.div
            key={project.slug}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, delay: index * 0.04 }}
            className={`min-w-0 ${
              project.featured && selectedCategory === "All"
                ? "md:col-span-2"
                : ""
            }`}
          >
            <Tilt3D maxTilt={4} className="h-full">
              <SpotlightCard className="editorial-surface group h-full min-w-0 transition-colors duration-300 hover:border-[rgba(185,35,61,0.45)]">
              <article
                className={`flex h-full min-w-0 flex-col justify-between ${
                  project.featured && selectedCategory === "All"
                    ? "lg:grid lg:grid-cols-12"
                    : ""
                }`}
              >
                {/* Visual Preview Top / Left */}
                <div
                  className={`relative overflow-hidden border-b border-[rgba(173,179,189,0.14)] bg-[#08080B] ${
                    project.featured && selectedCategory === "All"
                      ? "aspect-[16/10] lg:col-span-6 lg:aspect-auto lg:border-r lg:border-b-0"
                      : "min-h-[268px] sm:min-h-0 sm:aspect-[16/10]"
                  }`}
                >
                  {project.screenshot ? (
                    <>
                      <Image
                        src={project.screenshot.src}
                        alt={project.screenshot.alt}
                        fill
                        sizes="(max-width: 768px) 92vw, 560px"
                        className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                      <div className="pointer-events-none relative z-10 flex h-full w-full flex-col justify-between p-4">
                        <div className="flex items-center justify-between font-mono text-[10.5px]">
                          <span className="border border-white/15 bg-[#08080B]/82 px-2.5 py-1 text-[#F0ECEB] backdrop-blur-sm">
                            {String(index + 1).padStart(2, "0")} · {project.slug}
                          </span>
                          <span className="border border-[rgba(111,21,40,0.6)] bg-[#08080B]/88 px-2.5 py-1 font-semibold text-[#D04A57] backdrop-blur-sm">
                            LIVE · {project.year}
                          </span>
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.02]">
                      <ProjectInterfacePreview slug={project.slug} />
                    </div>
                  )}
                </div>

                {/* Content Column */}
                <div
                  className={`flex flex-col justify-between p-6 sm:p-7 ${
                    project.featured && selectedCategory === "All"
                      ? "lg:col-span-6"
                      : ""
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] tracking-wider text-[#999096] uppercase">
                        {project.category}
                      </span>
                      <button
                        type="button"
                        onClick={() => setModalProject(project)}
                        aria-label={`Quick preview ${project.title}`}
                        className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#ADB3BD] transition-colors hover:text-[#B9233D]"
                      >
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Preview</span>
                      </button>
                    </div>

                    <h2 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-semibold text-[#F0ECEB] transition-colors group-hover:text-[#B9233D]">
                      <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                    </h2>

                    <p className="mt-3 text-sm leading-relaxed text-[#ADB3BD]">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[rgba(173,179,189,0.12)] pt-5">
                    <div className="mb-5 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="border border-[rgba(173,179,189,0.18)] bg-[#151116] px-2.5 py-0.5 font-mono text-[11px] text-[#ADB3BD]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#B9233D] transition-colors hover:text-[#F0ECEB]"
                      >
                        <span>Case Study</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>

                      <div className="flex items-center gap-4">
                        {project.githubUrl ? (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`GitHub repository for ${project.title}`}
                            className="inline-flex items-center gap-1.5 font-mono text-xs text-[#ADB3BD] transition-colors hover:text-[#F0ECEB]"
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
                            aria-label={`Live demo for ${project.title}`}
                            className="inline-flex items-center gap-1 font-mono text-xs text-[#ADB3BD] transition-colors hover:text-[#B9233D]"
                          >
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Live</span>
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </SpotlightCard>
            </Tilt3D>
          </motion.div>
        ))}
      </div>

      {/* Quick Preview Modal */}
      <AnimatePresence>
        {modalProject ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 10 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] w-full max-w-2xl overflow-y-auto border border-[rgba(153,144,150,0.35)] bg-[#151116] p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[rgba(173,179,189,0.16)] pb-4">
                <div>
                  <span className="font-mono text-xs text-[#999096]">
                    {modalProject.category} · {modalProject.status}
                  </span>
                  <h3
                    id="modal-project-title"
                    className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold text-[#F0ECEB]"
                  >
                    {modalProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setModalProject(null)}
                  aria-label="Close project preview"
                  className="border border-[rgba(173,179,189,0.2)] bg-[#28131B] p-1.5 text-[#ADB3BD] hover:text-[#F0ECEB]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#ADB3BD]">
                <p>{modalProject.summary}</p>
                <div>
                  <h4 className="font-mono text-xs text-[#B9233D]">
                    PROBLEM STATEMENT
                  </h4>
                  <p className="mt-1 text-[#F0ECEB]">
                    {modalProject.problemStatement}
                  </p>
                </div>
                <div>
                  <h4 className="font-mono text-xs text-[#B9233D]">
                    ARCHITECTURE
                  </h4>
                  <p className="mt-1 text-[#ADB3BD]">
                    {modalProject.architecture}
                  </p>
                </div>
                <div>
                  <h4 className="font-mono text-xs text-[#B9233D]">
                    KEY FEATURES
                  </h4>
                  <ul className="mt-1.5 list-disc space-y-1 pl-5 text-[#ADB3BD]">
                    {modalProject.features.map((feat) => (
                      <li key={feat}>{feat}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[rgba(173,179,189,0.16)] pt-4">
                <Link
                  href={`/projects/${modalProject.slug}`}
                  className="inline-flex items-center gap-2 rounded-[2px] bg-[#B9233D] px-4 py-2 font-mono text-xs font-semibold text-[#F0ECEB] hover:bg-[#F0ECEB] hover:text-[#08080B]"
                >
                  <span>Open Full Case Study</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <div className="flex gap-3">
                  {modalProject.githubUrl ? (
                    <a
                      href={modalProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 border border-[rgba(153,144,150,0.35)] bg-[#28131B] px-3 py-2 font-mono text-xs text-[#F0ECEB]"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                    </a>
                  ) : null}
                  {modalProject.liveUrl ? (
                    <a
                      href={modalProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 border border-[rgba(153,144,150,0.35)] bg-[#28131B] px-3 py-2 font-mono text-xs text-[#B9233D]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Live</span>
                    </a>
                  ) : null}
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

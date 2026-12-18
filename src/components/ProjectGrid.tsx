"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ExternalLink, Eye, FolderGit2, X } from "lucide-react";
import { GitHubIcon } from "@/components/SocialIcons";
import { SpotlightCard } from "@/components/MotionPrimitives";
import { ProjectArt } from "@/components/Poster";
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
      <div className="mb-10 flex flex-col justify-between gap-4 border-y border-[rgba(197,201,196,0.14)] py-4 sm:flex-row sm:items-center">
        <div className="font-mono text-xs text-[#9FB3BF]">
          <span className="text-[#9CB39E]">$</span> cat ~/projects/
          <span className="text-[#D6B68C]">
            {slugifyFilter(selectedCategory)}.json
          </span>
          <span className="ml-2 text-[#C5C9C4]">({filtered.length})</span>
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
                    ? "border-[#D6B68C] bg-[#222E38] text-[#D6B68C]"
                    : "border-[rgba(197,201,196,0.16)] bg-[#151B20] text-[#C5C9C4] hover:border-[#899DA9] hover:text-[#E9E8E0]"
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
              <SpotlightCard className="editorial-surface group h-full min-w-0 transition-colors duration-300 hover:border-[rgba(213,182,142,0.45)]">
              <article
                className={`flex h-full min-w-0 flex-col justify-between ${
                  project.featured && selectedCategory === "All"
                    ? "lg:grid lg:grid-cols-12"
                    : ""
                }`}
              >
                {/* Visual Preview Top / Left */}
                <div
                  className={`relative overflow-hidden border-b border-[rgba(197,201,196,0.14)] bg-[#11161A] ${
                    project.featured && selectedCategory === "All"
                      ? "aspect-[16/10] lg:col-span-6 lg:aspect-auto lg:border-r lg:border-b-0"
                      : "aspect-[16/9]"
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
                          <span className="border border-white/15 bg-[#11171B]/82 px-2.5 py-1 text-[#E9E8E0] backdrop-blur-sm">
                            {String(index + 1).padStart(2, "0")} · {project.slug}
                          </span>
                          <span className="border border-[rgba(120,143,123,0.6)] bg-[#11171B]/88 px-2.5 py-1 font-semibold text-[#9CB39E] backdrop-blur-sm">
                            LIVE · {project.year}
                          </span>
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.04]">
                        <ProjectArt slug={project.slug} />
                      </div>
                      <div className="relative z-10 flex h-full w-full flex-col justify-between p-5">
                        <div className="flex items-center justify-between font-mono text-[11px] text-[#E9E8E0]">
                          <span className="inline-flex items-center gap-2 border border-white/15 bg-[#11171B]/80 px-2.5 py-1 backdrop-blur-sm">
                            <span className="font-semibold text-[#D6B68C]">
                              {String(index + 1).padStart(2, "0")}
                            </span>
                            <FolderGit2
                              className="h-3.5 w-3.5 text-[#9CB39E]"
                              aria-hidden="true"
                            />
                            <span>{project.slug}</span>
                          </span>
                          {project.featured ? (
                            <span className="border border-[rgba(213,182,142,0.5)] bg-[#11171B]/85 px-2.5 py-1 text-[10px] text-[#D5B68E] backdrop-blur-sm">
                              FEATURED · {project.year}
                            </span>
                          ) : (
                            <span className="border border-white/15 bg-[#11171B]/80 px-2 py-0.5 text-[10px] text-[#C5CBC9] backdrop-blur-sm">
                              {project.year}
                            </span>
                          )}
                        </div>

                        <div className="min-w-0 space-y-1 border-l-2 border-[#D6B68C]/60 bg-[#11171B]/75 px-3 py-2 font-mono text-[11px] backdrop-blur-sm">
                          <p className="truncate text-[#C5C9C4]">
                            role: <span className="text-[#E9E8E0]">{project.role}</span>
                          </p>
                          <p className="truncate text-[#9FB3BF]">
                            status: <span className="text-[#D6B68C]">{project.status}</span>
                          </p>
                        </div>
                      </div>
                    </>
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
                      <span className="font-mono text-[11px] tracking-wider text-[#9FB3BF] uppercase">
                        {project.category}
                      </span>
                      <button
                        type="button"
                        onClick={() => setModalProject(project)}
                        aria-label={`Quick preview ${project.title}`}
                        className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#C5C9C4] transition-colors hover:text-[#D6B68C]"
                      >
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Preview</span>
                      </button>
                    </div>

                    <h2 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-semibold text-[#E9E8E0] transition-colors group-hover:text-[#D6B68C]">
                      <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                    </h2>

                    <p className="mt-3 text-sm leading-relaxed text-[#C5C9C4]">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[rgba(197,201,196,0.12)] pt-5">
                    <div className="mb-5 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="border border-[rgba(197,201,196,0.18)] bg-[#151B20] px-2.5 py-0.5 font-mono text-[11px] text-[#C5C9C4]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#D6B68C] transition-colors hover:text-[#E9E8E0]"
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
                            className="inline-flex items-center gap-1.5 font-mono text-xs text-[#C5C9C4] transition-colors hover:text-[#E9E8E0]"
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
                            className="inline-flex items-center gap-1 font-mono text-xs text-[#C5C9C4] transition-colors hover:text-[#D6B68C]"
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
              className="max-h-[85vh] w-full max-w-2xl overflow-y-auto border border-[rgba(137,157,169,0.35)] bg-[#1B242C] p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[rgba(197,201,196,0.16)] pb-4">
                <div>
                  <span className="font-mono text-xs text-[#9FB3BF]">
                    {modalProject.category} · {modalProject.status}
                  </span>
                  <h3
                    id="modal-project-title"
                    className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold text-[#E9E8E0]"
                  >
                    {modalProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setModalProject(null)}
                  aria-label="Close project preview"
                  className="border border-[rgba(197,201,196,0.2)] bg-[#222E38] p-1.5 text-[#C5C9C4] hover:text-[#E9E8E0]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#C5C9C4]">
                <p>{modalProject.summary}</p>
                <div>
                  <h4 className="font-mono text-xs text-[#D6B68C]">
                    PROBLEM STATEMENT
                  </h4>
                  <p className="mt-1 text-[#E9E8E0]">
                    {modalProject.problemStatement}
                  </p>
                </div>
                <div>
                  <h4 className="font-mono text-xs text-[#D6B68C]">
                    ARCHITECTURE
                  </h4>
                  <p className="mt-1 text-[#C5C9C4]">
                    {modalProject.architecture}
                  </p>
                </div>
                <div>
                  <h4 className="font-mono text-xs text-[#D6B68C]">
                    KEY FEATURES
                  </h4>
                  <ul className="mt-1.5 list-disc space-y-1 pl-5 text-[#C5C9C4]">
                    {modalProject.features.map((feat) => (
                      <li key={feat}>{feat}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[rgba(197,201,196,0.16)] pt-4">
                <Link
                  href={`/projects/${modalProject.slug}`}
                  className="inline-flex items-center gap-2 rounded-[2px] bg-[#D6B68C] px-4 py-2 font-mono text-xs font-semibold text-[#151B20] hover:bg-[#E9E8E0]"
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
                      className="inline-flex items-center gap-1.5 border border-[rgba(137,157,169,0.35)] bg-[#222E38] px-3 py-2 font-mono text-xs text-[#E9E8E0]"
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
                      className="inline-flex items-center gap-1.5 border border-[rgba(137,157,169,0.35)] bg-[#222E38] px-3 py-2 font-mono text-xs text-[#D6B68C]"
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

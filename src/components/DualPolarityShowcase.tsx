"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Globe, Terminal } from "lucide-react";
import { featuredProject, projects } from "@/data/projects";
import { Reveal } from "@/components/MotionPrimitives";
import { Tilt3D } from "@/components/Tilt3D";
import { GitHubIcon } from "@/components/SocialIcons";

const secondaryProjects = projects.filter((p) => !p.featured);

/**
 * Editorial Project Showcase:
 * 1) Asymmetric 12-column feature spread for Urochithi.me
 * 2) Interactive numbered project index with live architectural preview panel
 */
export function DualPolarityShowcase() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [activeTech, setActiveTech] = useState<string | null>(null);
  const activeSecondary = secondaryProjects[selectedIdx] ?? secondaryProjects[0];

  return (
    <section aria-labelledby="selected-work-heading" className="py-16">
      {/* Section Header */}
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-dashed border-[rgba(197,203,201,0.2)] pb-5">
        <div>
          <p className="font-mono text-[11px] tracking-[0.18em] text-[#9FB3BF] uppercase">
            (Selected Work)
          </p>
          <h2
            id="selected-work-heading"
            className="mt-2 font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight text-[#E9E8E0] sm:text-4xl"
          >
            Things I&apos;ve Built &amp; Explored
          </h2>
        </div>

        <Link
          href="/projects"
          className="group/slot inline-flex items-center gap-2 font-mono text-xs tracking-wider text-[#D5B68E] uppercase transition-colors hover:text-[#E9E8E0]"
        >
          <span>All {projects.length} Projects</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      {/* 1. Large Editorial Feature Spread — Urochithi.me */}
      <Reveal>
        <article className="grid items-stretch gap-8 border-b border-dashed border-[rgba(197,203,201,0.2)] pb-14 lg:grid-cols-12 lg:gap-10">
          {/* Large Left Visual Frame (Monochrome Blueprint -> Warm Sunlit Detail on Hover + 3D Tilt) */}
          <div className="lg:col-span-7">
            <Tilt3D maxTilt={5}>
              <div className="group relative h-full overflow-hidden border border-[rgba(197,203,201,0.2)] bg-[#11171B]">
                {featuredProject.screenshot ? (
                  <div className="relative aspect-[16/10] w-full overflow-hidden grayscale-[40%] transition-all duration-700 group-hover:grayscale-0">
                    <Image
                      src={featuredProject.screenshot.src}
                      alt={featuredProject.screenshot.alt}
                      fill
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                ) : (
                  <div className="flex aspect-[16/10] w-full flex-col justify-between p-6 grayscale-[45%] transition-all duration-700 ease-out group-hover:scale-[1.01] group-hover:grayscale-0 sm:p-10">
                    <div className="flex items-center justify-between font-mono text-xs text-[#9FB3BF]">
                      <span className="inline-flex items-center gap-2 text-[#E9E8E0]">
                        <Globe className="h-4 w-4 text-[#D5B68E]" aria-hidden="true" />
                        <span>https://urochithi.me</span>
                      </span>
                      <span className="border border-[rgba(213,182,142,0.4)] px-2.5 py-0.5 text-[11px] text-[#D5B68E]">
                        FEATURED · {featuredProject.year}
                      </span>
                    </div>

                    {/* Clean Verified Topology Diagram */}
                    <div className="my-auto py-6">
                      <div className="grid items-center gap-4 sm:grid-cols-3">
                        <div className="border border-[rgba(197,203,201,0.18)] bg-[#151B20] p-4">
                          <p className="font-mono text-[10px] text-[#9FB3BF]">DOMAIN</p>
                          <p className="mt-1 font-mono text-sm font-medium text-[#D5B68E]">
                            urochithi.me
                          </p>
                        </div>
                        <div className="border border-[rgba(197,203,201,0.18)] bg-[#151B20] p-4">
                          <p className="font-mono text-[10px] text-[#9FB3BF]">DNS / ROUTING</p>
                          <p className="mt-1 font-mono text-sm font-medium text-[#E9E8E0]">
                            GitHub Pages CNAME
                          </p>
                        </div>
                        <div className="border border-[rgba(197,203,201,0.18)] bg-[#151B20] p-4">
                          <p className="font-mono text-[10px] text-[#9FB3BF]">REPOSITORY</p>
                          <p className="mt-1 truncate font-mono text-sm font-medium text-[#C5CBC9]">
                            PritamHeree.github.io
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[rgba(197,203,201,0.12)] pt-4 font-mono text-[11px] text-[#9FB3BF]">
                      <span>{featuredProject.status}</span>
                      <span>{featuredProject.category}</span>
                    </div>
                  </div>
                )}
              </div>
            </Tilt3D>
          </div>

          {/* Right Editorial Case-Study Brief */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <div className="flex items-center gap-3 font-mono text-xs text-[#9FB3BF]">
                <span className="text-[#D6B68C]">01</span>
                <span>/</span>
                <span>{featuredProject.category}</span>
              </div>

              <h3 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[#E9E8E0] sm:text-4xl">
                {featuredProject.title}
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-[#C5C9C4] sm:text-base">
                {featuredProject.summary}
              </p>

              <dl className="mt-6 space-y-4 border-t border-[rgba(197,201,196,0.14)] pt-5 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="font-mono text-xs text-[#9FB3BF]">ROLE</dt>
                  <dd className="text-right text-[#E9E8E0]">
                    {featuredProject.role}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="font-mono text-xs text-[#9FB3BF]">STATUS</dt>
                  <dd className="text-right text-[#D6B68C]">
                    {featuredProject.status}
                  </dd>
                </div>
              </dl>

              {/* Interactive Tech Tags */}
              <div className="mt-6 flex flex-wrap gap-2">
                {featuredProject.technologies.map((tech) => {
                  const isActive = activeTech === tech;
                  return (
                    <button
                      key={tech}
                      type="button"
                      onClick={() =>
                        setActiveTech((prev) => (prev === tech ? null : tech))
                      }
                      className={`border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                        isActive
                          ? "border-[#D6B68C] bg-[#D6B68C] text-[#151B20]"
                          : "border-[rgba(197,201,196,0.2)] bg-[#1B242C] text-[#C5C9C4] hover:border-[#899DA9] hover:text-[#E9E8E0]"
                      }`}
                    >
                      {tech}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 pt-4">
              <Link
                href={`/projects/${featuredProject.slug}`}
                className="group inline-flex items-center gap-2 rounded-[2px] bg-[#E9E8E0] px-5 py-2.5 font-mono text-xs font-semibold tracking-wider text-[#151B20] uppercase transition-colors hover:bg-[#D6B68C]"
              >
                <span>View Case Study</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>

              {featuredProject.githubUrl ? (
                <a
                  href={featuredProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-[2px] border border-[rgba(197,201,196,0.24)] px-4 py-2.5 font-mono text-xs text-[#E9E8E0] transition-colors hover:border-[#D6B68C] hover:text-[#D6B68C]"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>
              ) : null}

              {featuredProject.liveUrl ? (
                <a
                  href={featuredProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2.5 font-mono text-xs text-[#9FB3BF] transition-colors hover:text-[#D6B68C]"
                >
                  <span>urochithi.me</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </div>
        </article>
      </Reveal>

      {/* 2. Interactive Engineering Index (Replaces identical grid of small cards) */}
      <Reveal delay={0.05}>
        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="mb-4 font-mono text-[11px] tracking-[0.16em] text-[#9FB3BF] uppercase">
              Repository Index — Hover or select to inspect
            </p>
            <div className="divide-y divide-dashed divide-[rgba(197,203,201,0.18)] border-y border-dashed border-[rgba(197,203,201,0.18)]">
              {secondaryProjects.map((project, idx) => {
                const selected = idx === selectedIdx;
                return (
                  <div
                    key={project.slug}
                    onMouseEnter={() => setSelectedIdx(idx)}
                    className={`group flex flex-col justify-between gap-2.5 py-4 transition-colors sm:flex-row sm:items-center ${
                      selected ? "bg-[#202B31]/65 px-3" : "px-1 hover:bg-[#202B31]/35"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedIdx(idx)}
                      className="flex items-baseline gap-4 text-left"
                    >
                      <span
                        className={`font-mono text-xs ${
                          selected ? "text-[#D5B68E]" : "text-[#9FB3BF]"
                        }`}
                      >
                        0{idx + 2}
                      </span>
                      <div>
                        <span className="relative inline-block font-[family-name:var(--font-display)] text-lg font-medium text-[#E9E8E0] transition-colors group-hover:text-[#D5B68E]">
                          {project.title}
                          <span
                            aria-hidden="true"
                            className={`absolute right-0 -bottom-0.5 left-0 h-[1.5px] origin-left bg-[#D5B68E] transition-transform duration-300 ${
                              selected
                                ? "scale-x-100"
                                : "scale-x-0 group-hover:scale-x-100"
                            }`}
                          />
                        </span>
                        <span className="mt-1 block font-mono text-[11px] text-[#9FB3BF]">
                          {project.category} · {project.year}
                        </span>
                      </div>
                    </button>

                    <div className="flex shrink-0 items-center gap-4 pl-8 font-mono text-xs sm:pl-0">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="text-[#D5B68E] hover:underline"
                      >
                        Case Study →
                      </Link>
                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`GitHub for ${project.title}`}
                          className="text-[#9FB3BF] hover:text-[#E9E8E0]"
                        >
                          GitHub ↗
                        </a>
                      ) : null}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Live Selected Preview Panel with Tactile 3D Depth */}
          <div className="lg:col-span-5">
            <Tilt3D maxTilt={5} className="h-full">
              <div className="editorial-surface flex h-full flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between border-b border-[rgba(197,203,201,0.12)] pb-3 font-mono text-xs text-[#9FB3BF]">
                    <span className="inline-flex items-center gap-2">
                      <Terminal className="h-3.5 w-3.5 text-[#D5B68E]" aria-hidden="true" />
                      <span>{activeSecondary.slug}</span>
                    </span>
                    <span className="text-[#9CB39E]">
                      {activeSecondary.role} · {activeSecondary.year}
                    </span>
                  </div>

                  <h3 className="mt-5 font-[family-name:var(--font-display)] text-2xl font-semibold text-[#E9E8E0]">
                    {activeSecondary.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#C5CBC9]">
                    {activeSecondary.summary}
                  </p>

                  <div className="mt-5 border-t border-[rgba(197,203,201,0.12)] pt-4">
                    <p className="font-mono text-[11px] text-[#9FB3BF]">
                      ARCHITECTURE
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#E9E8E0]">
                      {activeSecondary.architecture}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[rgba(197,203,201,0.12)] pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {activeSecondary.technologies.map((t) => (
                      <span
                        key={t}
                        className="border border-[rgba(197,203,201,0.16)] bg-[#151B20] px-2 py-0.5 font-mono text-[11px] text-[#C5CBC9]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/projects/${activeSecondary.slug}`}
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-[#D5B68E] hover:text-[#E9E8E0]"
                  >
                    <span>Inspect</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </Tilt3D>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ExternalLink, Info } from "lucide-react";
import { GitHubIcon } from "@/components/SocialIcons";
import { projects, type Project } from "@/data/projects";
import { Reveal } from "@/components/MotionPrimitives";
import { ProjectInterfacePreview } from "@/components/ProjectInterfacePreview";
import { ProjectArchitectureDiagram } from "@/components/ProjectArchitectureDiagram";

export function ProjectDetail({ project }: { project: Project }) {
  const idx = projects.findIndex((p) => p.slug === project.slug);
  const indexLabel = String((idx >= 0 ? idx : 0) + 1).padStart(2, "0");
  const totalLabel = String(projects.length).padStart(2, "0");

  return (
    <article className="py-12">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[rgba(216,210,211,0.16)] pb-4 font-mono text-xs">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-[#D8D2D3] transition-colors hover:text-[#EAE5E6]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Projects</span>
        </Link>
        <span className="text-[#ABA3A9]">
          {indexLabel} / {totalLabel}
        </span>
      </div>

      <header className="border-b border-[rgba(216,210,211,0.16)] pb-10">
        <p className="font-mono text-xs text-[#ABA3A9]">
          <span className="text-[#D8D2D3]">&gt;_</span> $ cat ~/projects/
          {project.slug}/README.md
        </p>

        <h1 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#EAE5E6] sm:text-5xl">
          {project.title}
        </h1>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-[#D8D2D3]">
          {project.tagline}
        </p>

        <dl className="mt-8 grid gap-6 border-y border-[rgba(216,210,211,0.14)] py-5 sm:grid-cols-3">
          <div>
            <dt className="font-mono text-[11px] text-[#ABA3A9]">CATEGORY</dt>
            <dd className="mt-1 text-sm font-medium text-[#EAE5E6]">
              {project.category}
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] text-[#ABA3A9]">ROLE</dt>
            <dd className="mt-1 text-sm font-medium text-[#EAE5E6]">
              {project.role}
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] text-[#ABA3A9]">STATUS</dt>
            <dd className="mt-1 text-sm font-medium text-[#D8D2D3]">
              {project.status}
            </dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="border border-[rgba(216,210,211,0.18)] bg-[#111014] px-3 py-1 font-mono text-xs text-[#D8D2D3]"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap gap-3">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-[2px] bg-[#800E20] px-5 py-2.5 font-mono text-xs font-semibold tracking-wider text-[#EAE5E6] uppercase transition-colors hover:bg-[#EAE5E6] hover:text-[#070709]"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              <span>
                {project.isPendingRelease
                  ? "Domain (Deployment Pending)"
                  : "Visit Live Project"}
              </span>
            </a>
          ) : null}

          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-[2px] border border-[rgba(216,210,211,0.28)] bg-[#111014] px-5 py-2.5 font-mono text-xs font-medium tracking-wider text-[#EAE5E6] uppercase transition-colors hover:border-[#800E20] hover:text-[#EAE5E6]"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>GitHub Code</span>
            </a>
          ) : null}
        </div>
      </header>

      {project.isPendingRelease ? (
        <div className="mt-8 flex items-start gap-3 border border-dashed border-[rgba(128,14,32,0.45)] bg-[rgba(128,14,32,0.05)] p-5 text-sm text-[#D8D2D3]">
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-[#D8D2D3]"
            aria-hidden="true"
          />
          <div>
            <p className="font-mono text-xs font-semibold text-[#D8D2D3]">
              DOMAIN CONFIGURED · DEPLOYMENT PENDING
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#D8D2D3]">
              Repository verification confirms{" "}
              <code className="text-[#EAE5E6]">CNAME: urochithi.me</code> in{" "}
              <code className="text-[#EAE5E6]">PritamHeree/PritamHeree.github.io</code>,
              while application pages are not yet published. Real screenshots
              and production architecture details will be added once the live
              site ships.
            </p>
          </div>
        </div>
      ) : null}

      {/* Visual Plate + Verified Interactive Architecture Diagram */}
      <Reveal className="mt-8 space-y-8">
        <figure className="overflow-hidden border border-[rgba(216,210,211,0.18)] bg-[#111014]">
          <div className="relative min-h-[285px] w-full overflow-hidden sm:min-h-0 sm:aspect-[16/9] sm:max-h-[460px]">
            {project.screenshot ? (
              <Image
                src={project.screenshot.src}
                alt={project.screenshot.alt}
                fill
                sizes="(max-width: 1024px) 94vw, 1080px"
                className="object-cover object-top"
              />
            ) : (
              <ProjectInterfacePreview slug={project.slug} />
            )}
          </div>
          <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-[rgba(216,210,211,0.12)] px-4 py-2.5 font-mono text-xs text-[#ABA3A9]">
            <span>
              {project.screenshot?.caption ??
                `Interface preview reconstructed from verified public repository modules (${project.title}).`}
            </span>
            <span className="text-[10px] tracking-wider text-[#D8D2D3] uppercase">
              {project.screenshot ? "VERIFIED SCREENSHOT" : "REPO UI PREVIEW"}
            </span>
          </figcaption>
        </figure>

        <ProjectArchitectureDiagram project={project} />
      </Reveal>

      {/* Case Study Narrative */}
      <div className="mt-12 grid gap-10 lg:grid-cols-12">
        <div className="space-y-10 lg:col-span-8">
          <section className="border-t border-[rgba(216,210,211,0.14)] pt-6">
            <h2 className="font-mono text-xs tracking-wider text-[#D8D2D3] uppercase">
              01 // Project Overview
            </h2>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-[#D8D2D3] sm:text-base">
              {project.overview.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
          </section>

          <section className="border-t border-[rgba(216,210,211,0.14)] pt-6">
            <h2 className="font-mono text-xs tracking-wider text-[#D8D2D3] uppercase">
              02 // Problem Statement &amp; Motivation
            </h2>
            <div className="mt-4 space-y-5 text-sm leading-relaxed text-[#D8D2D3] sm:text-base">
              <div>
                <h3 className="font-mono text-xs text-[#ABA3A9]">PROBLEM</h3>
                <p className="mt-1.5 text-[#EAE5E6]">{project.problemStatement}</p>
              </div>
              <div>
                <h3 className="font-mono text-xs text-[#ABA3A9]">MOTIVATION</h3>
                <p className="mt-1.5">{project.motivation}</p>
              </div>
            </div>
          </section>

          <section className="border-t border-[rgba(216,210,211,0.14)] pt-6">
            <h2 className="font-mono text-xs tracking-wider text-[#D8D2D3] uppercase">
              03 // Architecture &amp; Implementation
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#EAE5E6] sm:text-base">
              {project.architecture}
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#D8D2D3]">
              {project.implementation.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="space-y-8 lg:col-span-4">
          <section className="editorial-surface p-6">
            <h2 className="font-mono text-xs tracking-wider text-[#D8D2D3] uppercase">
              Key Features
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#D8D2D3]">
              {project.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1 w-1 shrink-0 bg-[#800E20]" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="editorial-surface p-6">
            <h2 className="font-mono text-xs tracking-wider text-[#ABA3A9] uppercase">
              Technical Challenges
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#D8D2D3]">
              {project.challenges.map((challenge) => (
                <li key={challenge} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1 w-1 shrink-0 bg-[#ABA3A9]" />
                  <span>{challenge}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="editorial-surface p-6">
            <h2 className="font-mono text-xs tracking-wider text-[#D8D2D3] uppercase">
              Results &amp; Outcome
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#D8D2D3]">
              {project.results}
            </p>
          </section>
        </aside>
      </div>
    </article>
  );
}

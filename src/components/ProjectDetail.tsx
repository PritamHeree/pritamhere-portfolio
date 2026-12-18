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
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[rgba(173,179,189,0.16)] pb-4 font-mono text-xs">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-[#B9233D] transition-colors hover:text-[#F0ECEB]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Projects</span>
        </Link>
        <span className="text-[#999096]">
          {indexLabel} / {totalLabel}
        </span>
      </div>

      <header className="border-b border-[rgba(173,179,189,0.16)] pb-10">
        <p className="font-mono text-xs text-[#999096]">
          <span className="text-[#D04A57]">&gt;_</span> $ cat ~/projects/
          {project.slug}/README.md
        </p>

        <h1 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#F0ECEB] sm:text-5xl">
          {project.title}
        </h1>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-[#ADB3BD]">
          {project.tagline}
        </p>

        <dl className="mt-8 grid gap-6 border-y border-[rgba(173,179,189,0.14)] py-5 sm:grid-cols-3">
          <div>
            <dt className="font-mono text-[11px] text-[#999096]">CATEGORY</dt>
            <dd className="mt-1 text-sm font-medium text-[#F0ECEB]">
              {project.category}
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] text-[#999096]">ROLE</dt>
            <dd className="mt-1 text-sm font-medium text-[#F0ECEB]">
              {project.role}
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] text-[#999096]">STATUS</dt>
            <dd className="mt-1 text-sm font-medium text-[#B9233D]">
              {project.status}
            </dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="border border-[rgba(173,179,189,0.18)] bg-[#151116] px-3 py-1 font-mono text-xs text-[#ADB3BD]"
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
              className="inline-flex items-center gap-2 rounded-[2px] bg-[#B9233D] px-5 py-2.5 font-mono text-xs font-semibold tracking-wider text-[#F0ECEB] uppercase transition-colors hover:bg-[#F0ECEB] hover:text-[#08080B]"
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
              className="inline-flex items-center gap-2 rounded-[2px] border border-[rgba(173,179,189,0.28)] bg-[#151116] px-5 py-2.5 font-mono text-xs font-medium tracking-wider text-[#F0ECEB] uppercase transition-colors hover:border-[#B9233D] hover:text-[#B9233D]"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>GitHub Code</span>
            </a>
          ) : null}
        </div>
      </header>

      {project.isPendingRelease ? (
        <div className="mt-8 flex items-start gap-3 border border-dashed border-[rgba(185,35,61,0.45)] bg-[rgba(185,35,61,0.05)] p-5 text-sm text-[#ADB3BD]">
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-[#B9233D]"
            aria-hidden="true"
          />
          <div>
            <p className="font-mono text-xs font-semibold text-[#B9233D]">
              DOMAIN CONFIGURED · DEPLOYMENT PENDING
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#ADB3BD]">
              Repository verification confirms{" "}
              <code className="text-[#F0ECEB]">CNAME: urochithi.me</code> in{" "}
              <code className="text-[#F0ECEB]">PritamHeree/PritamHeree.github.io</code>,
              while application pages are not yet published. Real screenshots
              and production architecture details will be added once the live
              site ships.
            </p>
          </div>
        </div>
      ) : null}

      {/* Visual Plate + Verified Interactive Architecture Diagram */}
      <Reveal className="mt-8 space-y-8">
        <figure className="overflow-hidden border border-[rgba(173,179,189,0.18)] bg-[#151116]">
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
          <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-[rgba(173,179,189,0.12)] px-4 py-2.5 font-mono text-xs text-[#999096]">
            <span>
              {project.screenshot?.caption ??
                `Interface preview reconstructed from verified public repository modules (${project.title}).`}
            </span>
            <span className="text-[10px] tracking-wider text-[#B9233D] uppercase">
              {project.screenshot ? "VERIFIED SCREENSHOT" : "REPO UI PREVIEW"}
            </span>
          </figcaption>
        </figure>

        <ProjectArchitectureDiagram project={project} />
      </Reveal>

      {/* Case Study Narrative */}
      <div className="mt-12 grid gap-10 lg:grid-cols-12">
        <div className="space-y-10 lg:col-span-8">
          <section className="border-t border-[rgba(173,179,189,0.14)] pt-6">
            <h2 className="font-mono text-xs tracking-wider text-[#B9233D] uppercase">
              01 // Project Overview
            </h2>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-[#ADB3BD] sm:text-base">
              {project.overview.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
          </section>

          <section className="border-t border-[rgba(173,179,189,0.14)] pt-6">
            <h2 className="font-mono text-xs tracking-wider text-[#B9233D] uppercase">
              02 // Problem Statement &amp; Motivation
            </h2>
            <div className="mt-4 space-y-5 text-sm leading-relaxed text-[#ADB3BD] sm:text-base">
              <div>
                <h3 className="font-mono text-xs text-[#999096]">PROBLEM</h3>
                <p className="mt-1.5 text-[#F0ECEB]">{project.problemStatement}</p>
              </div>
              <div>
                <h3 className="font-mono text-xs text-[#999096]">MOTIVATION</h3>
                <p className="mt-1.5">{project.motivation}</p>
              </div>
            </div>
          </section>

          <section className="border-t border-[rgba(173,179,189,0.14)] pt-6">
            <h2 className="font-mono text-xs tracking-wider text-[#B9233D] uppercase">
              03 // Architecture &amp; Implementation
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#F0ECEB] sm:text-base">
              {project.architecture}
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#ADB3BD]">
              {project.implementation.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="space-y-8 lg:col-span-4">
          <section className="editorial-surface p-6">
            <h2 className="font-mono text-xs tracking-wider text-[#D04A57] uppercase">
              Key Features
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#ADB3BD]">
              {project.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1 w-1 shrink-0 bg-[#6F1528]" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="editorial-surface p-6">
            <h2 className="font-mono text-xs tracking-wider text-[#999096] uppercase">
              Technical Challenges
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#ADB3BD]">
              {project.challenges.map((challenge) => (
                <li key={challenge} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1 w-1 shrink-0 bg-[#999096]" />
                  <span>{challenge}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="editorial-surface p-6">
            <h2 className="font-mono text-xs tracking-wider text-[#B9233D] uppercase">
              Results &amp; Outcome
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#ADB3BD]">
              {project.results}
            </p>
          </section>
        </aside>
      </div>
    </article>
  );
}

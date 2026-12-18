"use client";

import { useCallback, useEffect, useState, lazy, Suspense, type ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Hero } from "@/components/Hero";
import { ContinueWatching } from "@/components/ContinueWatching";
import { Originals } from "@/components/Originals";
import { TopPicks } from "@/components/TopPicks";
import { Seasons } from "@/components/Seasons";
import { SeriesSkills } from "@/components/SeriesSkills";
import { ResumeSection } from "@/components/ResumeDossier";
import { OpeningSequence } from "@/components/OpeningSequence";
import { ProfileSelector } from "@/components/ProfileSelector";
import { SlotText } from "@/components/SlotText";
import { Reveal } from "@/components/MotionPrimitives";
import { profile } from "@/data/profile";
import type { Project } from "@/data/projects";
import { researchInterests, researchStudies } from "@/data/research";
import { viewerProfiles, type ProfileId, type SectionId } from "@/data/series";
import { useReducedMotionPref } from "@/hooks/useMedia";

const PlayIntro = lazy(() =>
  import("@/components/PlayIntro").then((m) => ({ default: m.PlayIntro }))
);
const ProjectModal = lazy(() =>
  import("@/components/ProjectModal").then((m) => ({ default: m.ProjectModal }))
);
const ResumeModal = lazy(() =>
  import("@/components/ResumeDossier").then((m) => ({ default: m.ResumeModal }))
);

const VIEWER_STORAGE_KEY = "pritam-series-viewer-v1";
const PREMIERE_STORAGE_KEY = "pritam-series-premiere-v1";

/**
 * Interactive "DEBABRATA PRITAM — THE SERIES" homepage client coordinator:
 * - Preserves full SEO/SSR HTML render immediately (never blocks content if JS is skipped)
 * - Offers an optional session-once Premiere sequence + "Who's exploring?" viewer lens
 * - Supports dynamic section reordering, pinned Originals carousel, Highlight Reel modal,
 *   and interactive Resume Dossier viewer.
 */
export function SeriesHomeClient() {
  const reducedMotion = useReducedMotionPref();
  const [overlayStage, setOverlayStage] = useState<
    "none" | "opening" | "profiles"
  >("none");
  const [profileId, setProfileId] = useState<ProfileId>("debabrata");
  const [playIntroOpen, setPlayIntroOpen] = useState(false);
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  // Check session storage safely post-hydration
  useEffect(() => {
    try {
      const savedProfile = window.sessionStorage.getItem(VIEWER_STORAGE_KEY);
      if (viewerProfiles.some((p) => p.id === savedProfile)) {
        window.requestAnimationFrame(() =>
          setProfileId(savedProfile as ProfileId)
        );
      }

      const seenPremiere = window.sessionStorage.getItem(PREMIERE_STORAGE_KEY);
      if (!seenPremiere && !reducedMotion) {
        window.sessionStorage.setItem(PREMIERE_STORAGE_KEY, "1");
        window.requestAnimationFrame(() => setOverlayStage("opening"));
      }
    } catch {
      /* sessionStorage unavailable */
    }
  }, [reducedMotion]);

  // Listen for Replay Premiere or Switch Viewer events from Footer / Navbar
  useEffect(() => {
    const onReplay = () => setOverlayStage("opening");
    const onProfiles = () => setOverlayStage("profiles");
    window.addEventListener("pritam-replay-series", onReplay);
    window.addEventListener("pritam-open-profiles", onProfiles);
    return () => {
      window.removeEventListener("pritam-replay-series", onReplay);
      window.removeEventListener("pritam-open-profiles", onProfiles);
    };
  }, []);

  const pickProfile = useCallback((id: ProfileId) => {
    setProfileId(id);
    try {
      window.sessionStorage.setItem(VIEWER_STORAGE_KEY, id);
    } catch {
      /* storage unavailable */
    }
    setOverlayStage("none");
  }, []);

  const activeViewer =
    viewerProfiles.find((p) => p.id === profileId) ?? viewerProfiles[0];

  const sectionMap: Record<SectionId, ReactNode> = {
    originals: <Originals onOpen={setActiveProject} />,
    about: (
      <Reveal>
        <div className="mx-auto max-w-6xl border-y border-dashed border-[rgba(173,179,189,0.2)] px-5 py-12 sm:px-8 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <div className="relative mb-5 aspect-[16/9] overflow-hidden border border-[rgba(173,179,189,0.18)] bg-[#08080B]">
                <Image
                  src="/images/art/ep-pilot.jpg"
                  alt="Quiet glass-and-slate study desk illuminated by a warm champagne lamp beside rain-streaked twilight windows"
                  fill
                  sizes="(max-width: 1024px) 92vw, 420px"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08080B]/85 via-transparent to-transparent"
                />
                <span className="absolute bottom-2.5 left-3 font-mono text-[10px] tracking-[0.18em] text-[#B9233D] uppercase">
                  CALM IN CHAOS // SANCTUARY MOTIF
                </span>
              </div>
              <p className="font-mono text-[11px] tracking-[0.18em] text-[#B9233D] uppercase">
                The Pilot · Overview
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-semibold text-[#F0ECEB] sm:text-3xl">
                Curiosity first. Structure underneath.
              </h2>
            </div>
            <div className="space-y-4 lg:col-span-7">
              <p className="text-sm leading-relaxed text-[#ADB3BD] sm:text-base">
                {profile.aboutIntro[0]} {profile.aboutIntro[2]}
              </p>
              <div className="flex flex-wrap gap-6 font-mono text-xs">
                <Link
                  href="/about"
                  className="group/slot inline-flex items-center gap-2 text-[#B9233D] hover:text-[#F0ECEB]"
                >
                  <SlotText>Full Biography &amp; Education</SlotText>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/experience"
                  className="group/slot inline-flex items-center gap-2 text-[#999096] hover:text-[#B9233D]"
                >
                  <SlotText>Verified Experience</SlotText>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    ),
    research: (
      <Reveal>
        <div className="mx-auto max-w-6xl border-y border-dashed border-[rgba(173,179,189,0.18)] px-5 py-12 sm:px-8 lg:px-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-2 flex items-center gap-3 font-mono text-[11px] font-semibold tracking-[0.26em] text-[#B9233D] uppercase">
                <span className="h-px w-8 bg-[#B9233D]" aria-hidden="true" />
                <span>Research Agenda · {researchStudies.length} Active Studies</span>
              </p>
              <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[#F0ECEB] sm:text-4xl">
                Research &amp; Exploration
              </h2>
            </div>

            <Link
              href="/research"
              className="group/slot inline-flex items-center gap-2 font-mono text-xs tracking-wider text-[#B9233D] uppercase hover:text-[#F0ECEB]"
            >
              <SlotText>Explore Interactive Graph</SlotText>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-7 grid gap-4 md:grid-cols-2">
            {researchStudies.map((study) => (
              <Link
                key={study.id}
                href="/research"
                data-cursor="view"
                className="group overflow-hidden border border-[rgba(173,179,189,0.18)] bg-[#151116] transition-colors hover:border-[#B9233D]"
              >
                {study.coverImage ? (
                  <div className="relative h-44 w-full overflow-hidden border-b border-[rgba(173,179,189,0.14)] bg-[#08080B]">
                    <Image
                      src={study.coverImage.src}
                      alt={study.coverImage.alt}
                      fill
                      sizes="(max-width: 768px) 92vw, 520px"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#151116] via-transparent to-transparent"
                    />
                    <span className="absolute bottom-2.5 left-4 font-mono text-[10px] tracking-[0.2em] text-[#B9233D] uppercase">
                      {study.domain}
                    </span>
                  </div>
                ) : null}
                <div className="p-5">
                  <h3 className="font-[family-name:var(--font-display)] text-lg font-medium text-[#F0ECEB] transition-colors group-hover:text-[#B9233D]">
                    {study.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#ADB3BD]">
                    {study.researchProblem}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {researchInterests.map((interest) => (
              <Link
                key={interest.id}
                href="/research"
                data-cursor="view"
                className="border border-[rgba(173,179,189,0.16)] bg-[#151116]/90 p-5 transition-colors hover:border-[#B9233D] hover:bg-[#28131B]"
              >
                <span className="font-mono text-[10px] tracking-wider text-[#B9233D] uppercase">
                  {interest.stage}
                </span>
                <h3 className="mt-1.5 font-[family-name:var(--font-display)] text-base font-medium text-[#F0ECEB]">
                  {interest.name}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#ADB3BD]">
                  {interest.focus}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </Reveal>
    ),
    picks: <TopPicks />,
    skills: <SeriesSkills />,
    journey: <Seasons />,
    story: <ResumeSection onOpenModal={() => setResumeOpen(true)} />,
  };

  return (
    <>
      <Hero
        onPlayIntro={() => setPlayIntroOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
        onSwitchProfile={() => setOverlayStage("profiles")}
        viewerName={activeViewer.name}
        viewerProfileId={activeViewer.id}
      />

      <div id="episodes">
        <ContinueWatching order={activeViewer.order} />
      </div>

      {activeViewer.order.map((secId) => (
        <section key={secId} id={secId} className="scroll-mt-20">
          {sectionMap[secId]}
        </section>
      ))}

      {/* Theatrical Premiere Sequence & Viewer Switcher Overlays */}
      <AnimatePresence>
        {overlayStage === "opening" ? (
          <OpeningSequence
            key="opening"
            onDone={() => setOverlayStage("profiles")}
          />
        ) : null}
        {overlayStage === "profiles" ? (
          <ProfileSelector
            key="profiles"
            onPick={pickProfile}
            onClose={() => setOverlayStage("none")}
          />
        ) : null}
      </AnimatePresence>

      {/* Lazy Overlays: Highlight Reel, Shared-Element Project Billboard & Resume Dossier */}
      <Suspense fallback={null}>
        <AnimatePresence>
          {playIntroOpen ? (
            <PlayIntro key="play-intro" onClose={() => setPlayIntroOpen(false)} />
          ) : null}
          {activeProject ? (
            <ProjectModal
              key={`modal-${activeProject.slug}`}
              project={activeProject}
              onClose={() => setActiveProject(null)}
              onSwitch={setActiveProject}
            />
          ) : null}
          {resumeOpen ? (
            <ResumeModal
              key="resume-modal"
              onClose={() => setResumeOpen(false)}
            />
          ) : null}
        </AnimatePresence>
      </Suspense>
    </>
  );
}

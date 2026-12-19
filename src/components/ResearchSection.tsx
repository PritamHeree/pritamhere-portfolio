"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, FlaskConical, Info, Network } from "lucide-react";
import { researchInterests, researchStudies } from "@/data/research";
import { Reveal } from "@/components/MotionPrimitives";
import { Tilt3D } from "@/components/Tilt3D";
import { ResearchConstellationFallback } from "@/components/ResearchConstellation3D";

const ResearchConstellation3D = dynamic(
  () =>
    import("@/components/ResearchConstellation3D").then(
      (mod) => mod.ResearchConstellation3D
    ),
  {
    ssr: false,
    loading: () => <ResearchConstellationFallback activeId="nlp" />,
  }
);

const methodologyNodes = [
  {
    code: "01",
    label: "Problem Framing",
    detail:
      "Define crisp hypotheses, isolate failure boundaries, and state explicit evaluation criteria before training models.",
  },
  {
    code: "02",
    label: "Reproducible Baseline",
    detail:
      "Inspect feature distributions cleanly in Python notebooks before adding parameter or orchestration complexity.",
  },
  {
    code: "03",
    label: "Interpretability & Grounding",
    detail:
      "Trace attribution drivers (XAI) or retrieval citations (RAG) so outputs stay accountable under scrutiny.",
  },
  {
    code: "04",
    label: "Honest Validation",
    detail:
      "Document verified scope, limitations, and unresolved edge cases transparently without overstating results.",
  },
];

export function ResearchSection() {
  const [selectedInterestId, setSelectedInterestId] = useState(
    researchInterests[0].id
  );
  const [activeNodeIdx, setActiveNodeIdx] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const selectedInterest =
    researchInterests.find((i) => i.id === selectedInterestId) ??
    researchInterests[0];
  const activeNode = methodologyNodes[activeNodeIdx] ?? methodologyNodes[0];

  return (
    <div className="space-y-14">
      {/* 1. Core Research Domains + Interactive 3D Knowledge Lattice */}
      <Reveal>
        <section aria-labelledby="research-interests-heading">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs text-[#ABA3A9]">
                <span className="text-[#D8D2D3]">&gt;_</span> $ cat ~/research/interests.json
              </p>
              <h2
                id="research-interests-heading"
                className="mt-2 font-[family-name:var(--font-display)] text-2xl font-semibold text-[#EAE5E6]"
              >
                Core Research Tracks
              </h2>
            </div>
            <span className="font-mono text-xs text-[#D8D2D3]">
              {researchInterests.length} active focus areas · click to focus 3D lattice
            </span>
          </div>

          <div className="mb-6 grid gap-6 border border-[rgba(216,210,211,0.16)] bg-[#070709] p-5 sm:p-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <ResearchConstellation3D activeId={selectedInterest.id} />
            </div>
            <div className="space-y-3 lg:col-span-7">
              <span className="inline-block border border-[rgba(128,14,32,0.4)] bg-[#111014] px-2.5 py-0.5 font-mono text-[10.5px] tracking-wider text-[#D8D2D3] uppercase">
                ACTIVE TRACK // {selectedInterest.stage}
              </span>
              <h3 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-[#EAE5E6]">
                {selectedInterest.name}
              </h3>
              <p className="text-sm leading-relaxed text-[#D8D2D3] sm:text-base">
                {selectedInterest.focus}
              </p>
              <p className="font-mono text-[11px] text-[#ABA3A9]">
                Select any card below to inspect how it bridges foundational ML,
                interpretability, and reliable software engineering.
              </p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {researchInterests.map((interest) => {
              const active = interest.id === selectedInterest.id;
              return (
                <button
                  key={interest.id}
                  type="button"
                  onClick={() => setSelectedInterestId(interest.id)}
                  className={`border p-5 text-left transition-colors ${
                    active
                      ? "border-[#800E20] bg-[#211116]"
                      : "border-[rgba(216,210,211,0.16)] bg-[#111014] hover:border-[#ABA3A9]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                    <span className={active ? "text-[#D8D2D3]" : "text-[#ABA3A9]"}>
                      {interest.stage}
                    </span>
                    <Network
                      className={`h-3.5 w-3.5 ${
                        active ? "text-[#D8D2D3]" : "text-[#ABA3A9]"
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-2 font-[family-name:var(--font-display)] text-base font-medium text-[#EAE5E6]">
                    {interest.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#D8D2D3]">
                    {interest.focus}
                  </p>
                </button>
              );
            })}
          </div>
        </section>
      </Reveal>

      {/* 2. Spatial Research Workflow Connections */}
      <Reveal delay={0.04}>
        <section
          aria-labelledby="research-workflow-heading"
          className="border border-[rgba(216,210,211,0.16)] bg-[#070709] p-6 sm:p-8"
        >
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#ABA3A9]">
            <span id="research-workflow-heading">
              RESEARCH METHODOLOGY // INTERACTIVE GRAPH
            </span>
            <span className="text-[#D8D2D3]">
              select a stage to inspect scientific inquiry flow
            </span>
          </div>

          <div className="grid items-stretch gap-3 md:grid-cols-[minmax(0,1fr)_28px_minmax(0,1fr)_28px_minmax(0,1fr)_28px_minmax(0,1fr)] md:items-center">
            {methodologyNodes.map((node, idx) => {
              const isActive = idx === activeNodeIdx;
              return (
                <div key={node.code} className="contents">
                  <button
                    type="button"
                    onClick={() => setActiveNodeIdx(idx)}
                    onMouseEnter={() => setActiveNodeIdx(idx)}
                    aria-pressed={isActive}
                    className={`border p-4 text-left transition-colors ${
                      isActive
                        ? "border-[#800E20] bg-[#211116]"
                        : "border-[rgba(216,210,211,0.18)] bg-[#111014] hover:border-[#ABA3A9]"
                    }`}
                  >
                    <span className="font-mono text-[10px] text-[#D8D2D3]">
                      {node.code}
                    </span>
                    <p className="mt-1 font-mono text-xs font-medium text-[#EAE5E6]">
                      {node.label}
                    </p>
                  </button>

                  {idx < methodologyNodes.length - 1 ? (
                    <div
                      aria-hidden="true"
                      className="hidden items-center justify-center md:flex"
                    >
                      <svg viewBox="0 0 36 12" className="h-3 w-9" fill="none">
                        <line
                          x1="2"
                          y1="6"
                          x2="34"
                          y2="6"
                          stroke="#ABA3A9"
                          strokeOpacity="0.45"
                          strokeWidth="1.25"
                          strokeDasharray="3 3"
                        />
                        {!prefersReducedMotion ? (
                          <motion.circle
                            cx="4"
                            cy="6"
                            r="1.8"
                            fill="#800E20"
                            animate={{ cx: [4, 32], opacity: [0.3, 1, 0.3] }}
                            transition={{
                              duration: 1.9,
                              repeat: Infinity,
                              delay: idx * 0.4,
                              ease: "easeInOut",
                            }}
                          />
                        ) : null}
                      </svg>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>

          <div className="mt-5 border-t border-[rgba(216,210,211,0.12)] pt-4">
            <p className="font-mono text-[11px] text-[#D8D2D3]">
              NODE {activeNode.code} {"//"} {activeNode.label}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#D8D2D3]">
              {activeNode.detail}
            </p>
          </div>
        </section>
      </Reveal>

      {/* 3. Documented Research Studies & Exploratory Work */}
      <section aria-labelledby="research-studies-heading" className="space-y-6">
        <div className="border-b border-[rgba(216,210,211,0.16)] pb-4">
          <p className="font-mono text-xs text-[#ABA3A9]">
            <span className="text-[#D8D2D3]">&gt;_</span> $ cat ~/research/studies.json
          </p>
          <h2
            id="research-studies-heading"
            className="mt-2 font-[family-name:var(--font-display)] text-2xl font-semibold text-[#EAE5E6]"
          >
            Exploratory Research &amp; Technical Investigations
          </h2>
        </div>

        <div className="space-y-8">
          {researchStudies.map((study) => (
            <Tilt3D key={study.id} maxTilt={3}>
              <article className="editorial-surface overflow-hidden">
                {study.coverImage ? (
                  <figure className="relative border-b border-[rgba(216,210,211,0.16)] bg-[#070709]">
                    <div className="relative h-48 w-full sm:h-64">
                      <Image
                        src={study.coverImage.src}
                        alt={study.coverImage.alt}
                        fill
                        sizes="(max-width: 1024px) 94vw, 1080px"
                        className="object-cover"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111014] via-transparent to-transparent"
                      />
                    </div>
                    <figcaption className="flex flex-wrap items-center justify-between gap-2 px-6 py-2.5 font-mono text-[11px] text-[#ABA3A9] sm:px-8">
                      <span>{study.coverImage.caption}</span>
                      <span className="text-[10px] tracking-wider text-[#D8D2D3] uppercase">
                        CONCEPT VISUAL PLATE
                      </span>
                    </figcaption>
                  </figure>
                ) : null}

                <div className="p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[rgba(216,210,211,0.14)] pb-5">
                    <div>
                      <div className="inline-flex items-center gap-2 font-mono text-xs text-[#D8D2D3]">
                        <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{study.domain}</span>
                      </div>
                      <h3 className="mt-2 font-[family-name:var(--font-display)] text-xl font-semibold text-[#EAE5E6] sm:text-2xl">
                        {study.title}
                      </h3>
                    </div>

                    <span className="border border-[rgba(128,14,32,0.45)] bg-[#111014] px-3 py-1 font-mono text-[11px] text-[#D8D2D3]">
                      {study.currentStatus}
                    </span>
                  </div>

                  <dl className="mt-6 grid gap-6 md:grid-cols-2">
                    <div>
                      <dt className="font-mono text-[11px] tracking-wider text-[#ABA3A9] uppercase">
                        Research Problem
                      </dt>
                      <dd className="mt-1.5 text-sm leading-relaxed text-[#D8D2D3]">
                        {study.researchProblem}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[11px] tracking-wider text-[#ABA3A9] uppercase">
                        Motivation
                      </dt>
                      <dd className="mt-1.5 text-sm leading-relaxed text-[#D8D2D3]">
                        {study.motivation}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[11px] tracking-wider text-[#ABA3A9] uppercase">
                        Methodology
                      </dt>
                      <dd className="mt-1.5 text-sm leading-relaxed text-[#D8D2D3]">
                        {study.methodology}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[11px] tracking-wider text-[#ABA3A9] uppercase">
                        My Contribution
                      </dt>
                      <dd className="mt-1.5 text-sm leading-relaxed text-[#D8D2D3]">
                        {study.contribution}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[rgba(216,210,211,0.12)] pt-5">
                    <div className="flex flex-wrap gap-2">
                      {study.modelsOrTools.map((tool) => (
                        <span
                          key={tool}
                          className="border border-[rgba(216,210,211,0.18)] bg-[#111014] px-2.5 py-0.5 font-mono text-[11px] text-[#D8D2D3]"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>

                    {study.link ? (
                      <a
                        href={study.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-xs text-[#D8D2D3] hover:text-[#EAE5E6]"
                      >
                        <span>{study.linkLabel ?? "View Reference"}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            </Tilt3D>
          ))}
        </div>

        {/* Honest Academic & Candidate Milestone Disclosure */}
        <div className="flex items-start gap-3 border border-dashed border-[rgba(216,210,211,0.22)] bg-[#070709]/90 p-5 font-mono text-xs text-[#ABA3A9]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#D8D2D3]" aria-hidden="true" />
          <p className="leading-relaxed">
            Exploratory coursework studies are labeled transparently alongside open
            code repositories. Verified external conference entries and formal
            publications will be added with citation links inside{" "}
            <code className="text-[#EAE5E6]">src/data/research.ts</code>.
          </p>
        </div>
      </section>
    </div>
  );
}

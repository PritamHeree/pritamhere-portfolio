"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, FlaskConical, Info, Network } from "lucide-react";
import { researchInterests, researchStudies } from "@/data/research";
import { Reveal } from "@/components/MotionPrimitives";
import { Tilt3D } from "@/components/Tilt3D";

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
      {/* 1. Core Research Domains */}
      <Reveal>
        <section aria-labelledby="research-interests-heading">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs text-[#9FB3BF]">
                <span className="text-[#9CB39E]">&gt;_</span> $ cat ~/research/interests.json
              </p>
              <h2
                id="research-interests-heading"
                className="mt-2 font-[family-name:var(--font-display)] text-2xl font-semibold text-[#E9E8E0]"
              >
                Core Research Tracks
              </h2>
            </div>
            <span className="font-mono text-xs text-[#D5B68E]">
              {researchInterests.length} active focus areas
            </span>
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
                      ? "border-[#D5B68E] bg-[#202B31]"
                      : "border-[rgba(197,203,201,0.16)] bg-[#151B20] hover:border-[#829AA8]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                    <span className={active ? "text-[#D5B68E]" : "text-[#9FB3BF]"}>
                      {interest.stage}
                    </span>
                    <Network
                      className={`h-3.5 w-3.5 ${
                        active ? "text-[#D5B68E]" : "text-[#829AA8]"
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-2 font-[family-name:var(--font-display)] text-base font-medium text-[#E9E8E0]">
                    {interest.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#C5CBC9]">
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
          className="border border-[rgba(197,203,201,0.16)] bg-[#11171B] p-6 sm:p-8"
        >
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#9FB3BF]">
            <span id="research-workflow-heading">
              RESEARCH METHODOLOGY // INTERACTIVE GRAPH
            </span>
            <span className="text-[#9CB39E]">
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
                        ? "border-[#D5B68E] bg-[#202B31]"
                        : "border-[rgba(197,203,201,0.18)] bg-[#151B20] hover:border-[#829AA8]"
                    }`}
                  >
                    <span className="font-mono text-[10px] text-[#D5B68E]">
                      {node.code}
                    </span>
                    <p className="mt-1 font-mono text-xs font-medium text-[#E9E8E0]">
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
                          stroke="#829AA8"
                          strokeOpacity="0.45"
                          strokeWidth="1.25"
                          strokeDasharray="3 3"
                        />
                        {!prefersReducedMotion ? (
                          <motion.circle
                            cx="4"
                            cy="6"
                            r="1.8"
                            fill="#D5B68E"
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

          <div className="mt-5 border-t border-[rgba(197,203,201,0.12)] pt-4">
            <p className="font-mono text-[11px] text-[#D5B68E]">
              NODE {activeNode.code} {"//"} {activeNode.label}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#C5CBC9]">
              {activeNode.detail}
            </p>
          </div>
        </section>
      </Reveal>

      {/* 3. Documented Research Studies & Exploratory Work */}
      <section aria-labelledby="research-studies-heading" className="space-y-6">
        <div className="border-b border-[rgba(197,203,201,0.16)] pb-4">
          <p className="font-mono text-xs text-[#9FB3BF]">
            <span className="text-[#9CB39E]">&gt;_</span> $ cat ~/research/studies.json
          </p>
          <h2
            id="research-studies-heading"
            className="mt-2 font-[family-name:var(--font-display)] text-2xl font-semibold text-[#E9E8E0]"
          >
            Exploratory Research &amp; Technical Investigations
          </h2>
        </div>

        <div className="space-y-8">
          {researchStudies.map((study) => (
            <Tilt3D key={study.id} maxTilt={3}>
              <article className="editorial-surface p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[rgba(197,203,201,0.14)] pb-5">
                  <div>
                    <div className="inline-flex items-center gap-2 font-mono text-xs text-[#D5B68E]">
                      <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{study.domain}</span>
                    </div>
                    <h3 className="mt-2 font-[family-name:var(--font-display)] text-xl font-semibold text-[#E9E8E0] sm:text-2xl">
                      {study.title}
                    </h3>
                  </div>

                  <span className="border border-[rgba(120,143,123,0.45)] bg-[#151B20] px-3 py-1 font-mono text-[11px] text-[#C5CBC9]">
                    {study.currentStatus}
                  </span>
                </div>

                <dl className="mt-6 grid gap-6 md:grid-cols-2">
                  <div>
                    <dt className="font-mono text-[11px] tracking-wider text-[#9FB3BF] uppercase">
                      Research Problem
                    </dt>
                    <dd className="mt-1.5 text-sm leading-relaxed text-[#C5CBC9]">
                      {study.researchProblem}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] tracking-wider text-[#9FB3BF] uppercase">
                      Motivation
                    </dt>
                    <dd className="mt-1.5 text-sm leading-relaxed text-[#C5CBC9]">
                      {study.motivation}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] tracking-wider text-[#9FB3BF] uppercase">
                      Methodology
                    </dt>
                    <dd className="mt-1.5 text-sm leading-relaxed text-[#C5CBC9]">
                      {study.methodology}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] tracking-wider text-[#9FB3BF] uppercase">
                      My Contribution
                    </dt>
                    <dd className="mt-1.5 text-sm leading-relaxed text-[#C5CBC9]">
                      {study.contribution}
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[rgba(197,203,201,0.12)] pt-5">
                  <div className="flex flex-wrap gap-2">
                    {study.modelsOrTools.map((tool) => (
                      <span
                        key={tool}
                        className="border border-[rgba(197,203,201,0.18)] bg-[#151B20] px-2.5 py-0.5 font-mono text-[11px] text-[#C5CBC9]"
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
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-[#D5B68E] hover:text-[#E9E8E0]"
                    >
                      <span>{study.linkLabel ?? "View Reference"}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </article>
            </Tilt3D>
          ))}
        </div>

        {/* Honest Academic & Candidate Milestone Disclosure */}
        <div className="flex items-start gap-3 border border-dashed border-[rgba(197,203,201,0.22)] bg-[#11171B]/90 p-5 font-mono text-xs text-[#9FB3BF]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#D5B68E]" aria-hidden="true" />
          <p className="leading-relaxed">
            No unpublished coursework study is presented as a peer-reviewed or
            accepted conference paper. Verified external conference entries
            (such as candidate milestones once confirmed with full citation
            links) will be added cleanly via{" "}
            <code className="text-[#E9E8E0]">src/data/research.ts</code>.
          </p>
        </div>
      </section>
    </div>
  );
}

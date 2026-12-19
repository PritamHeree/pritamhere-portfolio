"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { skillCategories } from "@/data/skills";
import { skillEvidence } from "@/data/series";
import { SkillLogo } from "@/components/SkillLogo";
import { Tilt3D } from "@/components/Tilt3D";

const HUES = ["#B5122B", "#ABA3A9", "#800E20", "#D8D2D3", "#B5122B"];
const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Interactive Skill Universe with Genre Tabs, official brand/domain SVG logos,
 * 3D perspective depth, and click/hover "Where it's used" evidence.
 */
export function SeriesSkills() {
  const [catIndex, setCatIndex] = useState(0);
  const category = skillCategories[catIndex] ?? skillCategories[0];
  const hue = HUES[catIndex % HUES.length];

  return (
    <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 lg:px-10">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 flex items-center gap-3 font-mono text-[11px] font-semibold tracking-[0.26em] text-[#B5122B] uppercase">
            <span className="h-px w-8 bg-[#B5122B]" aria-hidden="true" />
            <span>Genres · Interactive Stack</span>
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[#EAE5E6] sm:text-4xl">
            My Skill Universe
          </h2>
        </div>

        <p className="max-w-xs text-xs leading-relaxed text-[#ABA3A9] sm:text-sm">
          Hover or tap any skill card to inspect its verified trace across real
          projects and coursework.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[270px_minmax(0,1fr)] lg:gap-12">
        {/* Left Genre Rail */}
        <div
          role="tablist"
          aria-label="Skill genres"
          className="rail -mx-5 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:flex-col lg:gap-1.5 lg:overflow-visible lg:px-0"
        >
          {skillCategories.map((c, i) => {
            const active = i === catIndex;
            return (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCatIndex(i)}
                className={`group relative shrink-0 px-4 py-3 text-left transition ${
                  active
                    ? "text-[#EAE5E6]"
                    : "text-[#ABA3A9] hover:text-[#EAE5E6]"
                }`}
              >
                {active ? (
                  <motion.span
                    layoutId="skill-genre-bg"
                    className="absolute inset-0 border border-[rgba(181,18,43,0.4)] bg-[#211116]"
                    transition={{ duration: 0.35, ease: EASE }}
                  />
                ) : null}
                {active ? (
                  <span
                    aria-hidden="true"
                    className="absolute top-2 bottom-2 left-0 hidden w-[3px] lg:block"
                    style={{ background: HUES[i % HUES.length] }}
                  />
                ) : null}
                <span className="relative block font-cinema text-2xl leading-none tracking-wide">
                  {c.title}
                </span>
                <span className="relative mt-1 hidden font-mono text-[11px] text-[#ABA3A9] lg:block">
                  {c.items.length} verified tools &amp; concepts
                </span>
              </button>
            );
          })}
        </div>

        {/* Right Interactive Skill Grid */}
        <div className="min-h-[300px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: EASE }}
            >
              <p className="mb-5 text-sm leading-relaxed text-[#D8D2D3]">
                <span className="font-mono font-semibold text-[#B5122B]">
                  {category.title}
                </span>{" "}
                — {category.description}
              </p>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-3">
                {category.items.map((item) => (
                  <SkillTile key={item} name={item} hue={hue} />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function SkillTile({ name, hue }: { name: string; hue: string }) {
  const [open, setOpen] = useState(false);
  const evidence =
    skillEvidence[name] ??
    "Verified part of my engineering environment and academic coursework.";

  return (
    <Tilt3D maxTilt={6} className="h-full">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        aria-expanded={open}
        className={`group flex h-full min-h-[132px] w-full flex-col justify-between border p-4 text-left transition-colors duration-200 ${
          open
            ? "border-[#B5122B] bg-[#211116]"
            : "border-[rgba(216,210,211,0.16)] bg-[#111014] hover:border-[#ABA3A9]"
        }`}
      >
        <div className="flex w-full items-start justify-between gap-3">
          <span
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[4px] border border-white/15 bg-[#070709] p-1.5 shadow-inner transition-transform duration-300 group-hover:scale-105"
            style={{
              boxShadow: open ? `0 0 18px -6px ${hue}88` : undefined,
            }}
            aria-hidden="true"
          >
            <SkillLogo name={name} className="h-7 w-7" />
          </span>
          <span className="font-mono text-[10px] tracking-wider text-[#ABA3A9]">
            {open ? "EVIDENCE" : "+ TRACE"}
          </span>
        </div>

        <div className="mt-3.5">
          <p className="font-[family-name:var(--font-display)] text-base font-medium text-[#EAE5E6] group-hover:text-[#B5122B] transition-colors">
            {name}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-[#D8D2D3]">
            {evidence}
          </p>
        </div>
      </button>
    </Tilt3D>
  );
}

"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { skillCategories } from "@/data/skills";
import { skillEvidence } from "@/data/series";

const HUES = ["#D5B68E", "#829AA8", "#788F7B", "#C5CBC9", "#D5B68E"];
const EASE = [0.22, 1, 0.36, 1] as const;

function monogram(name: string): string {
  const clean = name.replace(/[^a-zA-Z0-9#+/]/g, " ").trim();
  const words = clean.split(/\s+/);
  if (words.length >= 2) {
    return `${words[0][0]}${words[1][0]}`.toUpperCase();
  }
  return clean.slice(0, 2).toUpperCase();
}

/**
 * Interactive Skill Universe with Genre Tabs and click/hover "Where it's used" evidence.
 */
export function SeriesSkills() {
  const [catIndex, setCatIndex] = useState(0);
  const category = skillCategories[catIndex] ?? skillCategories[0];
  const hue = HUES[catIndex % HUES.length];

  return (
    <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 lg:px-10">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 flex items-center gap-3 font-mono text-[11px] font-semibold tracking-[0.26em] text-[#D5B68E] uppercase">
            <span className="h-px w-8 bg-[#D5B68E]" aria-hidden="true" />
            <span>Genres · Interactive Stack</span>
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[#E9E8E0] sm:text-4xl">
            My Skill Universe
          </h2>
        </div>

        <p className="max-w-xs text-xs leading-relaxed text-[#9FB3BF] sm:text-sm">
          Hover or tap any skill card to inspect where it appears across real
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
                    ? "text-[#E9E8E0]"
                    : "text-[#9FB3BF] hover:text-[#E9E8E0]"
                }`}
              >
                {active ? (
                  <motion.span
                    layoutId="skill-genre-bg"
                    className="absolute inset-0 border border-[rgba(213,182,142,0.4)] bg-[#202B31]"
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
                <span className="relative mt-1 hidden font-mono text-[11px] text-[#9FB3BF] lg:block">
                  {c.items.length} verified items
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
              <p className="mb-5 text-sm leading-relaxed text-[#C5CBC9]">
                <span className="font-mono font-semibold text-[#D5B68E]">
                  {category.title}
                </span>{" "}
                — {category.description}
              </p>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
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
    <button
      type="button"
      onClick={() => setOpen((o) => !o)}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      aria-expanded={open}
      className={`group flex min-h-[126px] flex-col justify-between border p-4 text-left transition-all duration-200 hover:-translate-y-1 ${
        open
          ? "border-[#D5B68E] bg-[#202B31]"
          : "border-[rgba(197,203,201,0.16)] bg-[#151B20] hover:border-[#829AA8]"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <span
          className="font-cinema flex h-10 w-10 shrink-0 items-center justify-center border border-white/15 text-lg"
          style={{
            backgroundColor: `${hue}18`,
            color: hue,
          }}
          aria-hidden="true"
        >
          {monogram(name)}
        </span>
        <span className="font-mono text-[10px] text-[#9FB3BF]">
          {open ? "EVIDENCE" : "+ TRACE"}
        </span>
      </div>

      <div className="mt-3">
        <p className="font-[family-name:var(--font-display)] text-base font-medium text-[#E9E8E0]">
          {name}
        </p>
        <p className="mt-1 text-xs leading-relaxed text-[#C5CBC9]">
          {evidence}
        </p>
      </div>
    </button>
  );
}

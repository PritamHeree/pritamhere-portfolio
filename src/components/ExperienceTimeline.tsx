"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import {
  experienceItems,
  professionalExperienceEmptyNote,
  type ExperienceCategory,
} from "@/data/experience";

const tabs: Array<"All" | ExperienceCategory> = [
  "All",
  ...Array.from(new Set(experienceItems.map((item) => item.category))),
];

/**
 * Full-width 2-column vertical chronological timeline distinct from card grids.
 */
export function ExperienceTimeline() {
  const [activeTab, setActiveTab] = useState<"All" | ExperienceCategory>("All");

  const visibleItems =
    activeTab === "All"
      ? experienceItems
      : experienceItems.filter((item) => item.category === activeTab);

  return (
    <section aria-labelledby="timeline-heading" className="py-4">
      <div className="mb-8 flex flex-col justify-between gap-4 border-y border-[rgba(173,179,189,0.14)] py-4 sm:flex-row sm:items-center">
        <div className="font-mono text-xs text-[#999096]">
          <span className="text-[#D04A57]">$</span> cat ~/experience/
          <span className="text-[#B9233D]">
            {activeTab.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.json
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Filter experience categories"
          className="flex flex-wrap gap-2"
        >
          {tabs.map((tab) => {
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab)}
                className={`border px-3 py-1.5 font-mono text-xs transition-colors ${
                  active
                    ? "border-[#B9233D] bg-[#28131B] text-[#B9233D]"
                    : "border-[rgba(173,179,189,0.16)] bg-[#151116] text-[#ADB3BD] hover:border-[#999096] hover:text-[#F0ECEB]"
                }`}
              >
                {active ? `> ${tab}` : tab}
              </button>
            );
          })}
        </div>
      </div>

      <h2 id="timeline-heading" className="sr-only">
        Chronological Timeline
      </h2>

      {visibleItems.length > 0 ? (
        <div className="divide-y divide-[rgba(173,179,189,0.14)] border-b border-[rgba(173,179,189,0.14)]">
          {visibleItems.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className="grid gap-6 py-8 lg:grid-cols-12"
            >
              {/* Left Period & Category Column */}
              <div className="space-y-2 lg:col-span-4">
                <span className="font-mono text-xs tracking-wider text-[#D04A57] uppercase">
                  {item.category}
                </span>
                <p className="flex items-center gap-2 font-mono text-xs text-[#B9233D]">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{item.period}</span>
                </p>
                <p className="flex items-center gap-1.5 font-mono text-xs text-[#999096]">
                  <MapPin className="h-3 w-3" aria-hidden="true" />
                  <span>{item.location}</span>
                </p>
              </div>

              {/* Right Narrative Column */}
              <div className="border-l border-[rgba(173,179,189,0.18)] pl-6 lg:col-span-8">
                <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[#F0ECEB]">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#ADB3BD]">
                  {item.organization}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[#ADB3BD]">
                  {item.summary}
                </p>

                <ul className="mt-4 space-y-2 text-sm text-[#ADB3BD]">
                  {item.highlights.map((hl) => (
                    <li key={hl} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1 w-1 shrink-0 bg-[#B9233D]" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-[rgba(173,179,189,0.18)] bg-[#151116] px-2.5 py-0.5 font-mono text-[11px] text-[#ADB3BD]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      ) : (
        <div className="editorial-surface p-10 text-center">
          <Briefcase
            className="mx-auto h-6 w-6 text-[#999096]"
            aria-hidden="true"
          />
          <h3 className="mt-3 font-[family-name:var(--font-display)] text-lg font-semibold text-[#F0ECEB]">
            {professionalExperienceEmptyNote.title}
          </h3>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-[#ADB3BD]">
            {professionalExperienceEmptyNote.description}
          </p>
        </div>
      )}
    </section>
  );
}

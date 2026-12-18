"use client";

import { useState } from "react";
import Image from "next/image";
import { Award, Calendar, ExternalLink, Trophy, Users } from "lucide-react";
import {
  achievementCategories,
  achievements,
  type AchievementCategory,
} from "@/data/achievements";
import { profile } from "@/data/profile";
import { Tilt3D } from "@/components/Tilt3D";

export function Hackathons() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | AchievementCategory
  >("All");

  const filtered =
    selectedCategory === "All"
      ? achievements
      : achievements.filter((item) => item.category === selectedCategory);

  if (achievements.length === 0) {
    return (
      <div className="space-y-8">
        <Tilt3D maxTilt={4}>
          <div className="editorial-surface overflow-hidden">
            <div className="grid lg:grid-cols-12">
              <div className="relative aspect-[16/10] border-b border-[rgba(197,203,201,0.16)] bg-[#11171B] lg:col-span-4 lg:aspect-auto lg:border-r lg:border-b-0">
                <Image
                  src="/images/art/ep-picks.jpg"
                  alt="Floating dark-slate and brushed-brass gallery plaques above an obsidian plinth representing verified competition milestones"
                  fill
                  sizes="(max-width: 1024px) 92vw, 380px"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#11171B]/90 via-transparent to-transparent"
                />
                <span className="absolute bottom-3 left-4 font-mono text-[10px] tracking-[0.2em] text-[#D5B68E] uppercase">
                  COMPETITION ARCHIVE
                </span>
              </div>

              <div className="grid gap-8 p-7 sm:p-10 lg:col-span-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <div className="inline-flex items-center gap-2 font-mono text-xs text-[#D5B68E]">
                    <Trophy className="h-4 w-4" aria-hidden="true" />
                    <span>PUBLIC PROFILES // VERIFIED RECORDS</span>
                  </div>
                  <h2 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-semibold text-[#E9E8E0]">
                    Competitions, Notebooks &amp; Verified Profiles
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#C5CBC9]">
                    Competition participations, datathon submissions, and
                    verified certificates are cataloged chronologically as their
                    public evidence links are finalized. Active ML notebooks and
                    codebases can be inspected directly below.
                  </p>
                </div>

                <div className="grid gap-3 lg:col-span-5">
                  {[...profile.researchProfiles, profile.socials[0]].map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-3 border border-[rgba(197,203,201,0.18)] bg-[#151B20] px-4 py-3 font-mono text-xs text-[#E9E8E0] transition-colors hover:border-[#D5B68E] hover:text-[#D5B68E]"
                    >
                      <span className="min-w-0">
                        <span className="flex items-center gap-2 whitespace-nowrap">
                          <Award
                            className="h-3.5 w-3.5 shrink-0 text-[#788F7B]"
                            aria-hidden="true"
                          />
                          <span>{item.label}</span>
                        </span>
                        <span className="mt-1 block truncate pl-[22px] text-[11px] text-[#9FB3BF] group-hover:text-[#D5B68E]/80">
                          {item.handle}
                        </span>
                      </span>
                      <ExternalLink
                        className="h-3.5 w-3.5 shrink-0 text-[#9FB3BF] group-hover:text-[#D5B68E]"
                        aria-hidden="true"
                      />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Tilt3D>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      <div className="flex flex-col justify-between gap-4 border-y border-[rgba(197,203,201,0.14)] py-4">
        <div className="font-mono text-xs text-[#9FB3BF]">
          <span className="text-[#9CB39E]">$</span> cat ~/achievements/
          <span className="text-[#D5B68E]">
            {selectedCategory.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.json
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Filter achievement categories"
          className="flex flex-wrap gap-2"
        >
          {(["All", ...achievementCategories] as const).map((cat) => {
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
                    ? "border-[#D5B68E] bg-[#202B31] text-[#D5B68E]"
                    : "border-[rgba(197,203,201,0.16)] bg-[#151B20] text-[#C5CBC9] hover:border-[#829AA8] hover:text-[#E9E8E0]"
                }`}
              >
                {active ? `> ${cat}` : cat}
              </button>
            );
          })}
        </div>
      </div>

      <div className="divide-y divide-[rgba(197,203,201,0.14)] border-b border-[rgba(197,203,201,0.14)]">
        {filtered.map((entry) => (
          <article key={entry.id} className="grid gap-6 py-7 lg:grid-cols-12">
            <div className="space-y-1.5 lg:col-span-4">
              <span className="font-mono text-xs text-[#9FB3BF]">
                {entry.category}
              </span>
              <p className="inline-flex items-center gap-1.5 font-mono text-xs text-[#D5B68E]">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{entry.year}</span>
              </p>
              <p className="font-mono text-xs text-[#9CB39E]">
                Result: {entry.verifiedResult}
              </p>
            </div>

            <div className="lg:col-span-8">
              <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[#E9E8E0]">
                {entry.eventName}
              </h2>
              <p className="mt-1 font-mono text-xs text-[#9FB3BF]">
                Organizer: {entry.organizer} · Role: {entry.role}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#C5CBC9]">
                {entry.summary}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-4 font-mono text-xs">
                {entry.teamInfo ? (
                  <span className="inline-flex items-center gap-1.5 text-[#9FB3BF]">
                    <Users className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{entry.teamInfo}</span>
                  </span>
                ) : null}
                {entry.link ? (
                  <a
                    href={entry.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#D5B68E] hover:underline"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{entry.linkLabel ?? "View Certificate / Link"}</span>
                  </a>
                ) : null}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

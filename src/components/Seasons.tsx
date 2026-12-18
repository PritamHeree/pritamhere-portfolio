"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { seriesSeasons } from "@/data/series";
import { GoldenHourArtwork, PosterBackdrop } from "@/components/Poster";
import { Tilt3D } from "@/components/Tilt3D";
import { RailButtons } from "@/components/Rail";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Streaming Seasons & Episodes timeline grounded in verified AIUB and GitHub history.
 */
export function Seasons() {
  const [active, setActive] = useState(seriesSeasons.length - 1);
  const season = seriesSeasons[active] ?? seriesSeasons[0];
  const rail = useRef<HTMLDivElement>(null);

  return (
    <div className="py-10">
      <div className="mx-auto mb-8 flex max-w-6xl flex-wrap items-end justify-between gap-4 px-5 sm:px-8 lg:px-10">
        <div>
          <p className="mb-2 flex items-center gap-3 font-mono text-[11px] font-semibold tracking-[0.26em] text-[#B9233D] uppercase">
            <span className="h-px w-8 bg-[#B9233D]" aria-hidden="true" />
            <span>{seriesSeasons.length} Seasons</span>
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[#F0ECEB] sm:text-4xl">
            My Journey · Seasons &amp; Episodes
          </h2>
        </div>

        <p className="max-w-xs text-xs leading-relaxed text-[#999096] sm:text-sm">
          Academic milestones and public builds organized chronologically — select
          a season to inspect its episodes.
        </p>
      </div>

      {/* Season Selector Pills */}
      <div
        className="rail mx-auto mb-8 flex max-w-6xl gap-2 overflow-x-auto px-5 sm:px-8 lg:px-10"
        role="tablist"
        aria-label="Journey seasons"
      >
        {seriesSeasons.map((s, i) => (
          <button
            key={s.number}
            type="button"
            role="tab"
            aria-selected={i === active}
            onClick={() => {
              setActive(i);
              rail.current?.scrollTo({ left: 0, behavior: "smooth" });
            }}
            className={`relative shrink-0 rounded-full px-4 py-2.5 text-left transition ${
              i === active ? "text-[#151116]" : "text-[#ADB3BD] hover:text-[#F0ECEB]"
            }`}
          >
            {i === active ? (
              <motion.span
                layoutId="season-pill"
                className="absolute inset-0 rounded-full bg-[#B9233D]"
                transition={{ duration: 0.35, ease: EASE }}
              />
            ) : null}
            <span className="relative block font-mono text-[10px] font-bold tracking-[0.2em] uppercase">
              Season {String(s.number).padStart(2, "0")}
            </span>
            <span className="relative block font-[family-name:var(--font-display)] text-sm font-semibold whitespace-nowrap">
              {s.title}
            </span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={season.number}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -24 }}
          transition={{ duration: 0.38, ease: EASE }}
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
            <div className="mb-2 flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <h3 className="font-cinema text-4xl tracking-wide text-[#F0ECEB] sm:text-5xl">
                <span className="text-outline mr-3">
                  S{String(season.number).padStart(2, "0")}
                </span>
                {season.title}
              </h3>
              <span className="font-mono text-xs text-[#999096]">
                {season.period} · {season.episodes.length}{" "}
                {season.episodes.length === 1 ? "Episode" : "Episodes"}
              </span>
            </div>
            <p className="max-w-3xl text-sm leading-relaxed text-[#ADB3BD]">
              {season.synopsis}
            </p>
          </div>

          <div className="group/rail relative mt-4">
            <div
              ref={rail}
              className="rail mx-auto flex max-w-6xl snap-x snap-mandatory gap-4 overflow-x-auto px-5 py-6 sm:px-8 lg:px-10"
            >
              {season.episodes.map((ep) => {
                const [sCode, eCode] = ep.code.split(" ");
                return (
                  <div
                    key={ep.code}
                    className="w-[78vw] shrink-0 snap-start sm:w-[46vw] md:w-[36vw] lg:w-[320px]"
                  >
                    <Tilt3D maxTilt={5} className="h-full">
                      <article className="group flex h-full flex-col overflow-hidden border border-[rgba(173,179,189,0.18)] bg-[#151116] transition-colors hover:border-[#B9233D]">
                        <div className="relative aspect-video overflow-hidden">
                          <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105">
                            <PosterBackdrop
                              palette={ep.palette}
                              imageSrc={ep.imageSrc}
                            >
                              {!ep.imageSrc ? <GoldenHourArtwork /> : null}
                              <span className="font-cinema absolute right-3 -bottom-5 text-[6.5rem] leading-none text-white/[0.12]">
                                {eCode}
                              </span>
                            </PosterBackdrop>
                          </div>

                          <div className="relative z-10 flex h-full flex-col justify-between p-4">
                            <div className="flex items-center gap-2 font-mono text-[10px] font-bold tracking-[0.18em]">
                              <span className="bg-[#08080B]/80 px-2 py-0.5 text-[#B9233D]">
                                {sCode}
                              </span>
                              <span className="text-[#F0ECEB]/85">
                                EPISODE {eCode.replace("E", "")}
                              </span>
                            </div>

                            <h4 className="font-cinema text-3xl leading-none tracking-wide text-[#F0ECEB]">
                              {ep.title}
                            </h4>
                          </div>
                        </div>

                        <div className="flex flex-1 flex-col justify-between p-5">
                          <div>
                            <p className="font-mono text-[11px] font-medium text-[#B9233D]">
                              {ep.runtime}
                            </p>
                            <p className="mt-2.5 text-sm leading-relaxed text-[#ADB3BD]">
                              {ep.description}
                            </p>
                          </div>

                          <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[rgba(173,179,189,0.12)] pt-4">
                            {ep.tags.map((t) => (
                              <span
                                key={t}
                                className="border border-white/15 bg-[#08080B] px-2 py-0.5 font-mono text-[10.5px] text-[#ADB3BD]"
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>
                      </article>
                    </Tilt3D>
                  </div>
                );
              })}
            </div>

            <RailButtons rail={rail} />
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

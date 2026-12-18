"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { topPicks } from "@/data/series";
import { GoldenHourArtwork, PosterBackdrop } from "@/components/Poster";
import { RailButtons } from "@/components/Rail";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Curated Highlights row with giant outlined Bebas Neue numerals overlapping tilted poster cards.
 */
export function TopPicks() {
  const rail = useRef<HTMLDivElement>(null);

  return (
    <div className="py-10">
      <div className="mx-auto mb-6 flex max-w-6xl flex-wrap items-end justify-between gap-4 px-5 sm:px-8 lg:px-10">
        <div>
          <p className="mb-2 flex items-center gap-3 font-mono text-[11px] font-semibold tracking-[0.26em] text-[#D5B68E] uppercase">
            <span className="h-px w-8 bg-[#D5B68E]" aria-hidden="true" />
            <span>Curated · From Verified Repositories &amp; Research</span>
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[#E9E8E0] sm:text-4xl">
            Debabrata&apos;s Top Picks
          </h2>
        </div>
      </div>

      <div className="group/rail relative">
        <div
          ref={rail}
          className="rail mx-auto flex max-w-6xl snap-x snap-mandatory gap-4 overflow-x-auto px-5 py-6 sm:px-8 lg:px-10"
          data-cursor="drag"
        >
          {topPicks.map((pick, i) => (
            <motion.div
              key={pick.title}
              className="group relative flex h-[250px] shrink-0 snap-start items-end sm:h-[285px]"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, delay: Math.min(i, 4) * 0.05, ease: EASE }}
            >
              <span
                aria-hidden="true"
                className="text-outline font-cinema -mr-5 select-none leading-[0.76] transition duration-300 group-hover:[-webkit-text-stroke-color:rgba(213,182,142,0.85)] sm:-mr-6"
                style={{ fontSize: "clamp(9.5rem, 20vw, 15rem)" }}
              >
                {i + 1}
              </span>

              <Link
                href={pick.href}
                data-cursor="view"
                className="relative z-10 h-[86%] w-[155px] overflow-hidden border border-[rgba(197,203,201,0.18)] shadow-[-12px_0_30px_rgba(0,0,0,0.65)] transition duration-300 group-hover:-translate-y-2 group-hover:border-[#D5B68E] sm:w-[180px]"
              >
                <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105">
                  <PosterBackdrop palette={pick.palette} imageSrc={pick.imageSrc}>
                    {!pick.imageSrc ? <GoldenHourArtwork /> : null}
                  </PosterBackdrop>
                </div>
                <div className="relative z-10 flex h-full flex-col justify-between p-3.5">
                  <span className="font-mono text-[9px] font-bold tracking-[0.22em] text-[#D5B68E] uppercase">
                    {pick.label}
                  </span>
                  <div>
                    <p className="font-cinema text-[1.8rem] leading-[0.92] tracking-wide text-[#E9E8E0]">
                      {pick.title}
                    </p>
                    <p className="mt-1.5 text-[11px] leading-snug text-[#C5CBC9]">
                      {pick.detail}
                    </p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <RailButtons rail={rail} />
      </div>
    </div>
  );
}

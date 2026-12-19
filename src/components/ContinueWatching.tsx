"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { sectionMeta, type SectionId } from "@/data/series";
import { useFinePointer } from "@/hooks/useMedia";
import { useSectionProgress } from "@/hooks/sectionProgress";
import { useSmoothScroll } from "@/hooks/smoothScroll";
import { PosterBackdrop } from "@/components/Poster";
import { RailButtons } from "@/components/Rail";

const EASE = [0.22, 1, 0.36, 1] as const;

const GLYPHS: Record<SectionId, string> = {
  originals: "01",
  about: "02",
  research: "03",
  picks: "04",
  skills: "05",
  journey: "06",
  story: "07",
};

/**
 * Interactive episode row with live viewport progress bars and neighbor push hover.
 */
export function ContinueWatching({ order }: { order: SectionId[] }) {
  const { scrollTo } = useSmoothScroll();
  const progress = useSectionProgress();
  const fine = useFinePointer();
  const [hovered, setHovered] = useState<number | null>(null);
  const rail = useRef<HTMLDivElement>(null);

  return (
    <section
      aria-labelledby="continue-heading"
      className="relative z-10 pb-10 sm:pb-14"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="mb-3 flex items-end justify-between gap-4">
          <h2
            id="continue-heading"
            className="font-[family-name:var(--font-display)] text-lg font-semibold tracking-tight text-[#EAE5E6] sm:text-2xl"
          >
            Continue Watching · Episodes
          </h2>
          <span className="hidden font-mono text-[11px] text-[#ABA3A9] sm:block">
            Progress tracks sections explored so far
          </span>
        </div>
      </div>

      <div className="group/rail relative">
        <div
          ref={rail}
          className="rail mx-auto flex max-w-6xl snap-x snap-mandatory gap-3.5 overflow-x-auto px-5 py-6 sm:gap-4 sm:px-8 lg:px-10"
          data-cursor={fine ? undefined : "drag"}
        >
          {order.map((id, i) => {
            const meta = sectionMeta[id];
            const ratio = progress[id] ?? 0;
            const shift =
              fine && hovered !== null && hovered !== i
                ? i < hovered
                  ? -10
                  : 10
                : 0;

            return (
              <motion.button
                key={id}
                type="button"
                data-cursor="play"
                onClick={() => scrollTo(`#${id}`)}
                onHoverStart={() => setHovered(i)}
                onHoverEnd={() => setHovered(null)}
                onFocus={() => setHovered(i)}
                onBlur={() => setHovered(null)}
                className="group relative aspect-video w-[68vw] shrink-0 snap-start text-left sm:w-[40vw] md:w-[29vw] lg:w-[215px]"
                animate={{
                  x: shift,
                  scale: fine && hovered === i ? 1.06 : 1,
                  zIndex: hovered === i ? 10 : 1,
                }}
                transition={{ duration: 0.38, ease: EASE }}
              >
                <div className="relative h-full w-full overflow-hidden border border-[rgba(216,210,211,0.18)] transition duration-300 group-hover:border-[#B5122B]">
                  <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">
                    <PosterBackdrop
                      palette={meta.palette}
                      imageSrc={meta.imageSrc}
                    >
                      <span className="font-cinema absolute -top-4 right-2 text-[6.5rem] leading-none text-white/[0.12]">
                        {GLYPHS[id]}
                      </span>
                    </PosterBackdrop>
                  </div>

                  <div className="relative z-10 flex h-full flex-col justify-end p-3.5">
                    <span className="font-mono text-[9.5px] font-bold tracking-[0.22em] text-[#B5122B] uppercase">
                      Episode {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="mt-0.5 font-cinema text-2xl leading-none tracking-wide text-[#EAE5E6] transition-transform duration-300 group-hover:-translate-y-0.5">
                      {meta.card}
                    </span>
                    <span className="mt-1 font-mono text-[10.5px] text-[#D8D2D3]">
                      {meta.meta}
                    </span>
                  </div>

                  <span className="absolute top-2.5 right-2.5 flex h-7 w-7 items-center justify-center rounded-full border border-white/35 bg-[#070709]/75 text-[10px] text-[#EAE5E6] transition group-hover:border-[#B5122B] group-hover:bg-[#B5122B] group-hover:text-[#EAE5E6]">
                    ▶
                  </span>
                </div>

                {/* Live Watch Progress Track */}
                <div className="mt-2 h-[3px] w-full overflow-hidden bg-white/15">
                  <motion.div
                    className="h-full origin-left bg-[#B5122B]"
                    animate={{ scaleX: Math.max(0.06, ratio) }}
                    transition={{ duration: 0.45 }}
                  />
                </div>
              </motion.button>
            );
          })}
        </div>

        <RailButtons rail={rail} />
      </div>
    </section>
  );
}

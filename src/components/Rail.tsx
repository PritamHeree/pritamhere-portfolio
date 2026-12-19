"use client";

import type { RefObject } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

/**
 * Desktop left/right scroll buttons for horizontal Showcase / Episode / Top Picks rails.
 */
export function RailButtons({
  rail,
}: {
  rail: RefObject<HTMLDivElement | null>;
}) {
  const scrollByAmount = (direction: -1 | 1) => {
    const el = rail.current;
    if (!el) return;
    const distance = Math.max(260, Math.round(el.clientWidth * 0.65));
    el.scrollBy({ left: direction * distance, behavior: "smooth" });
  };

  return (
    <div className="pointer-events-none absolute inset-y-0 right-4 left-4 z-20 hidden items-center justify-between lg:flex">
      <button
        type="button"
        onClick={() => scrollByAmount(-1)}
        aria-label="Scroll rail left"
        className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(216,210,211,0.22)] bg-[#070709]/90 text-[#EAE5E6] opacity-0 shadow-lg backdrop-blur transition-opacity duration-200 group-hover/rail:opacity-100 hover:border-[#800E20] hover:text-[#EAE5E6]"
      >
        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={() => scrollByAmount(1)}
        aria-label="Scroll rail right"
        className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(216,210,211,0.22)] bg-[#070709]/90 text-[#EAE5E6] opacity-0 shadow-lg backdrop-blur transition-opacity duration-200 group-hover/rail:opacity-100 hover:border-[#800E20] hover:text-[#EAE5E6]"
      >
        <ChevronRight className="h-5 w-5" aria-hidden="true" />
      </button>
    </div>
  );
}

"use client";

import type { ReactNode } from "react";

interface SlotTextProps {
  children: ReactNode;
  className?: string;
}

/**
 * Kinetic vertical slot-roll hover label (inspired by editorial developer nav links).
 * Respects prefers-reduced-motion cleanly via Tailwind `motion-reduce:`.
 */
export function SlotText({ children, className = "" }: SlotTextProps) {
  return (
    <span
      className={`group/slot relative inline-flex h-[1.25em] shrink-0 overflow-hidden align-middle leading-[1.25em] whitespace-nowrap ${className}`}
    >
      <span className="block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/slot:-translate-y-full motion-reduce:transition-none motion-reduce:group-hover/slot:translate-y-0">
        {children}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-full block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/slot:-translate-y-full motion-reduce:hidden"
      >
        {children}
      </span>
    </span>
  );
}

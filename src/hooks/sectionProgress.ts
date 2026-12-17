"use client";

import { useSyncExternalStore } from "react";
import type { SectionId } from "@/data/series";

type ProgressMap = Partial<Record<SectionId, number>>;

let snapshot: ProgressMap = {};
const listeners = new Set<() => void>();
let initialized = false;

const SECTION_IDS: SectionId[] = [
  "about",
  "originals",
  "research",
  "picks",
  "skills",
  "journey",
  "story",
];

function computeProgress(): ProgressMap {
  if (typeof window === "undefined") return snapshot;
  const vh = window.innerHeight || 900;
  const next: ProgressMap = { ...snapshot };

  for (const id of SECTION_IDS) {
    const el = document.getElementById(id);
    if (!el) continue;
    const rect = el.getBoundingClientRect();
    if (rect.height <= 0) continue;
    const ratio = Math.min(1, Math.max(0, (vh - rect.top) / (rect.height + vh * 0.45)));
    next[id] = Math.max(next[id] ?? 0, ratio);
  }
  return next;
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  if (!initialized && typeof window !== "undefined") {
    initialized = true;
    const onScroll = () => {
      snapshot = computeProgress();
      listeners.forEach((l) => l());
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    window.requestAnimationFrame(onScroll);
  }
  return () => {
    listeners.delete(cb);
  };
}

const SERVER_SNAPSHOT: ProgressMap = {};

export function useSectionProgress(): ProgressMap {
  return useSyncExternalStore(
    subscribe,
    () => snapshot,
    () => SERVER_SNAPSHOT
  );
}

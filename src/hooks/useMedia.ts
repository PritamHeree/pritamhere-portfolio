"use client";

import { useEffect, useState } from "react";

export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia(query);
    const update = () => setMatches(mql.matches);
    const raf = window.requestAnimationFrame(update);
    mql.addEventListener("change", update);
    return () => {
      window.cancelAnimationFrame(raf);
      mql.removeEventListener("change", update);
    };
  }, [query]);

  return matches;
}

export function useFinePointer(): boolean {
  return useMediaQuery("(pointer: fine)");
}

export function useDesktop(): boolean {
  return useMediaQuery("(min-width: 1024px)");
}

export function useReducedMotionPref(): boolean {
  return useMediaQuery("(prefers-reduced-motion: reduce)");
}

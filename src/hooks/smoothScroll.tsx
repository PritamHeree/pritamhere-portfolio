"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type ReactNode,
} from "react";
import Lenis from "lenis";
import { useReducedMotionPref } from "@/hooks/useMedia";

interface ScrollContextValue {
  scrollTo: (
    target: string | number | HTMLElement,
    options?: { offset?: number }
  ) => void;
  lock: () => void;
  unlock: () => void;
}

const ScrollContext = createContext<ScrollContextValue>({
  scrollTo: () => {},
  lock: () => {},
  unlock: () => {},
});

export function useSmoothScroll() {
  return useContext(ScrollContext);
}

export function useScrollLock(locked: boolean) {
  const { lock, unlock } = useSmoothScroll();
  useEffect(() => {
    if (!locked) return;
    lock();
    return unlock;
  }, [locked, lock, unlock]);
}

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const reduced = useReducedMotionPref();
  const lenisRef = useRef<Lenis | null>(null);
  const lockCountRef = useRef(0);

  useEffect(() => {
    if (reduced || window.matchMedia("(pointer: coarse)").matches) {
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      duration: 1.12,
      easing: (t) => 1 - Math.pow(1 - t, 4),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = window.requestAnimationFrame(loop);
    };
    raf = window.requestAnimationFrame(loop);

    return () => {
      window.cancelAnimationFrame(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reduced]);

  const scrollTo = useCallback(
    (
      target: string | number | HTMLElement,
      options?: { offset?: number }
    ) => {
      if (lenisRef.current && !reduced) {
        lenisRef.current.scrollTo(target, {
          offset: options?.offset ?? -68,
        });
        return;
      }

      if (typeof target === "number") {
        window.scrollTo({ top: target, behavior: "auto" });
      } else if (typeof target === "string") {
        const el = document.querySelector(target);
        el?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
      } else {
        target.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
      }
    },
    [reduced]
  );

  const lock = useCallback(() => {
    lockCountRef.current += 1;
    document.body.style.overflow = "hidden";
    lenisRef.current?.stop();
  }, []);

  const unlock = useCallback(() => {
    lockCountRef.current = Math.max(0, lockCountRef.current - 1);
    if (lockCountRef.current === 0) {
      document.body.style.overflow = "";
      lenisRef.current?.start();
    }
  }, []);

  return (
    <ScrollContext.Provider value={{ scrollTo, lock, unlock }}>
      {children}
    </ScrollContext.Provider>
  );
}

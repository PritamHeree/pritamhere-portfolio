"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

type CursorMode = "default" | "interactive" | "play" | "view" | "drag" | "link" | "close";

const LABELS: Partial<Record<CursorMode, string>> = {
  play: "PLAY",
  view: "VIEW",
  drag: "SCROLL",
  link: "↗",
  close: "CLOSE",
};

/**
 * Contextual desktop custom cursor (fine pointer only; automatically disabled on touch
 * devices and under prefers-reduced-motion). Surfaces refined action badges on hover.
 */
export function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const ringX = useSpring(rawX, { stiffness: 320, damping: 28 });
  const ringY = useSpring(rawY, { stiffness: 320, damping: 28 });

  useEffect(() => {
    if (prefersReducedMotion) return;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) return;

    const onMove = (e: PointerEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const customEl = target?.closest("[data-cursor]") as HTMLElement | null;
      const cursorType = customEl?.dataset.cursor as CursorMode | undefined;
      if (cursorType && LABELS[cursorType]) {
        setMode(cursorType);
        return;
      }

      const isInteractive = Boolean(
        target?.closest("a, button, input, textarea, select, [role='tab']")
      );
      setMode(isInteractive ? "interactive" : "default");
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [prefersReducedMotion, rawX, rawY]);

  if (prefersReducedMotion || !visible) return null;

  const badge = LABELS[mode];
  const isAction = mode !== "default";

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[195]">
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          scale: badge ? 1.9 : isAction ? 1.5 : 1,
          borderColor: isAction
            ? "rgba(213, 182, 142, 0.85)"
            : "rgba(130, 154, 168, 0.45)",
          backgroundColor: badge ? "rgba(21, 27, 32, 0.9)" : "rgba(0,0,0,0)",
        }}
        transition={{ duration: 0.16 }}
        className="-mt-4 -ml-4 flex h-8 w-8 items-center justify-center rounded-full border"
      >
        {badge ? (
          <span className="font-mono text-[6px] font-bold tracking-wider text-[#D5B68E]">
            {badge}
          </span>
        ) : null}
      </motion.div>

      {!badge ? (
        <motion.div
          style={{ x: rawX, y: rawY }}
          animate={{ scale: isAction ? 0.6 : 1 }}
          transition={{ duration: 0.12 }}
          className="-mt-1 -ml-1 h-2 w-2 rounded-full bg-[#D5B68E]/85"
        />
      ) : null}
    </div>
  );
}

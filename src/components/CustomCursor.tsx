"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

/**
 * Minimal desktop custom cursor (fine pointer only; automatically disabled on touch
 * devices and under prefers-reduced-motion). Keeps native pointer behavior 100% intact.
 */
export function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);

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
      const isInteractive = Boolean(
        target?.closest("a, button, input, textarea, select, [role='tab']")
      );
      setInteractive(isInteractive);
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

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[95]">
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          scale: interactive ? 1.55 : 1,
          borderColor: interactive
            ? "rgba(214, 182, 140, 0.72)"
            : "rgba(137, 157, 169, 0.42)",
        }}
        transition={{ duration: 0.16 }}
        className="-mt-3.5 -ml-3.5 h-7 w-7 rounded-full border"
      />
      <motion.div
        style={{ x: rawX, y: rawY }}
        animate={{
          scale: interactive ? 0.6 : 1,
        }}
        transition={{ duration: 0.12 }}
        className="-mt-1 -ml-1 h-2 w-2 rounded-full bg-[#D6B68C]/85"
      />
    </div>
  );
}

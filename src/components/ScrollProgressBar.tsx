"use client";

import { motion, useScroll, useReducedMotion, useSpring } from "framer-motion";

/**
 * Subtle top hairline scroll progress indicator across the entire site.
 */
export function ScrollProgressBar() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  if (prefersReducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed top-0 right-0 left-0 z-[70] h-[2px] origin-left bg-gradient-to-r from-[#829AA8] via-[#D5B68E] to-[#788F7B]"
    />
  );
}

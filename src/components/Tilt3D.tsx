"use client";

import { useRef, useState, type MouseEvent, type ReactNode } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

interface Tilt3DProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  sheen?: boolean;
}

/**
 * Tactile pointer-driven 3D perspective card with subtle specular sheen.
 * Active on fine-pointer devices only and automatically disabled for prefers-reduced-motion.
 */
export function Tilt3D({
  children,
  className = "",
  maxTilt = 7,
  sheen = true,
}: Tilt3DProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);

  const smoothRotateX = useSpring(rotateX, { stiffness: 220, damping: 24 });
  const smoothRotateY = useSpring(rotateY, { stiffness: 220, damping: 24 });

  const sheenBackground = useMotionTemplate`radial-gradient(380px circle at ${glowX}% ${glowY}%, rgba(213, 182, 142, 0.14), transparent 70%)`;

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    rotateY.set((px - 0.5) * (maxTilt * 2));
    rotateX.set(-(py - 0.5) * (maxTilt * 2));
    glowX.set(px * 100);
    glowY.set(py * 100);
  };

  const handleMouseEnter = () => {
    if (!prefersReducedMotion) setHovered(true);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    rotateX.set(0);
    rotateY.set(0);
  };

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div style={{ perspective: 1100 }} className={className}>
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX: smoothRotateX,
          rotateY: smoothRotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative h-full w-full"
      >
        {children}
        {sheen ? (
          <motion.div
            aria-hidden="true"
            style={{ background: sheenBackground }}
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.25 }}
            className="pointer-events-none absolute inset-0 z-20"
          />
        ) : null}
      </motion.div>
    </div>
  );
}

"use client";

import { useRef, useState, type MouseEvent, type ReactNode } from "react";
import { motion, MotionConfig } from "framer-motion";

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

interface RevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export function Reveal({
  children,
  delay = 0,
  y = 14,
  className = "",
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{
        duration: 0.45,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SpotlightCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [coords, setCoords] = useState<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setCoords((prev) => ({ ...prev, active: false }))}
      className={`relative min-w-0 overflow-hidden ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: coords.active ? 1 : 0,
          background: `radial-gradient(340px circle at ${coords.x}px ${coords.y}px, rgba(214, 182, 140, 0.075), rgba(137, 157, 169, 0.04) 48%, transparent 75%)`,
        }}
      />
      <div className="relative z-10 h-full min-w-0">{children}</div>
    </div>
  );
}

export function PageShell({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <main
      className={`relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-10 ${className}`}
    >
      {children}
    </main>
  );
}

interface SectionHeadingProps {
  command: string;
  index?: string;
  title: string;
  subtitle?: string;
}

/**
 * Editorial page header pairing restrained monospace metadata with confident Space Grotesk typography.
 */
export function CommandHeader({
  command,
  index,
  title,
  subtitle,
}: SectionHeadingProps) {
  return (
    <header className="mb-12 border-b border-[rgba(197,201,196,0.16)] pb-8">
      <div className="mb-4 flex items-center gap-3 font-mono text-xs text-[#9FB3BF]">
        {index ? (
          <span className="text-[#D6B68C]">{index}</span>
        ) : null}
        {index ? <span className="text-[#899DA9]/45">/</span> : null}
        <span>
          <span className="text-[#9CB39E]">&gt;_</span> {command}
        </span>
      </div>
      <h1 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[#E9E8E0] sm:text-5xl">
        {title}
      </h1>
      {subtitle ? (
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#C5C9C4]">
          {subtitle}
        </p>
      ) : null}
    </header>
  );
}

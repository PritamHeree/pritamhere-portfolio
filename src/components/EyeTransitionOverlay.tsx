"use client";

import { motion } from "framer-motion";

interface EyeTransitionOverlayProps {
  /** Brief cinematic single-eye transition duration in seconds (default 0.3s, safe & crisp). */
  duration?: number;
}

/**
 * Brief single-eye crimson aperture transition:
 * One oversized centered glowing crimson iris on pure obsidian black,
 * evolving smoothly from 1 blade into 3 balanced rotating blades as it reveals the next screen.
 * Safe 0.25–0.32s duration (no rapid strobe flashes), pointer-events-none so it never traps clicks.
 */
export function EyeTransitionOverlay({
  duration = 0.3,
}: EyeTransitionOverlayProps) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 1, 1, 0] }}
      transition={{ duration, times: [0, 0.16, 0.72, 1], ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none fixed inset-0 z-[140] flex items-center justify-center bg-[#040406]"
    >
      {/* Radial crimson aura */}
      <motion.div
        initial={{ scale: 0.7, opacity: 0.3 }}
        animate={{ scale: [0.7, 1.08, 1.45], opacity: [0.3, 0.78, 0] }}
        transition={{ duration, ease: [0.22, 1, 0.36, 1] }}
        className="absolute h-[52vmin] w-[52vmin] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(211,41,67,0.48) 0%, rgba(128,14,32,0.28) 45%, rgba(7,7,9,0) 75%)",
        }}
      />

      {/* Single rotating crimson iris evolving 1 blade -> 3 blades */}
      <motion.svg
        viewBox="0 0 220 220"
        initial={{ scale: 0.72, rotate: -70 }}
        animate={{ scale: [0.72, 1.02, 1.24], rotate: [-70, 35, 110] }}
        transition={{ duration, ease: [0.22, 1, 0.36, 1] }}
        className="relative h-[min(58vw,58vh,360px)] w-[min(58vw,58vh,360px)] drop-shadow-[0_0_46px_rgba(181,18,43,0.65)]"
        fill="none"
      >
        <defs>
          <radialGradient id="single-eye-iris" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#D32943" stopOpacity="1" />
            <stop offset="56%" stopColor="#B5122B" stopOpacity="1" />
            <stop offset="86%" stopColor="#800E20" stopOpacity="1" />
            <stop offset="100%" stopColor="#3D1019" stopOpacity="1" />
          </radialGradient>
        </defs>

        {/* Outer obsidian halo & iris disc */}
        <circle cx="110" cy="110" r="96" fill="url(#single-eye-iris)" stroke="#070709" strokeWidth="6" />
        <circle cx="110" cy="110" r="82" fill="none" stroke="#070709" strokeOpacity="0.6" strokeWidth="2.4" />
        <circle
          cx="110"
          cy="110"
          r="64"
          fill="none"
          stroke="#070709"
          strokeOpacity="0.72"
          strokeWidth="2.2"
        />

        {/* Blade 1 visible immediately (1-blade stage) */}
        <path
          d="M 110 26 C 134 48, 134 86, 110 96 C 92 78, 92 48, 110 26 Z"
          fill="#070709"
        />

        {/* Blades 2 & 3 emerge mid-rotation (evolving iris) */}
        {[120, 240].map((deg) => (
          <motion.path
            key={deg}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.15, 1, 1] }}
            transition={{ duration, times: [0, 0.28, 0.56, 1] }}
            d="M 110 26 C 134 48, 134 86, 110 96 C 92 78, 92 48, 110 26 Z"
            fill="#070709"
            transform={`rotate(${deg} 110 110)`}
          />
        ))}

        {/* Pupil + specular catchlights */}
        <circle cx="110" cy="110" r="20" fill="#070709" />
        <circle cx="110" cy="110" r="6" fill="#D32943" fillOpacity="0.78" />
        <circle cx="136" cy="78" r="7.5" fill="#EAE5E6" fillOpacity="0.88" />
        <circle cx="84" cy="140" r="3.4" fill="#D8D2D3" fillOpacity="0.45" />
      </motion.svg>
    </motion.div>
  );
}

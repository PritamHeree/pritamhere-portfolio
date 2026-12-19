"use client";

import { motion } from "framer-motion";

interface EyeTransitionOverlayProps {
  /**
   * "flash": the brief pre-landing single-eye accent (100–250ms).
   * "portal": the single-eye iris expansion from the opening into the persona page (1.2–2.0s).
   */
  variant?: "flash" | "portal";
  /** Duration in seconds. Portal callers should stay inside 1.2–2.0s. */
  duration?: number;
}

const EASE = [0.22, 1, 0.36, 1] as const;

/** Original single-eye close-up used by the portal transition. */
function PortalEye() {
  return (
    <svg
      viewBox="0 0 400 220"
      className="h-auto w-full overflow-visible drop-shadow-[0_0_44px_rgba(181,18,43,0.5)]"
      fill="none"
    >
      <defs>
        <clipPath id="portal-eye-shape">
          <path d="M 14 110 C 78 28 322 28 386 110 C 322 192 78 192 14 110 Z" />
        </clipPath>
        <linearGradient id="portal-sclera" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#B9ACAE" />
          <stop offset="42%" stopColor="#EFE8E6" />
          <stop offset="100%" stopColor="#726367" />
        </linearGradient>
        <radialGradient id="portal-iris" cx="48%" cy="44%" r="58%">
          <stop offset="0%" stopColor="#F04A63" />
          <stop offset="28%" stopColor="#D32943" />
          <stop offset="60%" stopColor="#B5122B" />
          <stop offset="84%" stopColor="#750F1F" />
          <stop offset="100%" stopColor="#1C070C" />
        </radialGradient>
        <linearGradient id="portal-lid-shade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#070709" stopOpacity="0.76" />
          <stop offset="58%" stopColor="#070709" stopOpacity="0" />
        </linearGradient>
      </defs>

      <g clipPath="url(#portal-eye-shape)">
        <rect x="0" y="0" width="400" height="220" fill="url(#portal-sclera)" />
        <rect x="0" y="0" width="400" height="120" fill="url(#portal-lid-shade)" />

        <circle cx="200" cy="110" r="78" fill="#16080c" />
        <circle cx="200" cy="110" r="76" fill="url(#portal-iris)" stroke="#070709" strokeWidth="4" />
        <circle cx="200" cy="110" r="60" stroke="#070709" strokeOpacity="0.52" strokeWidth="2" />
        <circle
          cx="200"
          cy="110"
          r="49"
          stroke="#F0ECEB"
          strokeOpacity="0.2"
          strokeWidth="1.2"
          strokeDasharray="8 6"
        />

        {[0, 120, 240].map((deg) => (
          <g key={deg} transform={`rotate(${deg} 200 110)`}>
            <circle cx="200" cy="47" r="13" fill="#070709" />
            <path
              d="M 210 39 C 232 51 226 79 202 87 C 214 69 204 52 191 46 Z"
              fill="#070709"
            />
          </g>
        ))}

        <circle cx="200" cy="110" r="17" fill="#070709" />
        <circle cx="200" cy="110" r="5.5" fill="#D32943" fillOpacity="0.75" />
        <path
          d="M 146 74 A 58 58 0 0 1 190 54"
          stroke="#F0ECEB"
          strokeOpacity="0.72"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <circle cx="234" cy="82" r="5.5" fill="#F0ECEB" fillOpacity="0.9" />
        <circle cx="170" cy="148" r="2.4" fill="#D8D2D3" fillOpacity="0.45" />
      </g>

      <path
        d="M 14 110 C 78 28 322 28 386 110"
        stroke="#F0ECEB"
        strokeOpacity="0.58"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M 14 110 C 78 192 322 192 386 110"
        stroke="#B7A9AC"
        strokeOpacity="0.3"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Flash({ duration }: { duration: number }) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 1, 1, 0] }}
      transition={{ duration, times: [0, 0.2, 0.58, 1], ease: EASE }}
      className="pointer-events-none fixed inset-0 z-[140] flex items-center justify-center overflow-hidden bg-[#040406]"
    >
      <motion.div
        initial={{ scale: 0.58, rotate: -18 }}
        animate={{ scale: [0.58, 1.04, 1.42], rotate: [-18, 12, 38] }}
        transition={{ duration, ease: EASE }}
        className="relative flex h-[min(56vw,56vh,360px)] w-[min(56vw,56vh,360px)] items-center justify-center rounded-full"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, #E53A53 0%, #B5122B 28%, #800E20 56%, #3D1019 80%, #070709 100%)",
          boxShadow: "0 0 80px rgba(181,18,43,0.5)",
        }}
      >
        {[0, 120, 240].map((deg) => (
          <span
            key={deg}
            aria-hidden="true"
            className="absolute top-[10%] left-1/2 h-[34%] w-[16%] rounded-full bg-[#070709]"
            style={{ transform: `translateX(-50%) rotate(${deg}deg)`, transformOrigin: "50% 118%" }}
          />
        ))}
        <span className="absolute h-[12%] w-[12%] rounded-full bg-[#070709]" />
      </motion.div>
    </motion.div>
  );
}

export function EyeTransitionOverlay({
  variant = "portal",
  duration = 1.5,
}: EyeTransitionOverlayProps) {
  if (variant === "flash") return <Flash duration={duration} />;

  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.18 }}
      className="pointer-events-none fixed inset-0 z-[140] flex items-center justify-center overflow-hidden bg-[#050306]"
    >
      {/* Iris disc: starts at eye scale, then expands to fill the entire viewport */}
      <motion.div
        className="absolute top-1/2 left-1/2 aspect-square w-[min(56vmin,340px)] rounded-full"
        style={{
          x: "-50%",
          y: "-50%",
          background:
            "radial-gradient(circle at 50% 46%, #E53A53 0%, #B5122B 28%, #800E20 52%, #3D1019 76%, #1A0A0F 100%)",
          boxShadow: "0 0 120px rgba(181,18,43,0.55), inset 0 0 80px rgba(7,7,9,0.5)",
        }}
        initial={{ scale: 0.16, opacity: 0 }}
        animate={{
          scale: [0.16, 0.16, 0.94, 1.06, 14],
          opacity: [0, 0, 0.95, 1, 1],
        }}
        transition={{
          duration,
          times: [0, 0.25, 0.39, 0.5, 1],
          ease: EASE,
        }}
      />

      {/* Single-eye close-up opens vertically, holds, then dissolves into its iris */}
      <motion.div
        className="relative z-10 w-[min(76vw,560px)]"
        style={{ transformOrigin: "50% 50%" }}
        initial={{ scaleY: 0.07, opacity: 0 }}
        animate={{
          scaleY: [0.07, 1, 1, 0.35],
          opacity: [0, 1, 1, 0],
        }}
        transition={{
          duration,
          times: [0, 0.2, 0.48, 0.68],
          ease: EASE,
        }}
      >
        <PortalEye />
      </motion.div>

      {/* Faint outer focusing rings travel outward with the expansion */}
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="pointer-events-none absolute top-1/2 left-1/2 aspect-square rounded-full border border-[#D32943]"
          style={{ width: "min(56vmin,340px)", x: "-50%", y: "-50%" }}
          initial={{ scale: 0.2, opacity: 0 }}
          animate={{ scale: [0.2, 1.1, 6 + i * 2.2], opacity: [0, 0.38, 0] }}
          transition={{
            duration,
            times: [0, 0.42, 1],
            delay: i * 0.08,
            ease: EASE,
          }}
        />
      ))}
    </motion.div>
  );
}

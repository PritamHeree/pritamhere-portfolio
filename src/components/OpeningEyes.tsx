"use client";

import { useEffect, useRef } from "react";

interface OpeningEyesProps {
  /** Whether to skip animation and render settled open eyes (reduced-motion). */
  reducedMotion?: boolean;
  /** Callback invoked when eyes finish opening & blinking (~2.2s). */
  onSequenceReady?: () => void;
}

/**
 * Large original sculptural pair of closed -> opening -> blinking crimson eyes
 * built with smooth requestAnimationFrame-driven SVG Bezier eyelids.
 * Zero React re-renders per frame; clean disposal on unmount.
 */
export function OpeningEyes({
  reducedMotion = false,
  onSequenceReady,
}: OpeningEyesProps) {
  const upperL = useRef<SVGPathElement | null>(null);
  const lowerL = useRef<SVGPathElement | null>(null);
  const clipL = useRef<SVGPathElement | null>(null);
  const upperR = useRef<SVGPathElement | null>(null);
  const lowerR = useRef<SVGPathElement | null>(null);
  const clipR = useRef<SVGPathElement | null>(null);
  const triadL = useRef<SVGGElement | null>(null);
  const triadR = useRef<SVGGElement | null>(null);
  const irisGlowL = useRef<SVGCircleElement | null>(null);
  const irisGlowR = useRef<SVGCircleElement | null>(null);
  const ambientGlow = useRef<HTMLDivElement | null>(null);
  const readyFired = useRef(false);

  useEffect(() => {
    const applyState = (openness: number, rotDeg: number, glowAmt: number) => {
      // Sculpted almond eyelid coordinates (each eye socket viewBox: 0 0 220 96, center y=48)
      const upY = 48 - openness * 37; // Closed: 48 (flat seam), Open: 11 (arched lid)
      const loY = 48 + openness * 34; // Closed: 48 (flat seam), Open: 82 (soft curve)

      // Slight expressive asymmetry (outer corner slightly raised)
      const dUpper = `M 14 52 C 58 ${upY.toFixed(2)}, 154 ${(upY - 3).toFixed(2)}, 206 43`;
      const dLower = `M 14 52 C 62 ${loY.toFixed(2)}, 156 ${(loY - 2).toFixed(2)}, 206 43`;
      const dClip = `${dUpper} C 156 ${(loY - 2).toFixed(2)}, 62 ${loY.toFixed(2)}, 14 52 Z`;

      if (upperL.current) upperL.current.setAttribute("d", dUpper);
      if (lowerL.current) lowerL.current.setAttribute("d", dLower);
      if (clipL.current) clipL.current.setAttribute("d", dClip);

      // Right eye mirrors left eye horizontally around x=110
      if (upperR.current) upperR.current.setAttribute("d", dUpper);
      if (lowerR.current) lowerR.current.setAttribute("d", dLower);
      if (clipR.current) clipR.current.setAttribute("d", dClip);

      const rot = `rotate(${rotDeg.toFixed(1)}deg)`;
      if (triadL.current) triadL.current.style.transform = rot;
      if (triadR.current) triadR.current.style.transform = rot;

      const op = Math.max(0, Math.min(1, glowAmt)).toFixed(2);
      if (irisGlowL.current) irisGlowL.current.style.opacity = op;
      if (irisGlowR.current) irisGlowR.current.style.opacity = op;
      if (ambientGlow.current) {
        ambientGlow.current.style.opacity = (0.15 + glowAmt * 0.68).toFixed(2);
      }
    };

    if (reducedMotion) {
      applyState(1, 0, 0.85);
      if (!readyFired.current) {
        readyFired.current = true;
        onSequenceReady?.();
      }
      return;
    }

    // Start fully closed
    applyState(0, -140, 0);

    const easeOutCubic = (x: number) => 1 - Math.pow(1 - x, 3);
    const easeInOut = (x: number) =>
      x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;

    const start = performance.now();
    let rafId = 0;

    const tick = () => {
      const elapsed = performance.now() - start;

      // Continuous calm timeline (ms):
      // 0..380     : Closed eyes sit calmly in darkness
      // 380..940   : Smooth synchronous opening revealing crimson iris
      // 1160..1340 : First crisp natural blink
      // 1760..1920 : Second subtle settle blink
      // 1920+      : Calm luminous gaze with periodic soft fade-blink every 4.2s
      let openness = 0;
      let rot = -140;
      let glow = 0.08;

      if (elapsed < 380) {
        openness = 0;
        glow = 0.08 + (elapsed / 380) * 0.16;
      } else if (elapsed < 940) {
        const p = easeOutCubic((elapsed - 380) / 560);
        openness = p;
        rot = -140 + p * 140;
        glow = 0.24 + p * 0.72;
      } else if (elapsed >= 1160 && elapsed < 1340) {
        const bp = (elapsed - 1160) / 180;
        openness = bp < 0.45 ? 1 - easeInOut(bp / 0.45) : easeInOut((bp - 0.45) / 0.55);
        rot = (elapsed - 940) * 0.015;
        glow = 0.52 + openness * 0.46;
      } else if (elapsed >= 1760 && elapsed < 1920) {
        const bp = (elapsed - 1760) / 160;
        openness = bp < 0.45 ? 1 - easeInOut(bp / 0.45) : easeInOut((bp - 0.45) / 0.55);
        rot = 12 + (elapsed - 1340) * 0.01;
        glow = 0.58 + openness * 0.38;
      } else {
        const cycle = (elapsed - 1920) % 4200;
        const drift = (elapsed - 940) * 0.001;
        rot = 14 + Math.sin(drift * 0.55) * 8 + drift * 6;
        if (cycle >= 2900 && cycle < 3120) {
          // Periodic natural blink keeping the landing eyes alive
          const bp = (cycle - 2900) / 220;
          openness = bp < 0.44 ? 1 - easeInOut(bp / 0.44) : easeInOut((bp - 0.44) / 0.56);
          glow = 0.36 + openness * 0.62;
        } else {
          openness = 1;
          glow = 0.86 + Math.sin(drift * 1.4) * 0.12;
        }
      }

      if (elapsed >= 1600 && !readyFired.current) {
        readyFired.current = true;
        onSequenceReady?.();
      }

      applyState(openness, rot, glow);
      if (document.visibilityState !== "hidden") {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [reducedMotion, onSequenceReady]);

  return (
    <div className="relative mx-auto flex w-[min(90vw,560px)] items-center justify-center gap-4 sm:gap-10">
      {/* Subtle controlled crimson glow diffused behind both eyes */}
      <div
        ref={ambientGlow}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-10 -inset-y-12 rounded-full blur-3xl transition-opacity"
        style={{
          opacity: 0.15,
          background:
            "radial-gradient(50% 50% at 50% 50%, rgba(181,18,43,0.45) 0%, rgba(61,16,25,0.28) 48%, rgba(7,7,9,0) 76%)",
        }}
      />

      {[0, 1].map((side) => {
        const isRight = side === 1;
        return (
          <svg
            key={side}
            viewBox="0 0 220 96"
            className="relative z-10 h-auto w-[46%] overflow-visible drop-shadow-[0_0_24px_rgba(181,18,43,0.32)]"
            style={isRight ? { transform: "scaleX(-1)" } : undefined}
            aria-hidden="true"
          >
            <defs>
              <radialGradient id={`open-iris-${side}`} cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#D32943" stopOpacity="1" />
                <stop offset="62%" stopColor="#B5122B" stopOpacity="1" />
                <stop offset="88%" stopColor="#800E20" stopOpacity="1" />
                <stop offset="100%" stopColor="#3D1019" stopOpacity="1" />
              </radialGradient>
              <radialGradient id={`open-sclera-${side}`} cx="50%" cy="54%" r="54%">
                <stop offset="0%" stopColor="#3B2A2F" />
                <stop offset="56%" stopColor="#1B1317" />
                <stop offset="100%" stopColor="#070709" />
              </radialGradient>
              <clipPath id={`open-clip-${side}`}>
                <path
                  ref={isRight ? clipR : clipL}
                  d="M 14 52 C 58 48, 154 45, 206 43 C 156 46, 62 48, 14 52 Z"
                />
              </clipPath>
            </defs>

            {/* Clipped eye interior */}
            <g clipPath={`url(#open-clip-${side})`}>
              {/* Dark obsidian-burgundy sclera */}
              <rect x="0" y="0" width="220" height="96" fill={`url(#open-sclera-${side})`} />

              {/* Soft internal iris glow halo */}
              <circle
                ref={isRight ? irisGlowR : irisGlowL}
                cx="112"
                cy="48"
                r="42"
                fill="rgba(181,18,43,0.28)"
              />

              {/* Crimson Iris */}
              <circle
                cx="112"
                cy="48"
                r="31"
                fill={`url(#open-iris-${side})`}
                stroke="#070709"
                strokeWidth="2.4"
              />
              <circle
                cx="112"
                cy="48"
                r="26"
                fill="none"
                stroke="#070709"
                strokeOpacity="0.55"
                strokeWidth="1.2"
              />
              <circle
                cx="112"
                cy="48"
                r="21"
                fill="none"
                stroke="#D32943"
                strokeOpacity="0.38"
                strokeWidth="0.9"
                strokeDasharray="6 4"
              />

              {/* Original Mangekyo-inspired geometric triad iris (slimmed for vivid red visibility) */}
              <g
                ref={isRight ? triadR : triadL}
                style={{ transformOrigin: "112px 48px" }}
              >
                {[0, 120, 240].map((deg) => (
                  <path
                    key={deg}
                    d="M 112 20 C 122 28, 122 40, 112 43 C 106 36, 106 27, 112 20 Z"
                    fill="#070709"
                    stroke="#3D1019"
                    strokeWidth="0.6"
                    transform={`rotate(${deg} 112 48)`}
                  />
                ))}
                {[60, 180, 300].map((deg) => (
                  <line
                    key={deg}
                    x1="112"
                    y1="22"
                    x2="112"
                    y2="34"
                    stroke="#EAE5E6"
                    strokeOpacity="0.32"
                    strokeWidth="0.9"
                    transform={`rotate(${deg} 112 48)`}
                  />
                ))}
              </g>

              {/* Pupil + Moonlight silver cornea specular reflections */}
              <circle cx="112" cy="48" r="6.8" fill="#070709" />
              <circle cx="112" cy="48" r="2.2" fill="#D32943" fillOpacity="0.72" />
              <path
                d="M 97 36 A 18 18 0 0 1 116 28"
                stroke="#D8D2D3"
                strokeOpacity="0.65"
                strokeWidth="1.6"
                strokeLinecap="round"
                fill="none"
              />
              <circle cx="123" cy="36" r="3.2" fill="#EAE5E6" fillOpacity="0.86" />
              <circle cx="101" cy="58" r="1.4" fill="#D8D2D3" fillOpacity="0.45" />
            </g>

            {/* Crisp upper & lower sculpted eyelids */}
            <path
              ref={isRight ? lowerR : lowerL}
              d="M 14 52 C 62 48, 156 46, 206 43"
              stroke="#ABA3A9"
              strokeOpacity="0.42"
              strokeWidth="1.6"
              strokeLinecap="round"
              fill="none"
            />
            <path
              ref={isRight ? upperR : upperL}
              d="M 14 52 C 58 48, 154 45, 206 43"
              stroke="#EAE5E6"
              strokeOpacity="0.92"
              strokeWidth="3.2"
              strokeLinecap="round"
              fill="none"
            />
          </svg>
        );
      })}
    </div>
  );
}

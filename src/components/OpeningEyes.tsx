"use client";

import { useEffect, useRef } from "react";

interface OpeningEyesProps {
  /** Skip the opening/blink motion and render settled, fully open eyes. */
  reducedMotion?: boolean;
  /** Called once the first opening sweep reaches fully open. */
  onSequenceReady?: () => void;
}

/**
 * Original Sharingan-inspired pair of eyes for the opening screen.
 *
 * Timing is modelled on the supplied eye reference (measured with a luminance
 * envelope: closed -> ~1s opening -> held gaze -> quick blink -> slow close ->
 * closed rest -> reopen; source loop ≈ 7.5s per cycle). The intro starts the
 * first opening at 260ms so the identity reveal can begin at ~1s; later cycles
 * keep the same slow-close / rest / reopen rhythm. We do not embed the
 * reference video itself: its creator/licence could not be confirmed.
 *
 * All per-frame work is tiny SVG attribute writes via requestAnimationFrame;
 * there are no React re-renders, animations pause while the tab is hidden,
 * and the effect fully cancels on unmount.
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
  const irisL = useRef<SVGGElement | null>(null);
  const irisR = useRef<SVGGElement | null>(null);
  const tomoeL = useRef<SVGGElement | null>(null);
  const tomoeR = useRef<SVGGElement | null>(null);
  const ambientGlow = useRef<HTMLDivElement | null>(null);
  const readyFired = useRef(false);

  useEffect(() => {
    const closedUpper = "M 10 72 C 66 72 218 70 290 62";
    const closedLower = "M 10 72 C 68 72 224 74 290 62";
    const closedClip = `${closedUpper} C 224 74 68 72 10 72 Z`;

    const applyState = (
      openness: number,
      gazeX: number,
      gazeY: number,
      rotation: number
    ) => {
      const topY = 72 - openness * 52;
      const bottomY = 72 + openness * 36;

      const upper = `M 10 72 C 66 ${topY.toFixed(2)} 218 ${(topY - 2).toFixed(2)} 290 62`;
      const lower = `M 10 72 C 68 ${bottomY.toFixed(2)} 224 ${(bottomY + 2).toFixed(2)} 290 62`;
      const clip = `${upper} C 224 ${(bottomY + 2).toFixed(2)} 68 ${bottomY.toFixed(2)} 10 72 Z`;

      for (const el of [upperL.current, upperR.current]) el?.setAttribute("d", upper);
      for (const el of [lowerL.current, lowerR.current]) el?.setAttribute("d", lower);
      for (const el of [clipL.current, clipR.current]) el?.setAttribute("d", clip);

      const t = `translate(${gazeX.toFixed(2)}px, ${gazeY.toFixed(2)}px)`;
      for (const el of [irisL.current, irisR.current]) el?.style.setProperty("transform", t);
      const r = `rotate(${rotation.toFixed(1)}deg)`;
      for (const el of [tomoeL.current, tomoeR.current]) el?.style.setProperty("transform", r);

      if (ambientGlow.current) {
        ambientGlow.current.style.opacity = (0.12 + openness * 0.78).toFixed(2);
      }
    };

    if (reducedMotion) {
      applyState(1, 0, 0, 0);
      if (!readyFired.current) {
        readyFired.current = true;
        onSequenceReady?.();
      }
      return;
    }

    // Reset refs to a closed seam (in case the reduced flag flips at runtime).
    for (const el of [upperL.current, upperR.current]) el?.setAttribute("d", closedUpper);
    for (const el of [lowerL.current, lowerR.current]) el?.setAttribute("d", closedLower);
    for (const el of [clipL.current, clipR.current]) el?.setAttribute("d", closedClip);
    applyState(0, 0, 0, 0);

    const easeOutCubic = (x: number) => 1 - Math.pow(1 - x, 3);
    const easeInOut = (x: number) =>
      x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;

    /** 1 -> closed -> 1 envelope; null when outside the blink window. */
    const blinkEnvelope = (t: number, start: number, duration: number) => {
      if (t < start || t >= start + duration) return null;
      const p = (t - start) / duration;
      return p < 0.42
        ? 1 - easeInOut(p / 0.42)
        : easeInOut((p - 0.42) / 0.58);
    };

    /** Openness at a point on the source-inspired timeline. */
    const opennessAt = (t: number) => {
      if (t < 260) return 0;
      if (t < 1120) return easeOutCubic((t - 260) / 860);
      for (const [start, duration] of [
        [3220, 400],
        [6040, 420],
      ] as const) {
        const b = blinkEnvelope(t, start, duration);
        if (b !== null) return b;
      }
      if (t < 9000) return 1;

      // Repeating after the intro: slow close -> rest -> reopen -> held gaze -> blink.
      const c = (t - 9000) % 9000;
      if (c < 1300) return 1 - easeInOut(c / 1300);
      if (c < 2100) return 0;
      if (c < 3000) return easeInOut((c - 2100) / 900);
      const b = blinkEnvelope(c, 5200, 440);
      return b === null ? 1 : b;
    };

    let elapsed = 0;
    let last = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      if (document.visibilityState === "visible") {
        elapsed += Math.min(now - last, 80);
      }
      last = now;

      const t = elapsed;
      const openness = opennessAt(t);
      // Gentle, slow gaze drift (keeps the pair alive without looking erratic).
      const gazeX = Math.sin(t / 2300) * 2.1 + Math.sin(t / 700 + 0.7) * 0.5;
      const gazeY = Math.sin(t / 2900 + 1.4) * 1.15;
      // Slow rotation of the three-blade iris pattern.
      const rotation = (t / 100) % 360;

      if (t >= 1120 && !readyFired.current) {
        readyFired.current = true;
        onSequenceReady?.();
      }

      applyState(openness, gazeX, gazeY, rotation);
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [reducedMotion, onSequenceReady]);

  return (
    <div
      aria-hidden="true"
      className="relative mx-auto flex w-[min(84vw,580px)] items-center justify-center"
    >
      {/* Controlled crimson bloom behind the pair */}
      <div
        ref={ambientGlow}
        className="pointer-events-none absolute inset-x-8 -inset-y-10 rounded-full blur-3xl transition-opacity duration-700"
        style={{
          opacity: 0.15,
          background:
            "radial-gradient(50% 50% at 50% 50%, rgba(211,41,67,0.42) 0%, rgba(128,14,32,0.28) 46%, rgba(7,7,9,0) 76%)",
        }}
      />

      <svg
        viewBox="0 0 640 150"
        className="relative z-10 h-auto w-full overflow-visible drop-shadow-[0_0_28px_rgba(181,18,43,0.34)]"
        fill="none"
      >
        <defs>
          <radialGradient id="oe-iris" cx="47%" cy="44%" r="58%">
            <stop offset="0%" stopColor="#F04A63" />
            <stop offset="26%" stopColor="#D32943" />
            <stop offset="58%" stopColor="#B5122B" />
            <stop offset="82%" stopColor="#7A1020" />
            <stop offset="100%" stopColor="#25080E" />
          </radialGradient>
          <linearGradient id="oe-sclera" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#CDC3C4" />
            <stop offset="45%" stopColor="#EEE7E5" />
            <stop offset="100%" stopColor="#7D6F73" />
          </linearGradient>
          <linearGradient id="oe-lid-shade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#070709" stopOpacity="0.72" />
            <stop offset="55%" stopColor="#070709" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="oe-cornea" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#070709" stopOpacity="0" />
            <stop offset="72%" stopColor="#070709" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#070709" stopOpacity="0.68" />
          </radialGradient>
          <clipPath id="oe-clip-l">
            <path ref={clipL} d="M 10 72 C 66 72 218 70 290 62 C 224 74 68 72 10 72 Z" />
          </clipPath>
          <clipPath id="oe-clip-r">
            <path ref={clipR} d="M 10 72 C 66 72 218 70 290 62 C 224 74 68 72 10 72 Z" />
          </clipPath>
        </defs>

        {[0, 1].map((side) => {
          const isRight = side === 1;
          const clipId = isRight ? "oe-clip-r" : "oe-clip-l";
          const irisRef = isRight ? irisR : irisL;
          const tomoeRef = isRight ? tomoeR : tomoeL;
          return (
            <g
              key={side}
              transform={isRight ? "translate(630 10) scale(-1 1)" : "translate(10 10)"}
            >
              <g clipPath={`url(#${clipId})`}>
                {/* Sclera — soft ivory gradated to a deeper rim for a cinematic finish */}
                <rect x="0" y="0" width="300" height="132" fill="url(#oe-sclera)" />
                <rect x="0" y="0" width="300" height="82" fill="url(#oe-lid-shade)" />

                {/* Iris + tomoe pattern, shifted together for the subtle gaze drift */}
                <g ref={irisRef} style={{ transformOrigin: "150px 66px" }}>
                  <circle cx="150" cy="66" r="44" fill="#16080c" />
                  <circle cx="150" cy="66" r="43" fill="url(#oe-iris)" stroke="#090608" strokeWidth="3" />
                  <circle
                    cx="150"
                    cy="66"
                    r="35"
                    stroke="#070709"
                    strokeOpacity="0.55"
                    strokeWidth="1.6"
                  />
                  <circle
                    cx="150"
                    cy="66"
                    r="28"
                    stroke="#D32943"
                    strokeOpacity="0.28"
                    strokeWidth="1"
                    strokeDasharray="5 4"
                  />

                  {/* Original three-blade pattern rotating slowly around the pupil */}
                  <g
                    ref={tomoeRef}
                    style={{ transformOrigin: "150px 66px" }}
                  >
                    {[0, 120, 240].map((deg) => (
                      <g key={deg} transform={`rotate(${deg} 150 66)`}>
                        <circle cx="150" cy="31" r="7.6" fill="#070709" fillOpacity="0.96" />
                        <path
                          d="M 155.5 26 C 168 33 165 49 151.5 53 C 158 43 153 33 146 29.5 Z"
                          fill="#070709"
                          fillOpacity="0.96"
                        />
                      </g>
                    ))}
                  </g>

                  {/* Pupil + subtle inner ember */}
                  <circle cx="150" cy="66" r="9.2" fill="#070709" />
                  <circle cx="150" cy="66" r="3" fill="#D32943" fillOpacity="0.72" />

                  {/* Moonlight cornea reflections */}
                  <path
                    d="M 122 46 A 32 32 0 0 1 148 34"
                    stroke="#F0ECEB"
                    strokeOpacity="0.7"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <circle cx="166" cy="48" r="3.3" fill="#F0ECEB" fillOpacity="0.9" />
                  <circle cx="134" cy="83" r="1.5" fill="#D8D2D3" fillOpacity="0.4" />
                </g>

                {/* Cornea vignette keeps the eye interior from feeling flat */}
                <rect x="0" y="0" width="300" height="132" fill="url(#oe-cornea)" />
              </g>

              {/* Sculpted upper / lower eyelid seams */}
              <path
                ref={isRight ? lowerR : lowerL}
                d="M 10 72 C 68 72 224 74 290 62"
                stroke="#B3A7A9"
                strokeOpacity="0.34"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
              <path
                ref={isRight ? upperR : upperL}
                d="M 10 72 C 66 72 218 70 290 62"
                stroke="#F0ECEB"
                strokeOpacity="0.86"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

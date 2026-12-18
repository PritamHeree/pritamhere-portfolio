"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * Refined crimson eye pair anchored in the top-right navigation bar across every route.
 * - Zero React re-renders per pointermove: updates SVG iris transforms via requestAnimationFrame refs.
 * - Smooth spring-like inertia, returns to resting center when cursor leaves window.
 * - Subtle crimson illumination bloom as the cursor nears the eyes.
 * - Static resting state on touch devices and prefers-reduced-motion.
 */
export function MangekyoEyes() {
  const wrapRef = useRef<HTMLSpanElement | null>(null);
  const irisLeftRef = useRef<SVGGElement | null>(null);
  const irisRightRef = useRef<SVGGElement | null>(null);
  const ringLeftRef = useRef<SVGGElement | null>(null);
  const ringRightRef = useRef<SVGGElement | null>(null);
  const glowLeftRef = useRef<SVGStopElement | null>(null);
  const glowRightRef = useRef<SVGStopElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let targetProximity = 0;
    let proximity = 0;
    let rotation = 0;
    let rafId = 0;

    const onPointerMove = (e: PointerEvent) => {
      const el = wrapRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.5;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy);

      // Gentle clamped shift inside the iris socket
      const maxShift = 2.6;
      const scale = Math.min(dist / 140, 1);
      const angle = Math.atan2(dy, dx);
      target.x = Math.cos(angle) * maxShift * scale;
      target.y = Math.sin(angle) * maxShift * scale * 0.72;

      // Subtle illumination ramp within 240px of the eyes
      targetProximity = Math.max(0, 1 - dist / 240);
    };

    const onPointerLeave = () => {
      target.x = 0;
      target.y = 0;
      targetProximity = 0;
    };

    const tick = () => {
      rafId = window.requestAnimationFrame(tick);
      if (document.visibilityState === "hidden") return;

      current.x += (target.x - current.x) * 0.14;
      current.y += (target.y - current.y) * 0.14;
      proximity += (targetProximity - proximity) * 0.08;
      rotation = (rotation + 0.18 + proximity * 0.48) % 360;

      const t = `translate(${current.x.toFixed(2)}px, ${current.y.toFixed(2)}px)`;
      if (irisLeftRef.current) irisLeftRef.current.style.transform = t;
      if (irisRightRef.current) irisRightRef.current.style.transform = t;

      const r = `rotate(${rotation.toFixed(1)}deg)`;
      if (ringLeftRef.current) ringLeftRef.current.style.transform = r;
      if (ringRightRef.current) ringRightRef.current.style.transform = r;

      const op = (0.78 + proximity * 0.22).toFixed(2);
      if (glowLeftRef.current) glowLeftRef.current.setAttribute("stop-opacity", op);
      if (glowRightRef.current) glowRightRef.current.setAttribute("stop-opacity", op);
      if (wrapRef.current) {
        wrapRef.current.style.filter =
          proximity > 0.04
            ? `drop-shadow(0 0 ${(3 + proximity * 6).toFixed(1)}px rgba(208, 74, 87, ${(0.25 + proximity * 0.4).toFixed(2)}))`
            : "none";
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);
    window.addEventListener("blur", onPointerLeave);
    tick();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onPointerLeave);
      window.removeEventListener("blur", onPointerLeave);
    };
  }, [prefersReducedMotion]);

  return (
    <span
      ref={wrapRef}
      aria-hidden="true"
      className="pointer-events-none inline-flex shrink-0 items-center gap-1 rounded-full border border-[rgba(173,179,189,0.2)] bg-[#08080B] px-1.5 py-0.5 transition-[filter] duration-200"
    >
      {[0, 1].map((side) => (
        <svg
          key={side}
          viewBox="0 0 28 16"
          className="h-[11px] w-[19px]"
          fill="none"
        >
          <defs>
            <radialGradient id={`m-iris-${side}`} cx="50%" cy="50%" r="50%">
              <stop
                ref={side === 0 ? glowLeftRef : glowRightRef}
                offset="0%"
                stopColor="#D04A57"
                stopOpacity="0.82"
              />
              <stop offset="58%" stopColor="#B9233D" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#6F1528" stopOpacity="1" />
            </radialGradient>
            <clipPath id={`m-clip-${side}`}>
              <path d="M1.5 8 C5.5 1.8, 22.5 1.8, 26.5 8 C22.5 14.2, 5.5 14.2, 1.5 8 Z" />
            </clipPath>
          </defs>

          {/* Almond obsidian sclera frame */}
          <path
            d="M1.5 8 C5.5 1.8, 22.5 1.8, 26.5 8 C22.5 14.2, 5.5 14.2, 1.5 8 Z"
            fill="#151116"
            stroke="#ADB3BD"
            strokeOpacity="0.45"
            strokeWidth="0.9"
          />

          <g clipPath={`url(#m-clip-${side})`}>
            <g
              ref={side === 0 ? irisLeftRef : irisRightRef}
              style={{ transformOrigin: "14px 8px" }}
            >
              {/* Crimson Iris */}
              <circle cx="14" cy="8" r="5.4" fill={`url(#m-iris-${side})`} />
              <circle
                cx="14"
                cy="8"
                r="4.1"
                stroke="#08080B"
                strokeOpacity="0.65"
                strokeWidth="0.55"
              />

              {/* Abstract geometric triad motif (original, restrained) */}
              <g
                ref={side === 0 ? ringLeftRef : ringRightRef}
                style={{ transformOrigin: "14px 8px" }}
              >
                {[0, 120, 240].map((deg) => (
                  <path
                    key={deg}
                    d="M14 4.1 C15.8 5.2, 15.8 7.2, 14 7.7 C13.2 6.8, 13.2 5.2, 14 4.1 Z"
                    fill="#08080B"
                    fillOpacity="0.9"
                    transform={`rotate(${deg} 14 8)`}
                  />
                ))}
              </g>

              {/* Center obsidian pupil + silver reflection */}
              <circle cx="14" cy="8" r="1.45" fill="#08080B" />
              <circle cx="15.7" cy="6.2" r="0.85" fill="#F0ECEB" fillOpacity="0.85" />
            </g>
          </g>
        </svg>
      ))}
    </span>
  );
}

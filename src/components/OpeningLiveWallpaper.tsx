"use client";

import { useEffect, useState, type CSSProperties } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring } from "framer-motion";

const IMG_W = 1344;
const IMG_H = 756;
/** Measured centre of the moon in the original opening illustration (px). */
const MOON_CX = 672;
const MOON_CY = 324;
/** Measured diameter of the moon disc in the illustration (px). */
const MOON_DIAMETER = 272;

const EMBERS = [
  { left: "12%", top: "64%", dur: "13s", delay: "0s", drift: "22px" },
  { left: "24%", top: "78%", dur: "17s", delay: "2.4s", drift: "-18px" },
  { left: "37%", top: "58%", dur: "15s", delay: "4.1s", drift: "14px" },
  { left: "58%", top: "73%", dur: "19s", delay: "1.2s", drift: "-24px" },
  { left: "71%", top: "62%", dur: "14s", delay: "3.3s", drift: "20px" },
  { left: "84%", top: "80%", dur: "18s", delay: "5.7s", drift: "-16px" },
  { left: "47%", top: "86%", dur: "16s", delay: "7.2s", drift: "12px" },
  { left: "64%", top: "48%", dur: "21s", delay: "6.2s", drift: "-12px" },
];

type EmberStyle = CSSProperties & {
  "--lw-ember-x": string;
  "--lw-ember-dur": string;
  "--lw-ember-delay": string;
};

type MoonGeometry = { cx: number; cy: number; diameter: number };

/**
 * The full-viewport opening wallpaper.
 *
 * The third-party Pinterest video's creator and licence could not be verified,
 * so the production screen uses the project's original moonlit illustration
 * (same composition: crimson moon, clouds, power lines) and layers original
 * CSS/SVG motion on top: breathing zoom, drifting fog, a pulsing moon halo,
 * a slowly rotating three-blade seal, and drifting embers. This keeps the
 * opening cinematic and "live" without redistributing unlicensed media.
 *
 * Reduced motion users see the still illustration. A CSS gradient stands in
 * if the image fails to load, and all CSS motion pauses while the tab is hidden
 * or while the exit transition is covering the screen.
 */
export function OpeningLiveWallpaper({
  reduced,
  paused,
}: {
  reduced: boolean;
  paused: boolean;
}) {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const px = useSpring(rawX, { stiffness: 45, damping: 18 });
  const py = useSpring(rawY, { stiffness: 45, damping: 18 });

  const [hidden, setHidden] = useState(false);
  const [failed, setFailed] = useState(false);
  const [moon, setMoon] = useState<MoonGeometry | null>(null);

  useEffect(() => {
    const onVisibility = () => setHidden(document.visibilityState === "hidden");
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    if (reduced) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const onMove = (e: PointerEvent) => {
      rawX.set((e.clientX / window.innerWidth - 0.5) * -18);
      rawY.set((e.clientY / window.innerHeight - 0.5) * -12);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduced, rawX, rawY]);

  // Keep the animated moon halo aligned with the object-cover illustration at
  // every aspect ratio (the cover scale is max of width-fit and height-fit).
  useEffect(() => {
    const update = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const scale = Math.max(vw / IMG_W, vh / IMG_H);
      const offsetX = (vw - IMG_W * scale) / 2;
      const offsetY = (vh - IMG_H * scale) / 2;
      setMoon({
        cx: offsetX + MOON_CX * scale,
        cy: offsetY + MOON_CY * scale,
        diameter: MOON_DIAMETER * scale,
      });
    };
    update();
    window.addEventListener("resize", update, { passive: true });
    return () => window.removeEventListener("resize", update);
  }, []);

  const isPaused = paused || hidden || reduced;

  return (
    <motion.div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden bg-[#070709] ${
        isPaused ? "lw-paused" : ""
      }`}
      style={reduced ? undefined : { x: px, y: py }}
    >
      <div className="lw-drift absolute -inset-0">
        {failed ? (
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(38% 42% at 50% 42%, #7d1423 0%, #3d1019 42%, #111014 70%, #070709 100%)",
            }}
          />
        ) : (
          <Image
            src="/images/art/opening-moon-backdrop.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            onError={() => setFailed(true)}
            className="object-cover object-center"
          />
        )}

        {/* Pulsing crimson halo centred on the moon (measured from the artwork) */}
        {moon && !failed ? (
          <div
            className="lw-halo absolute rounded-full"
            style={{
              left: moon.cx - moon.diameter * 1.3,
              top: moon.cy - moon.diameter * 1.3,
              width: moon.diameter * 2.6,
              height: moon.diameter * 2.6,
              background:
                "radial-gradient(circle, rgba(211,41,67,0.34) 0%, rgba(128,14,32,0.2) 38%, rgba(61,16,25,0.08) 60%, rgba(7,7,9,0) 76%)",
            }}
          />
        ) : null}

        {/* Slow three-blade seal framing the moon — original vector artwork */}
        {moon && !failed ? (
          <svg
            className="lw-seal absolute overflow-visible"
            style={{
              left: moon.cx - moon.diameter * 0.86,
              top: moon.cy - moon.diameter * 0.86,
              width: moon.diameter * 1.72,
              height: moon.diameter * 1.72,
            }}
            viewBox="0 0 200 200"
            fill="none"
          >
            <circle
              cx="100"
              cy="100"
              r="96"
              stroke="#B5122B"
              strokeOpacity="0.32"
              strokeWidth="0.8"
              strokeDasharray="2 5"
            />
            <circle
              cx="100"
              cy="100"
              r="82"
              stroke="#D32943"
              strokeOpacity="0.26"
              strokeWidth="0.9"
            />
            {[0, 120, 240].map((deg) => (
              <g key={deg} transform={`rotate(${deg} 100 100)`}>
                <path
                  d="M 100 22 C 120 38 121 61 100 72 C 86 59 86 38 100 22 Z"
                  fill="#070709"
                  fillOpacity="0.55"
                  stroke="#D32943"
                  strokeOpacity="0.34"
                  strokeWidth="0.7"
                />
              </g>
            ))}
            <circle cx="100" cy="100" r="49" stroke="#800E20" strokeOpacity="0.42" strokeWidth="1.6" />
            <circle cx="100" cy="100" r="39" stroke="#D8D2D3" strokeOpacity="0.14" strokeWidth="0.6" />
          </svg>
        ) : null}

        {!reduced && !failed
          ? EMBERS.map((ember, i) => (
              <span
                key={i}
                className="lw-ember absolute h-[3px] w-[3px] rounded-full bg-[#D32943] shadow-[0_0_8px_rgba(211,41,67,0.85)]"
                style={
                  {
                    left: ember.left,
                    top: ember.top,
                    "--lw-ember-x": ember.drift,
                    "--lw-ember-dur": ember.dur,
                    "--lw-ember-delay": ember.delay,
                  } as EmberStyle
                }
              />
            ))
          : null}
      </div>

      {/* Two slow, dark burgundy fog layers for live atmospheric depth */}
      {!reduced && !failed ? (
        <>
          <div
            className="lw-cloud absolute -left-1/4 top-[28%] h-[70%] w-[150%] opacity-[0.42] blur-3xl"
            style={{
              background:
                "radial-gradient(42% 46% at 34% 54%, rgba(61,16,25,0.72) 0%, rgba(61,16,25,0) 72%), radial-gradient(40% 34% at 70% 48%, rgba(128,14,32,0.3) 0%, rgba(128,14,32,0) 72%)",
            }}
          />
          <div
            className="lw-cloud-reverse absolute -right-1/4 bottom-[6%] h-[62%] w-[140%] opacity-[0.34] blur-3xl"
            style={{
              background:
                "radial-gradient(46% 46% at 62% 52%, rgba(93,22,21,0.5) 0%, rgba(93,22,21,0) 72%), radial-gradient(32% 30% at 28% 46%, rgba(181,18,43,0.2) 0%, rgba(181,18,43,0) 74%)",
            }}
          />
        </>
      ) : null}

      {/* Readability wash: protects the identity type while the wallpaper stays clearly visible */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(58% 52% at 50% 42%, rgba(128,14,32,0.08) 0%, rgba(33,17,22,0.16) 46%, rgba(7,7,9,0.62) 82%, rgba(7,7,9,0.9) 100%)",
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-[42%]"
        style={{
          background:
            "linear-gradient(to top, rgba(7,7,9,0.86) 0%, rgba(7,7,9,0.46) 40%, rgba(7,7,9,0) 100%)",
        }}
      />
      <div className="bg-fine-grain absolute inset-0 opacity-60" />
    </motion.div>
  );
}

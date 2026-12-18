"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { viewerProfiles, type ProfileId } from "@/data/series";

interface AnimatedLensAvatarProps {
  id: ProfileId;
  size?: "sm" | "lg";
}

const OBJECT_POS: Record<ProfileId, string> = {
  debabrata: "object-[50%_18%]",
  recruiter: "object-[50%_16%]",
  developer: "object-[50%_38%]",
  explorer: "object-[50%_40%]",
};

/**
 * Lightweight 60fps canvas atmosphere tailored to each supplied persona image:
 * - Pritam: Calm silver/lavender/champagne diagonal rain & subtle floating sparks
 * - Recruiter: Gentle upward champagne-gold signal sweep & refined glint dots
 * - Engineer: Crisp cyan/silver/gold micro-telemetry dashes
 * - Explorer: Drifting moonlit stardust & occasional subtle shooting-star glint
 */
function LensCanvasFX({ id }: { id: ProfileId }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = 176;
    const H = 220;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const drops = Array.from({ length: 18 }, (_, i) => ({
      x: ((i * 37) % (W + 20)) - 10,
      y: (i * 29) % H,
      len: 10 + (i % 4) * 5,
      speed: 0.75 + (i % 5) * 0.25,
      warm: i % 5 === 0,
    }));

    const stars = Array.from({ length: 16 }, (_, i) => ({
      x: (i * 43 + 11) % W,
      y: (i * 31 + 17) % (H * 0.72),
      r: 0.8 + (i % 3) * 0.5,
      phase: i * 0.75,
    }));

    const telemetryCols = Array.from({ length: 7 }, (_, i) => ({
      x: 10 + i * 24,
      y: (i * 37) % H,
      speed: 0.35 + (i % 3) * 0.22,
      warm: i % 3 === 0,
    }));

    let raf = 0;
    let tick = 0;

    const draw = () => {
      raf = window.requestAnimationFrame(draw);
      if (document.visibilityState === "hidden") return;

      tick += 1;
      const t = tick * 0.016;
      ctx.clearRect(0, 0, W, H);

      if (id === "debabrata") {
        ctx.lineWidth = 0.9;
        for (const d of drops) {
          ctx.strokeStyle = d.warm
            ? "rgba(213, 182, 142, 0.26)"
            : "rgba(197, 203, 201, 0.16)";
          ctx.beginPath();
          ctx.moveTo(d.x, d.y);
          ctx.lineTo(d.x - 3.2, d.y + d.len);
          ctx.stroke();

          d.x -= 0.18;
          d.y += d.speed;
          if (d.y > H + 16) {
            d.y = -18;
            d.x = (d.x + 83) % (W + 20);
          }
        }
      } else if (id === "recruiter") {
        const scanY = ((t * 34) % (H + 40)) - 20;
        const grad = ctx.createLinearGradient(0, scanY - 22, 0, scanY + 22);
        grad.addColorStop(0, "rgba(213, 182, 142, 0)");
        grad.addColorStop(0.5, "rgba(213, 182, 142, 0.14)");
        grad.addColorStop(1, "rgba(213, 182, 142, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, scanY - 22, W, 44);
      } else if (id === "developer") {
        ctx.font = "600 7.5px monospace";
        for (let i = 0; i < telemetryCols.length; i++) {
          const col = telemetryCols[i];
          col.y += col.speed;
          if (col.y > H + 12) col.y = -10;
          ctx.fillStyle = col.warm
            ? "rgba(213, 182, 142, 0.24)"
            : "rgba(130, 154, 168, 0.2)";
          ctx.fillText(i % 2 === 0 ? "01" : "::", col.x, col.y);
        }
      } else {
        // Explorer: gentle moonlit stardust twinkle
        for (const s of stars) {
          const alpha = 0.25 + ((Math.sin(t * 2.1 + s.phase) + 1) * 0.5) * 0.65;
          ctx.fillStyle = `rgba(233, 232, 224, ${alpha.toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fill();
        }
        // Subtle periodic diagonal shooting star near upper sky
        const cycle = (t * 0.35) % 1;
        if (cycle < 0.25) {
          const p = cycle / 0.25;
          const sx = W * 0.88 - p * 90;
          const sy = 14 + p * 52;
          const grad = ctx.createLinearGradient(sx, sy, sx + 28, sy - 16);
          grad.addColorStop(0, `rgba(233, 232, 224, ${(1 - p) * 0.7})`);
          grad.addColorStop(1, "rgba(233, 232, 224, 0)");
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.lineTo(sx + 28, sy - 16);
          ctx.stroke();
        }
      }
    };

    draw();
    return () => window.cancelAnimationFrame(raf);
  }, [id, reduced]);

  if (reduced) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 h-full w-full"
    />
  );
}

/**
 * Animated persona card for the four-persona "Who's exploring?" viewer switcher
 * and compact Hero Lens badge. Uses the exact 4 supplied persona images in order:
 * Pritam, Recruiter, Engineer, Explorer.
 */
export function AnimatedLensAvatar({
  id,
  size = "lg",
}: AnimatedLensAvatarProps) {
  const viewer = viewerProfiles.find((v) => v.id === id) ?? viewerProfiles[0];
  const reduced = useReducedMotion();
  const isLg = size === "lg";
  const objPos = OBJECT_POS[id] ?? "object-center";

  if (!isLg) {
    return (
      <span
        className={`relative block h-5 w-5 overflow-hidden rounded-[3px] border bg-[#151B20] ${
          id === "debabrata"
            ? "border-[rgba(213,182,142,0.55)]"
            : "border-[rgba(197,203,201,0.3)]"
        }`}
      >
        <Image
          src={viewer.imageSrc}
          alt=""
          fill
          sizes="24px"
          className={`object-cover ${objPos}`}
        />
      </span>
    );
  }

  return (
    <span
      className={`relative block aspect-[4/5] w-36 overflow-hidden rounded-lg border bg-[#11171B] sm:w-40 md:w-44 ${
        id === "debabrata"
          ? "border-[rgba(213,182,142,0.55)] shadow-[0_0_30px_-10px_rgba(213,182,142,0.4)]"
          : "border-[rgba(197,203,201,0.28)]"
      }`}
    >
      {/* Subtle breathing float on the supplied persona photograph */}
      <motion.span
        className="absolute inset-0 block"
        animate={
          reduced
            ? undefined
            : {
                scale: [1.02, 1.055, 1.02],
                y: [0, -2, 0],
              }
        }
        transition={{
          duration: id === "debabrata" ? 7.5 : 8.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <Image
          src={viewer.imageSrc}
          alt={`${viewer.name} persona artwork`}
          fill
          sizes="(max-width: 640px) 44vw, 180px"
          className={`object-cover ${objPos} transition-transform duration-500 group-hover:scale-105`}
        />
      </motion.span>

      {/* Role-specific ambient particle/glint canvas */}
      <LensCanvasFX id={id} />

      {/* Subtle diagonal glass sheen sweep */}
      {!reduced ? (
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-y-6 z-10 w-1/2 rotate-12 bg-gradient-to-r from-transparent via-white/[0.09] to-transparent"
          animate={{ x: ["-140%", "270%"] }}
          transition={{
            duration: 5.4,
            repeat: Infinity,
            repeatDelay: 2.8,
            ease: "easeInOut",
          }}
        />
      ) : null}

      {/* Gentle dark frame vignette matching portfolio tone */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#0D1216]/55 via-transparent to-[#0D1216]/15"
      />
    </span>
  );
}

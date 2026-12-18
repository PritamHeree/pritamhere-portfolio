"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { viewerProfiles, type ProfileId } from "@/data/series";

interface AnimatedLensAvatarProps {
  id: ProfileId;
  size?: "sm" | "lg";
}

/**
 * Lightweight 60fps canvas overlay tailors bespoke kinetic atmosphere to each viewer lens:
 * - Pritam: Gentle diagonal silver/gold rain threads & calm floating embers ("Calm in Chaos")
 * - Recruiter: Upward champagne-gold signal sweep & clean structural ticks
 * - AI & ML: Pulsing neural constellation nodes connected by active synapses
 * - Engineer: Counter-rotating calibrated reticle & live binary/telemetry tick stream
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

    const SIZE = 160;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = SIZE * dpr;
    canvas.height = SIZE * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Pre-seed deterministic particle arrays per role
    const drops = Array.from({ length: 22 }, (_, i) => ({
      x: ((i * 37) % 180) - 10,
      y: (i * 23) % SIZE,
      len: 10 + (i % 4) * 5,
      speed: 0.75 + (i % 5) * 0.28,
      gold: i % 5 === 0,
    }));

    const neuralNodes = Array.from({ length: 9 }, (_, i) => ({
      angle: (i / 9) * Math.PI * 2,
      radius: 34 + (i % 3) * 16,
      speed: (i % 2 === 0 ? 1 : -1) * (0.004 + (i % 3) * 0.002),
      phase: i * 0.9,
    }));

    const telemetryCols = Array.from({ length: 8 }, (_, i) => ({
      x: 12 + i * 20,
      y: (i * 29) % SIZE,
      speed: 0.4 + (i % 3) * 0.22,
      warm: i % 3 === 0,
    }));

    let raf = 0;
    let tickCount = 0;

    const draw = () => {
      raf = window.requestAnimationFrame(draw);
      if (document.visibilityState === "hidden") return;

      tickCount += 1;
      const t = tickCount * 0.016;
      ctx.clearRect(0, 0, SIZE, SIZE);

      if (id === "debabrata") {
        // Calm in Chaos: diagonal atmospheric rain threads + rising warm golden sparks
        ctx.lineWidth = 1;
        for (const d of drops) {
          ctx.strokeStyle = d.gold
            ? "rgba(213, 182, 142, 0.34)"
            : "rgba(197, 203, 201, 0.22)";
          ctx.beginPath();
          ctx.moveTo(d.x, d.y);
          ctx.lineTo(d.x - 3.5, d.y + d.len);
          ctx.stroke();

          d.x -= 0.22;
          d.y += d.speed;
          if (d.y > SIZE + 16) {
            d.y = -18;
            d.x = ((d.x + 73) % (SIZE + 20));
          }
        }
        // Subtle serene rising calm embers near edges
        for (let i = 0; i < 6; i++) {
          const ex = i < 3 ? 16 + i * 10 : SIZE - 16 - (i - 3) * 10;
          const ey = SIZE - ((t * 18 + i * 26) % SIZE);
          const alpha = 0.25 + Math.sin(t * 2.5 + i) * 0.2;
          ctx.fillStyle = `rgba(213, 182, 142, ${Math.max(0.05, alpha)})`;
          ctx.beginPath();
          ctx.arc(ex, ey, 1.4, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (id === "recruiter") {
        // Recruiter: scanning golden signal horizon & crisp verified benchmark points
        const scanY = ((t * 36) % (SIZE + 40)) - 20;
        const grad = ctx.createLinearGradient(0, scanY - 18, 0, scanY + 18);
        grad.addColorStop(0, "rgba(213, 182, 142, 0)");
        grad.addColorStop(0.5, "rgba(213, 182, 142, 0.26)");
        grad.addColorStop(1, "rgba(213, 182, 142, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, scanY - 18, SIZE, 36);

        // Rising precision champagne particles along the plinth
        for (let i = 0; i < 8; i++) {
          const px = 22 + ((i * 19) % (SIZE - 44));
          const py = SIZE - ((t * 22 + i * 21) % SIZE);
          const distToScan = Math.abs(py - scanY);
          const glow = distToScan < 24 ? 0.85 : 0.28;
          ctx.fillStyle = `rgba(213, 182, 142, ${glow})`;
          ctx.fillRect(px, py, 2, 2);
        }
      } else if (id === "researcher") {
        // AI & ML: active synaptic constellation firing around crystal prism
        const coords = neuralNodes.map((n) => {
          n.angle += n.speed;
          return {
            x: SIZE / 2 + Math.cos(n.angle) * n.radius,
            y: SIZE / 2 + Math.sin(n.angle) * n.radius * 0.88,
            phase: n.phase,
          };
        });

        ctx.lineWidth = 0.85;
        for (let i = 0; i < coords.length; i++) {
          const a = coords[i];
          const b = coords[(i + 1) % coords.length];
          const c = coords[(i + 3) % coords.length];
          const pulse = (Math.sin(t * 2.2 + a.phase) + 1) * 0.5;
          ctx.strokeStyle = `rgba(130, 154, 168, ${0.14 + pulse * 0.28})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();

          ctx.strokeStyle = `rgba(213, 182, 142, ${0.08 + pulse * 0.22})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(c.x, c.y);
          ctx.stroke();
        }

        for (let i = 0; i < coords.length; i++) {
          const pt = coords[i];
          const pulse = (Math.sin(t * 3 + pt.phase) + 1) * 0.5;
          ctx.fillStyle =
            i % 3 === 0
              ? `rgba(213, 182, 142, ${0.4 + pulse * 0.5})`
              : i % 3 === 1
                ? `rgba(120, 143, 123, ${0.45 + pulse * 0.45})`
                : `rgba(130, 154, 168, ${0.45 + pulse * 0.45})`;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 1.5 + pulse * 1.1, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        // Engineer: subtle precision telemetry dashes & orbiting corner vertices
        ctx.font = "600 8px monospace";
        for (let i = 0; i < telemetryCols.length; i++) {
          const col = telemetryCols[i];
          col.y += col.speed;
          if (col.y > SIZE + 12) col.y = -10;
          ctx.fillStyle = col.warm
            ? "rgba(213, 182, 142, 0.34)"
            : "rgba(197, 203, 201, 0.24)";
          ctx.fillText(i % 2 === 0 ? "01" : "::", col.x, col.y);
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
 * Animated profile tile for the "Who's exploring?" viewer lens modal and Hero mini avatar.
 * Combines real imagery with bespoke role/mindset motion scenes centered on "CALM IN CHAOS".
 */
export function AnimatedLensAvatar({
  id,
  size = "lg",
}: AnimatedLensAvatarProps) {
  const viewer = viewerProfiles.find((v) => v.id === id) ?? viewerProfiles[0];
  const reduced = useReducedMotion();
  const isLg = size === "lg";
  const box = isLg
    ? "h-28 w-28 sm:h-36 sm:w-36 md:h-40 md:w-40 rounded-lg"
    : "h-5 w-5 rounded-[3px]";

  // Compact hero pill renders clean static mini icon without tiny animated canvas overhead
  if (!isLg) {
    return (
      <span
        className={`relative block overflow-hidden border bg-[#151B20] ${
          id === "debabrata"
            ? "border-[rgba(213,182,142,0.5)]"
            : "border-[rgba(197,203,201,0.28)]"
        } ${box}`}
      >
        <Image
          src={viewer.imageSrc}
          alt=""
          fill
          sizes="24px"
          className={`object-cover ${
            id === "debabrata" ? "object-top" : "object-center"
          }`}
        />
      </span>
    );
  }

  return (
    <span
      className={`relative block overflow-hidden border bg-[#11171B] ${
        id === "debabrata"
          ? "border-[rgba(213,182,142,0.55)] shadow-[0_0_28px_-10px_rgba(213,182,142,0.4)]"
          : "border-[rgba(197,203,201,0.28)]"
      } ${box}`}
    >
      {/* Animated Backdrop Image: breathing calm scale/float tailored per role */}
      <motion.span
        className="absolute inset-0 block"
        animate={
          reduced
            ? undefined
            : id === "debabrata"
              ? { scale: [1.02, 1.065, 1.02], y: [0, -2.5, 0] }
              : id === "recruiter"
                ? { scale: [1.01, 1.045, 1.01], y: [0, -3, 0] }
                : id === "researcher"
                  ? { scale: [1.02, 1.07, 1.02], rotate: [0, 3.5, 0, -3.5, 0] }
                  : { scale: [1.02, 1.055, 1.02], rotate: [0, -4, 0, 4, 0] }
        }
        transition={{
          duration: id === "debabrata" ? 7.5 : 8.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <Image
          src={viewer.imageSrc}
          alt=""
          fill
          sizes="160px"
          className={`object-cover ${
            id === "debabrata" ? "object-top" : "object-center"
          }`}
        />
      </motion.span>

      {/* Subtle role-specific SVG kinetic ring / shimmer */}
      {!reduced ? (
        <svg
          viewBox="0 0 160 160"
          className="pointer-events-none absolute inset-0 z-10 h-full w-full"
          aria-hidden="true"
        >
          {id === "debabrata" ? (
            <motion.circle
              cx="80"
              cy="80"
              r="70"
              fill="none"
              stroke="#D5B68E"
              strokeOpacity="0.34"
              strokeWidth="1"
              strokeDasharray="6 8"
              animate={{ rotate: 360 }}
              transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
              style={{ transformOrigin: "80px 80px" }}
            />
          ) : null}

          {id === "recruiter" ? (
            <motion.rect
              x="12"
              y="12"
              width="136"
              height="136"
              rx="6"
              fill="none"
              stroke="#D5B68E"
              strokeOpacity="0.28"
              strokeWidth="1"
              strokeDasharray="20 12 6 12"
              animate={{ strokeDashoffset: [0, -100] }}
              transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
            />
          ) : null}

          {id === "researcher" ? (
            <motion.polygon
              points="80,14 137,47 137,113 80,146 23,113 23,47"
              fill="none"
              stroke="#829AA8"
              strokeOpacity="0.38"
              strokeWidth="1"
              animate={{ rotate: -360 }}
              transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
              style={{ transformOrigin: "80px 80px" }}
            />
          ) : null}

          {id === "developer" ? (
            <>
              <motion.circle
                cx="80"
                cy="80"
                r="66"
                fill="none"
                stroke="#C5CBC9"
                strokeOpacity="0.32"
                strokeWidth="1"
                strokeDasharray="16 10 4 10"
                animate={{ rotate: 360 }}
                transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
                style={{ transformOrigin: "80px 80px" }}
              />
              <motion.circle
                cx="80"
                cy="80"
                r="52"
                fill="none"
                stroke="#D5B68E"
                strokeOpacity="0.3"
                strokeWidth="0.9"
                strokeDasharray="4 10"
                animate={{ rotate: -360 }}
                transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
                style={{ transformOrigin: "80px 80px" }}
              />
            </>
          ) : null}
        </svg>
      ) : null}

      {/* 60fps Canvas Rain / Synapses / Signal Particles */}
      <LensCanvasFX id={id} />

      {/* Moving Light Sheens Across Tile */}
      {!reduced ? (
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-y-6 w-1/2 rotate-12 bg-gradient-to-r from-transparent via-white/[0.1] to-transparent"
          animate={{ x: ["-130%", "260%"] }}
          transition={{
            duration: 5.2,
            repeat: Infinity,
            repeatDelay: 2.2,
            ease: "easeInOut",
          }}
        />
      ) : null}

      {/* Bottom Readability Scrim & Mindset Status Tag */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#0D1216]/85 via-transparent to-transparent"
      />

      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-2 bottom-2 left-2 z-20 flex items-center justify-between gap-1 font-mono text-[9.5px]"
      >
        <span className="rounded-[2px] border border-white/15 bg-[#11171B]/85 px-1.5 py-0.5 font-semibold tracking-wider text-[#E9E8E0]">
          {id === "debabrata" ? "CALM IN CHAOS" : viewer.glyph}
        </span>
        <span
          className={`h-1.5 w-1.5 rounded-full ${
            reduced ? "" : "animate-pulse"
          }`}
          style={{ backgroundColor: viewer.color }}
        />
      </span>
    </span>
  );
}

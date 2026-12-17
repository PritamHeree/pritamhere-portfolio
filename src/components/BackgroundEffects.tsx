"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

interface RainDrop {
  x: number;
  y: number;
  length: number;
  speed: number;
  opacity: number;
  layer: 0 | 1;
}

interface LeafParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  angle: number;
  spin: number;
  swayPhase: number;
  opacity: number;
  tint: string;
}

interface MistCloud {
  x: number;
  y: number;
  rx: number;
  ry: number;
  speed: number;
  opacity: number;
}

/**
 * Restrained Kakashi-inspired atmospheric layer:
 * - Moving blue-grey cloud mist washes
 * - Soft dual-depth rain threads
 * - Drifting muted leaf & warm sunset particles
 * Automatically stops and hides canvas animation under prefers-reduced-motion.
 */
export function BackgroundEffects() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const isMobile = width < 768;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const dropCount = isMobile ? 12 : 28;
    const leafCount = isMobile ? 4 : 8;

    const drops: RainDrop[] = Array.from({ length: dropCount }, (_, i) => {
      const layer = i % 3 === 0 ? 1 : 0;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        length: layer === 1 ? 18 + Math.random() * 20 : 10 + Math.random() * 14,
        speed: layer === 1 ? 2.6 + Math.random() * 1.8 : 1.6 + Math.random() * 1.4,
        opacity: layer === 1 ? 0.07 + Math.random() * 0.06 : 0.035 + Math.random() * 0.04,
        layer,
      };
    });

    const leafTints = ["#758B77", "#899DA9", "#D6B68C", "#C5C9C4"];
    const leaves: LeafParticle[] = Array.from({ length: leafCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: 0.2 + Math.random() * 0.3,
      vy: 0.22 + Math.random() * 0.28,
      size: 3.6 + Math.random() * 3.4,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.014,
      swayPhase: Math.random() * Math.PI * 2,
      opacity: 0.13 + Math.random() * 0.13,
      tint: leafTints[i % leafTints.length],
    }));

    const clouds: MistCloud[] = isMobile
      ? []
      : [
          { x: width * 0.2, y: height * 0.18, rx: 280, ry: 75, speed: 0.12, opacity: 0.04 },
          { x: width * 0.72, y: height * 0.26, rx: 320, ry: 85, speed: 0.08, opacity: 0.035 },
        ];

    let frame = 0;

    const tick = () => {
      frame += 1;
      ctx.clearRect(0, 0, width, height);

      // Gentle drifting upper mist clouds
      for (const cloud of clouds) {
        cloud.x += cloud.speed;
        if (cloud.x - cloud.rx > width) cloud.x = -cloud.rx;
        const grad = ctx.createRadialGradient(
          cloud.x,
          cloud.y,
          10,
          cloud.x,
          cloud.y,
          cloud.rx
        );
        grad.addColorStop(0, `rgba(137, 157, 169, ${cloud.opacity})`);
        grad.addColorStop(1, "rgba(21, 27, 32, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.ellipse(cloud.x, cloud.y, cloud.rx, cloud.ry, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // Soft angled rain threads
      ctx.lineWidth = 1;
      for (const drop of drops) {
        ctx.strokeStyle = `rgba(137, 157, 169, ${drop.opacity})`;
        ctx.beginPath();
        ctx.moveTo(drop.x, drop.y);
        ctx.lineTo(drop.x - (drop.layer === 1 ? 3.8 : 2.4), drop.y + drop.length);
        ctx.stroke();

        drop.x -= drop.layer === 1 ? 0.45 : 0.3;
        drop.y += drop.speed;

        if (drop.y > height + 24) {
          drop.y = -30;
          drop.x = Math.random() * (width + 60);
        }
        if (drop.x < -30) {
          drop.x = width + 20;
        }
      }

      // Drifting leaves
      for (const leaf of leaves) {
        const sway = Math.sin(frame * 0.015 + leaf.swayPhase) * 0.32;
        leaf.x += leaf.vx + sway;
        leaf.y += leaf.vy;
        leaf.angle += leaf.spin;

        if (leaf.y > height + 20) {
          leaf.y = -20;
          leaf.x = Math.random() * width;
        }
        if (leaf.x > width + 20) {
          leaf.x = -20;
        }

        ctx.save();
        ctx.translate(leaf.x, leaf.y);
        ctx.rotate(leaf.angle);
        ctx.globalAlpha = leaf.opacity;
        ctx.fillStyle = leaf.tint;
        ctx.beginPath();
        ctx.moveTo(-leaf.size, 0);
        ctx.quadraticCurveTo(0, -leaf.size * 0.72, leaf.size, 0);
        ctx.quadraticCurveTo(0, leaf.size * 0.72, -leaf.size, 0);
        ctx.fill();
        ctx.restore();
      }

      animationId = window.requestAnimationFrame(tick);
    };

    animationId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, [prefersReducedMotion]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div
        className="absolute -top-52 left-1/2 h-[540px] w-[1100px] -translate-x-1/2 rounded-full opacity-40 blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(137, 157, 169, 0.24) 0%, rgba(38, 53, 64, 0.16) 55%, transparent 78%)",
        }}
      />
      <div
        className="absolute top-[38%] -left-44 h-[420px] w-[420px] rounded-full opacity-22 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(117, 139, 119, 0.24) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute -bottom-52 right-[-120px] h-[460px] w-[640px] rounded-full opacity-24 blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(214, 182, 140, 0.22) 0%, rgba(137, 157, 169, 0.09) 55%, transparent 78%)",
        }}
      />

      <div className="bg-calm-grid absolute inset-0 opacity-75" />
      <div className="bg-fine-grain absolute inset-0 opacity-65" />

      <svg
        viewBox="0 0 1440 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute bottom-0 left-0 w-full opacity-[0.075]"
        preserveAspectRatio="none"
      >
        <path
          d="M0 185 C220 135, 390 190, 630 130 C830 80, 1040 160, 1250 112 C1335 94, 1395 112, 1440 124 L1440 240 L0 240 Z"
          fill="#899DA9"
        />
        <path
          d="M0 205 C290 168, 520 206, 770 164 C1000 126, 1230 185, 1440 156 L1440 240 L0 240 Z"
          fill="#758B77"
        />
      </svg>

      {!prefersReducedMotion && (
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      )}
    </div>
  );
}

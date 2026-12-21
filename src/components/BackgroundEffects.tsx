"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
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
  const pathname = usePathname();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const isProjects = pathname.startsWith("/projects");
  const isResearch = pathname.startsWith("/research");
  const isContact = pathname.startsWith("/contact");
  const isAbout = pathname.startsWith("/about");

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
      const mobile = width < 768;
      const dpr = mobile ? 1 : Math.min(window.devicePixelRatio || 1, 2);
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

    const leafTints = ["#800E20", "#ABA3A9", "#800E20", "#D8D2D3"];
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
      animationId = window.requestAnimationFrame(tick);
      if (document.visibilityState === "hidden") return;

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
        grad.addColorStop(0, `rgba(171,163,169, ${cloud.opacity})`);
        grad.addColorStop(1, "rgba(17,16,20, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.ellipse(cloud.x, cloud.y, cloud.rx, cloud.ry, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // Soft angled rain threads
      ctx.lineWidth = 1;
      for (const drop of drops) {
        ctx.strokeStyle = `rgba(171,163,169, ${drop.opacity})`;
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
      {/* Upper Calm Blue-Grey Atmosphere (Balanced & subtle per route mood) */}
      <div
        className={`absolute -top-52 left-1/2 h-[540px] w-[1100px] -translate-x-1/2 rounded-full transition-opacity duration-700 ${
          isContact ? "opacity-30" : isAbout ? "opacity-40" : "opacity-35"
        }`}
        style={{
          background: isContact
            ? "radial-gradient(ellipse at center, rgba(128,14,32, 0.24) 0%, rgba(33,17,22, 0.35) 55%, transparent 78%)"
            : "radial-gradient(ellipse at center, rgba(128,14,32, 0.28) 0%, rgba(33,17,22, 0.32) 55%, transparent 78%)",
        }}
      />
      <div
        className="absolute top-[38%] -left-44 h-[420px] w-[420px] rounded-full opacity-22"
        style={{
          background:
            "radial-gradient(circle, rgba(128,14,32, 0.24) 0%, transparent 70%)",
        }}
      />
      <div
        className={`absolute -bottom-52 right-[-120px] h-[460px] w-[640px] rounded-full transition-opacity duration-700 ${
          isContact ? "opacity-42" : "opacity-24"
        }`}
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(128,14,32, 0.24) 0%, rgba(171,163,169, 0.09) 55%, transparent 78%)",
        }}
      />

      {/* Focused Technical Grid on Projects vs Calm Subtle Texture Elsewhere */}
      <div
        className={`bg-calm-grid absolute inset-0 transition-opacity duration-700 ${
          isProjects ? "opacity-95" : "opacity-70"
        }`}
      />
      <div className="bg-fine-grain absolute inset-0 opacity-65" />

      {/* Research Route: Subtle Vector Constellation Graph */}
      {isResearch ? (
        <svg
          viewBox="0 0 1200 700"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute inset-0 h-full w-full opacity-[0.14]"
          preserveAspectRatio="xMidYMid slice"
        >
          <path
            d="M140 160 L380 240 L640 150 L920 260 L1080 180 M380 240 L500 440 L820 390 L920 260"
            stroke="#ABA3A9"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <circle cx="140" cy="160" r="3" fill="#800E20" />
          <circle cx="380" cy="240" r="3.5" fill="#ABA3A9" />
          <circle cx="640" cy="150" r="3" fill="#800E20" />
          <circle cx="920" cy="260" r="3.5" fill="#800E20" />
          <circle cx="500" cy="440" r="3" fill="#ABA3A9" />
          <circle cx="820" cy="390" r="3" fill="#D8D2D3" />
        </svg>
      ) : null}

      {/* Subtle dark red cloud motif silhouettes drifting calmly along the horizon */}
      <svg
        viewBox="0 0 260 110"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute right-[-36px] bottom-10 hidden h-28 w-64 opacity-[0.11] md:block"
        aria-hidden="true"
      >
        <path
          d="M36 78 C18 78, 12 58, 28 50 C26 32, 46 22, 62 34 C72 18, 98 20, 108 36 C126 26, 152 34, 158 50 C176 46, 198 52, 206 66 C222 62, 240 70, 238 82 C236 92, 224 94, 210 94 L46 94 C40 94, 38 86, 36 78 Z"
          fill="#3D1019"
          stroke="#800E20"
          strokeOpacity="0.65"
          strokeWidth="1.6"
        />
        <path
          d="M84 56 C76 56, 72 64, 78 70 C84 76, 94 72, 92 64"
          stroke="#800E20"
          strokeOpacity="0.55"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M150 64 C142 64, 138 72, 144 78 C150 84, 160 80, 158 72"
          stroke="#800E20"
          strokeOpacity="0.55"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
      <svg
        viewBox="0 0 260 110"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute bottom-24 left-[-44px] hidden h-24 w-56 scale-x-[-1] opacity-[0.09] lg:block"
        aria-hidden="true"
      >
        <path
          d="M36 78 C18 78, 12 58, 28 50 C26 32, 46 22, 62 34 C72 18, 98 20, 108 36 C126 26, 152 34, 158 50 C176 46, 198 52, 206 66 C222 62, 240 70, 238 82 C236 92, 224 94, 210 94 L46 94 C40 94, 38 86, 36 78 Z"
          fill="#211116"
          stroke="#800E20"
          strokeOpacity="0.72"
          strokeWidth="1.6"
        />
      </svg>

      <svg
        viewBox="0 0 1440 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute bottom-0 left-0 w-full opacity-[0.075]"
        preserveAspectRatio="none"
      >
        <path
          d="M0 185 C220 135, 390 190, 630 130 C830 80, 1040 160, 1250 112 C1335 94, 1395 112, 1440 124 L1440 240 L0 240 Z"
          fill="#ABA3A9"
        />
        <path
          d="M0 205 C290 168, 520 206, 770 164 C1000 126, 1230 185, 1440 156 L1440 240 L0 240 Z"
          fill="#800E20"
        />
      </svg>

      {!prefersReducedMotion && (
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      )}
    </div>
  );
}

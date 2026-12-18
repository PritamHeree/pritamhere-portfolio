"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import * as THREE from "three";

/**
 * Refined Kakashi & Itachi-inspired static SVG fallback for initial hydration,
 * compact mobile viewports, prefers-reduced-motion, or WebGL fallback.
 */
export function QuietOrbitFallback() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -inset-x-4 -inset-y-8 -z-10 flex items-center justify-center opacity-85 sm:-inset-x-10 sm:-inset-y-12"
    >
      <svg
        viewBox="0 0 420 420"
        className="h-full w-full max-w-[520px]"
        fill="none"
      >
        <defs>
          <radialGradient id="shinobi-halo-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#829AA8" stopOpacity="0.16" />
            <stop offset="48%" stopColor="#A83B40" stopOpacity="0.09" />
            <stop offset="72%" stopColor="#D5B68E" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#151B20" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="210" cy="210" r="196" fill="url(#shinobi-halo-glow)" />
        {/* Twin silver-slate seal rings */}
        <circle
          cx="210"
          cy="210"
          r="176"
          stroke="#C5CBC9"
          strokeOpacity="0.28"
          strokeWidth="1"
          strokeDasharray="18 8 4 8"
        />
        <ellipse
          cx="210"
          cy="210"
          rx="186"
          ry="74"
          transform="rotate(-22 210 210)"
          stroke="#829AA8"
          strokeOpacity="0.34"
          strokeWidth="1"
        />
        {/* Subtle muted-crimson triad iris arc */}
        <circle
          cx="210"
          cy="210"
          r="138"
          stroke="#A83B40"
          strokeOpacity="0.32"
          strokeWidth="1.2"
          strokeDasharray="36 18"
        />
        {/* Quiet Raikiri silver-mist filament */}
        <path
          d="M58 170 L84 156 L79 168 L108 148 L100 164 L126 150"
          stroke="#B6D4E3"
          strokeOpacity="0.45"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <path
          d="M362 246 L336 260 L341 248 L314 268 L322 252 L296 266"
          stroke="#B6D4E3"
          strokeOpacity="0.4"
          strokeWidth="1"
          strokeLinecap="round"
        />
        {/* Three calm crow feather silhouettes */}
        <path
          d="M334 86 C356 80 374 96 364 114 C350 104 340 102 326 106 C332 98 332 92 334 86 Z"
          fill="#1B2127"
          stroke="#C5CBC9"
          strokeOpacity="0.3"
          strokeWidth="0.8"
        />
        <path
          d="M78 308 C58 318 46 304 54 286 C66 294 76 296 90 290 C84 298 82 303 78 308 Z"
          fill="#1B2127"
          stroke="#A83B40"
          strokeOpacity="0.38"
          strokeWidth="0.8"
        />
        <path
          d="M322 332 C340 342 358 334 352 318 C339 322 330 322 318 316 C320 322 321 327 322 332 Z"
          fill="#1B2127"
          stroke="#788F7B"
          strokeOpacity="0.35"
          strokeWidth="0.8"
        />
      </svg>
    </div>
  );
}

function createSoftParticleTexture(): THREE.CanvasTexture | null {
  const canvas = document.createElement("canvas");
  canvas.width = 32;
  canvas.height = 32;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const grad = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
  grad.addColorStop(0, "rgba(233, 232, 224, 1)");
  grad.addColorStop(0.35, "rgba(197, 203, 201, 0.56)");
  grad.addColorStop(1, "rgba(21, 27, 32, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 32, 32);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

/**
 * Procedural curved obsidian feather blade representing Itachi's quiet crows
 * carried gently through Leaf-village wind behind the portrait.
 */
function createFeatherGeometry(): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(0, -0.22);
  shape.bezierCurveTo(0.065, -0.1, 0.085, 0.06, 0.025, 0.21);
  shape.quadraticCurveTo(0, 0.26, -0.02, 0.21);
  shape.bezierCurveTo(-0.075, 0.05, -0.055, -0.09, 0, -0.22);

  const geo = new THREE.ShapeGeometry(shape, 10);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    // Slight natural arch along spine and barb curve
    const z = Math.sin(y * 6.5) * 0.028 + x * x * 1.6;
    pos.setZ(i, z);
  }
  geo.computeVertexNormals();
  return geo;
}

/**
 * Generates a delicate jagged Raikiri / Chidori arc filament along a partial ring.
 */
function buildLightningArcPoints(
  radius: number,
  startAngle: number,
  span: number,
  segments: number,
  jitterSeed: number
): Float32Array {
  const arr = new Float32Array((segments + 1) * 3);
  for (let i = 0; i <= segments; i++) {
    const u = i / segments;
    const envelope = Math.sin(u * Math.PI);
    const angle = startAngle + u * span;
    const wave =
      (Math.sin(i * 4.7 + jitterSeed * 2.1) * 0.085 +
        Math.cos(i * 9.3 + jitterSeed * 1.3) * 0.045) *
      envelope;
    const r = radius + wave;
    arr[i * 3] = Math.cos(angle) * r;
    arr[i * 3 + 1] = Math.sin(angle) * r;
    arr[i * 3 + 2] = Math.sin(i * 3.1 + jitterSeed) * 0.11 * envelope;
  }
  return arr;
}

/**
 * "QUIET SHINOBI HALO": Tasteful Kakashi Hatake & Itachi Uchiha-inspired Three.js aura
 * behind the hero portrait:
 * - Etched silver-slate seal rings + calm Raikiri/Chidori whisper lightning filaments (Kakashi)
 * - Stylized orbiting obsidian crow feathers + restrained muted-crimson triad ring (Itachi)
 * - Drifting muted Leaf sage motes + warm champagne dust (Calm in Chaos)
 */
export function QuietOrbitCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [fallbackActive, setFallbackActive] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const container = containerRef.current;
    if (!container) return;

    const isDesktopViewport = window.matchMedia("(min-width: 768px)").matches;
    if (!isDesktopViewport) {
      const id = window.requestAnimationFrame(() => setFallbackActive(true));
      return () => window.cancelAnimationFrame(id);
    }

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "low-power",
      });
    } catch {
      const id = window.requestAnimationFrame(() => setFallbackActive(true));
      return () => window.cancelAnimationFrame(id);
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      36,
      Math.max(container.clientWidth, 1) / Math.max(container.clientHeight, 1),
      0.1,
      40
    );
    camera.position.set(0, 0, 5.65);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0x829aa8, 1.15);
    scene.add(ambient);

    const silverKeyLight = new THREE.DirectionalLight(0xd9e4eb, 1.7);
    silverKeyLight.position.set(-4, 3.8, 5);
    scene.add(silverKeyLight);

    const crimsonWhisperLight = new THREE.PointLight(0xa83b40, 2.3, 12);
    crimsonWhisperLight.position.set(-2.5, -1.8, 2.6);
    scene.add(crimsonWhisperLight);

    const warmRimLight = new THREE.PointLight(0xd5b68e, 3.1, 14);
    warmRimLight.position.set(2.8, 1.9, 3.2);
    scene.add(warmRimLight);

    const haloGroup = new THREE.Group();
    scene.add(haloGroup);

    // 1. Outer silver seal ring (Kakashi's calm precision)
    const outerRingGeo = new THREE.TorusGeometry(2.32, 0.012, 16, 128);
    const outerRingMat = new THREE.MeshStandardMaterial({
      color: 0xc5cbc9,
      metalness: 0.85,
      roughness: 0.2,
      transparent: true,
      opacity: 0.72,
    });
    const outerRing = new THREE.Mesh(outerRingGeo, outerRingMat);
    outerRing.rotation.set(0.22, -0.18, 0);
    haloGroup.add(outerRing);

    // Etched tactical compass ticks along the outer seal ring (24 notches)
    const tickGeo = new THREE.BoxGeometry(0.018, 0.13, 0.012);
    const tickMat = new THREE.MeshStandardMaterial({
      color: 0xd5b68e,
      metalness: 0.75,
      roughness: 0.25,
      transparent: true,
      opacity: 0.65,
    });
    const tickRing = new THREE.Group();
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      const tick = new THREE.Mesh(tickGeo, tickMat);
      const long = i % 6 === 0;
      tick.scale.set(long ? 1.4 : 0.85, long ? 1.45 : 0.75, 1);
      tick.position.set(Math.cos(a) * 2.32, Math.sin(a) * 2.32, 0);
      tick.rotation.z = a - Math.PI * 0.5;
      tickRing.add(tick);
    }
    tickRing.rotation.set(0.22, -0.18, 0);
    haloGroup.add(tickRing);

    // 2. Restrained deep-crimson inner triad ring (subtle Itachi Uchiha motif)
    const crimsonGroup = new THREE.Group();
    const crimsonRingGeo = new THREE.TorusGeometry(1.78, 0.015, 16, 112);
    const crimsonRingMat = new THREE.MeshStandardMaterial({
      color: 0xa83b40,
      emissive: 0x611b1e,
      emissiveIntensity: 0.55,
      metalness: 0.7,
      roughness: 0.28,
      transparent: true,
      opacity: 0.62,
    });
    const crimsonRing = new THREE.Mesh(crimsonRingGeo, crimsonRingMat);
    crimsonGroup.add(crimsonRing);

    // Three refined swept crescent blades orbiting the crimson ring (abstract Mangekyo silhouette, zero loud eyeball)
    const bladeShape = new THREE.Shape();
    bladeShape.moveTo(0, 0);
    bladeShape.quadraticCurveTo(0.24, 0.14, 0.18, 0.44);
    bladeShape.quadraticCurveTo(0.06, 0.22, 0, 0);
    const bladeGeo = new THREE.ShapeGeometry(bladeShape, 12);
    const bladeMat = new THREE.MeshStandardMaterial({
      color: 0x161b21,
      emissive: 0x7b282c,
      emissiveIntensity: 0.35,
      metalness: 0.8,
      roughness: 0.22,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.78,
    });
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2;
      const blade = new THREE.Mesh(bladeGeo, bladeMat);
      blade.position.set(Math.cos(a) * 1.62, Math.sin(a) * 1.62, 0.02);
      blade.rotation.z = a + 0.52;
      crimsonGroup.add(blade);
    }
    crimsonGroup.rotation.set(0.32, 0.45, -0.3);
    haloGroup.add(crimsonGroup);

    // 3. Inclined rain-blue steel orbital ring (Kakashi silver-rain palette)
    const rainRingGeo = new THREE.TorusGeometry(2.04, 0.011, 14, 112);
    const rainRingMat = new THREE.MeshStandardMaterial({
      color: 0x829aa8,
      metalness: 0.78,
      roughness: 0.22,
      transparent: true,
      opacity: 0.6,
    });
    const rainRing = new THREE.Mesh(rainRingGeo, rainRingMat);
    rainRing.rotation.set(-0.92, 0.58, 0.34);
    haloGroup.add(rainRing);

    // 4. Three quiet Raikiri / Chidori whisper-lightning filament arcs
    const arcSpecs = [
      { radius: 2.16, start: 0.3, span: 1.3, segs: 20, seed: 1.2 },
      { radius: 2.24, start: 2.55, span: 1.15, segs: 18, seed: 3.8 },
      { radius: 1.92, start: 4.55, span: 1.1, segs: 18, seed: 6.4 },
    ];
    const lightningArcs: THREE.Line[] = [];
    const lightningMat = new THREE.LineBasicMaterial({
      color: 0xb6d4e3,
      transparent: true,
      opacity: 0.44,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    for (const spec of arcSpecs) {
      const geo = new THREE.BufferGeometry();
      geo.setAttribute(
        "position",
        new THREE.BufferAttribute(
          buildLightningArcPoints(spec.radius, spec.start, spec.span, spec.segs, spec.seed),
          3
        )
      );
      const arc = new THREE.Line(geo, lightningMat);
      arc.rotation.set(0.28, -0.22, spec.seed * 0.4);
      lightningArcs.push(arc);
      haloGroup.add(arc);
    }

    // 5. 20 Stylized Obsidian Crow Feathers (Itachi motif drifting quietly around the portrait)
    const featherGeo = createFeatherGeometry();
    const featherMat = new THREE.MeshStandardMaterial({
      color: 0x181d24,
      emissive: 0x262127,
      emissiveIntensity: 0.35,
      metalness: 0.72,
      roughness: 0.32,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.88,
    });
    const featherRimMat = new THREE.MeshStandardMaterial({
      color: 0x2b2328,
      emissive: 0x8a3035,
      emissiveIntensity: 0.28,
      metalness: 0.76,
      roughness: 0.28,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.86,
    });

    interface FeatherState {
      mesh: THREE.Mesh;
      angle: number;
      speed: number;
      radius: number;
      yAmp: number;
      phase: number;
      spinSpeed: number;
    }
    const feathers: FeatherState[] = [];
    for (let i = 0; i < 20; i++) {
      const mesh = new THREE.Mesh(
        featherGeo,
        i % 4 === 0 ? featherRimMat : featherMat
      );
      const scale = 0.62 + (i % 5) * 0.14;
      mesh.scale.set(scale, scale, scale);
      haloGroup.add(mesh);
      feathers.push({
        mesh,
        angle: (i / 20) * Math.PI * 2,
        speed: 0.14 + (i % 4) * 0.045,
        radius: 1.75 + (i % 6) * 0.15,
        yAmp: 0.45 + (i % 5) * 0.18,
        phase: i * 0.9,
        spinSpeed: (i % 2 === 0 ? 1 : -1) * (0.45 + (i % 3) * 0.2),
      });
    }

    // 6. Calm dust, ember & Leaf-sage motes (96 points)
    const particleCount = 96;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const colSilver = new THREE.Color(0xc5cbc9);
    const colSage = new THREE.Color(0x788f7b);
    const colGold = new THREE.Color(0xd5b68e);
    const colCrimson = new THREE.Color(0xb84a4f);
    for (let i = 0; i < particleCount; i++) {
      const radius = 1.45 + (i % 8) * 0.17;
      const theta = (i / particleCount) * Math.PI * 2;
      const phi = ((i * 1.618) % 1) * Math.PI - Math.PI * 0.5;
      positions[i * 3] = radius * Math.cos(theta) * Math.cos(phi);
      positions[i * 3 + 1] = radius * Math.sin(phi) * 0.85;
      positions[i * 3 + 2] = radius * Math.sin(theta) * Math.cos(phi);

      const pick =
        i % 9 === 0
          ? colCrimson
          : i % 5 === 0
            ? colSage
            : i % 3 === 0
              ? colGold
              : colSilver;
      colors[i * 3] = pick.r;
      colors[i * 3 + 1] = pick.g;
      colors[i * 3 + 2] = pick.b;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );
    particlesGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const particleTexture = createSoftParticleTexture();
    const particlesMat = new THREE.PointsMaterial({
      size: 0.056,
      vertexColors: true,
      map: particleTexture,
      transparent: true,
      opacity: 0.62,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(particlesGeo, particlesMat);
    haloGroup.add(particles);

    const targetPointer = { x: 0, y: 0 };
    const currentPointer = { x: 0, y: 0 };
    let boostVelocity = 0;
    let accumImpulse = 0;
    let pulseScale = 0;
    let lightningFlare = 0;
    let isVisible = true;
    let rafId = 0;
    let lastJitter = 0;
    const startTime = performance.now();

    const onPointerMove = (e: PointerEvent) => {
      targetPointer.x = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      targetPointer.y = (e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1;
    };

    const onPulse = () => {
      boostVelocity = Math.min(boostVelocity + 0.11, 0.22);
      pulseScale = 0.075;
      lightningFlare = 1.0;
    };

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry || !renderer) return;
      const width = Math.max(entry.contentRect.width, 1);
      const height = Math.max(entry.contentRect.height, 1);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    });
    resizeObserver.observe(container);

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    visibilityObserver.observe(container);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("quiet-orbit-pulse", onPulse);

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (!isVisible || document.visibilityState === "hidden" || !renderer) return;

      const t = (performance.now() - startTime) * 0.001;

      currentPointer.x += (targetPointer.x - currentPointer.x) * 0.055;
      currentPointer.y += (targetPointer.y - currentPointer.y) * 0.055;
      accumImpulse += boostVelocity;
      boostVelocity *= 0.94;
      pulseScale *= 0.92;
      lightningFlare *= 0.93;

      const scaleFactor = 1 + pulseScale;
      haloGroup.scale.set(scaleFactor, scaleFactor, scaleFactor);
      haloGroup.rotation.y = t * 0.08 + currentPointer.x * 0.34 + accumImpulse * 0.65;
      haloGroup.rotation.x = Math.sin(t * 0.18) * 0.08 + currentPointer.y * 0.22;

      outerRing.rotation.z = t * 0.06;
      tickRing.rotation.z = -t * 0.045;
      crimsonGroup.rotation.z = -0.3 - t * 0.14 - accumImpulse * 0.9;
      crimsonRingMat.emissiveIntensity = 0.55 + lightningFlare * 0.9;
      rainRing.rotation.z = 0.34 + t * 0.085;

      // Calm periodic Chidori shimmer (~every 0.14s only, ultra-lightweight CPU)
      if (t - lastJitter > 0.14) {
        lastJitter = t;
        for (let idx = 0; idx < lightningArcs.length; idx++) {
          const spec = arcSpecs[idx];
          const posAttr = lightningArcs[idx].geometry.getAttribute(
            "position"
          ) as THREE.BufferAttribute;
          const updated = buildLightningArcPoints(
            spec.radius,
            spec.start + t * (idx % 2 === 0 ? 0.12 : -0.1),
            spec.span,
            spec.segs,
            spec.seed + t * 3.8
          );
          posAttr.array.set(updated);
          posAttr.needsUpdate = true;
        }
      }
      lightningMat.opacity =
        0.28 + Math.abs(Math.sin(t * 1.4)) * 0.22 + lightningFlare * 0.45;

      // Drift obsidian crow feathers smoothly around the halo
      for (let i = 0; i < feathers.length; i++) {
        const f = feathers[i];
        const a = f.angle + t * f.speed + accumImpulse * 0.45;
        const r = f.radius + Math.sin(t * 0.7 + f.phase) * 0.14;
        f.mesh.position.set(
          Math.cos(a) * r,
          Math.sin(a * 0.85 + f.phase) * f.yAmp + Math.cos(t * 0.45 + f.phase) * 0.18,
          Math.sin(a) * r * 0.58
        );
        f.mesh.rotation.set(
          Math.sin(t * f.spinSpeed + f.phase) * 0.8,
          a + Math.PI * 0.5,
          Math.cos(t * f.spinSpeed * 0.7 + f.phase) * 0.9
        );
      }

      particles.rotation.y = t * 0.045;
      particles.rotation.x = Math.sin(t * 0.14) * 0.05;

      warmRimLight.position.x = 2.6 + currentPointer.x * 1.1;
      warmRimLight.position.y = 1.7 - currentPointer.y * 0.9;
      crimsonWhisperLight.intensity = 2.1 + lightningFlare * 2.2;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("quiet-orbit-pulse", onPulse);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();

      if (renderer) {
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
        renderer.dispose();
      }

      scene.traverse((obj) => {
        if (
          obj instanceof THREE.Mesh ||
          obj instanceof THREE.Points ||
          obj instanceof THREE.Line ||
          obj instanceof THREE.LineSegments
        ) {
          obj.geometry.dispose();
          const mat = obj.material;
          if (Array.isArray(mat)) {
            mat.forEach((m) => m.dispose());
          } else {
            mat.dispose();
          }
        }
      });
      particleTexture?.dispose();
    };
  }, [prefersReducedMotion]);

  if (fallbackActive || prefersReducedMotion) {
    return <QuietOrbitFallback />;
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute -inset-x-6 -inset-y-10 -z-10 opacity-95 lg:-inset-x-10 lg:-inset-y-12"
    />
  );
}

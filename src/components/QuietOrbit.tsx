"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import * as THREE from "three";

/**
 * Refined static crimson-eclipse SVG fallback used during initial hydration,
 * on compact mobile viewports, when prefers-reduced-motion is enabled,
 * or if WebGL context initialization fails.
 */
export function QuietOrbitFallback() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -inset-x-4 -inset-y-8 z-0 flex items-center justify-center opacity-90 sm:-inset-x-10 sm:-inset-y-12"
    >
      <svg
        viewBox="0 0 420 420"
        className="h-full w-full max-w-[540px]"
        fill="none"
      >
        <defs>
          <radialGradient id="crimson-eclipse-glow" cx="50%" cy="50%" r="50%">
            <stop offset="36%" stopColor="#08080B" stopOpacity="1" />
            <stop offset="56%" stopColor="#6F1528" stopOpacity="0.46" />
            <stop offset="72%" stopColor="#B9233D" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#08080B" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="210" cy="210" r="196" fill="url(#crimson-eclipse-glow)" />
        <circle
          cx="210"
          cy="210"
          r="178"
          stroke="#ADB3BD"
          strokeOpacity="0.28"
          strokeWidth="1"
          strokeDasharray="20 8 4 8"
        />
        <ellipse
          cx="210"
          cy="210"
          rx="186"
          ry="72"
          transform="rotate(-20 210 210)"
          stroke="#ADB3BD"
          strokeOpacity="0.32"
          strokeWidth="1"
        />
        <circle
          cx="210"
          cy="210"
          r="138"
          stroke="#B9233D"
          strokeOpacity="0.52"
          strokeWidth="1.4"
        />
        <circle
          cx="210"
          cy="210"
          r="124"
          stroke="#6F1528"
          strokeOpacity="0.44"
          strokeWidth="1"
          strokeDasharray="40 20"
        />
        <path
          d="M336 86 C356 80 374 96 364 114 C350 104 340 102 326 106 C332 98 332 92 336 86 Z"
          fill="#151116"
          stroke="#ADB3BD"
          strokeOpacity="0.3"
          strokeWidth="0.8"
        />
        <path
          d="M78 308 C58 318 46 304 54 286 C66 294 76 296 90 290 C84 298 82 303 78 308 Z"
          fill="#151116"
          stroke="#B9233D"
          strokeOpacity="0.48"
          strokeWidth="0.8"
        />
      </svg>
    </div>
  );
}

function createSoftGlowTexture(): THREE.CanvasTexture | null {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 30);
  grad.addColorStop(0, "rgba(208, 74, 87, 0.44)");
  grad.addColorStop(0.35, "rgba(185, 35, 61, 0.18)");
  grad.addColorStop(0.68, "rgba(111, 21, 40, 0.06)");
  grad.addColorStop(0.95, "rgba(8, 8, 11, 0)");
  grad.addColorStop(1, "rgba(8, 8, 11, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function createFeatherGeometry(): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(0, -0.22);
  shape.bezierCurveTo(0.062, -0.1, 0.082, 0.06, 0.022, 0.21);
  shape.quadraticCurveTo(0, 0.25, -0.018, 0.21);
  shape.bezierCurveTo(-0.072, 0.05, -0.052, -0.09, 0, -0.22);

  const geo = new THREE.ShapeGeometry(shape, 10);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    pos.setZ(i, Math.sin(y * 6.5) * 0.026 + x * x * 1.5);
  }
  geo.computeVertexNormals();
  return geo;
}

/**
 * Crimson-and-Obsidian 3D Eclipse Orbital Sculpture behind the hero portrait.
 * Combines moonlight-silver precision rings, a muted-crimson corona halo,
 * abstract triad crescents, and 16 slowly drifting obsidian crow feathers.
 */
export function QuietOrbitCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [fallbackActive, setFallbackActive] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const container = containerRef.current;
    if (!container) return;

    if (!window.matchMedia("(min-width: 768px)").matches) {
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
    camera.position.set(0, 0, 5.75);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0x28131b, 1.1));

    const moonKey = new THREE.DirectionalLight(0xadb3bd, 1.9);
    moonKey.position.set(3.6, 4.0, 5.0);
    scene.add(moonKey);

    const crimsonRim = new THREE.PointLight(0xb9233d, 4.4, 14);
    crimsonRim.position.set(-2.4, 0.8, 2.4);
    scene.add(crimsonRim);

    const scarletLight = new THREE.PointLight(0xd04a57, 2.5, 12);
    scarletLight.position.set(2.6, -1.6, 2.8);
    scene.add(scarletLight);

    const haloGroup = new THREE.Group();
    scene.add(haloGroup);

    // Soft atmospheric eclipse corona glow
    const glowTexture = createSoftGlowTexture();
    const glowMat = new THREE.SpriteMaterial({
      map: glowTexture,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const coronaSprite = new THREE.Sprite(glowMat);
    coronaSprite.scale.set(4.5, 4.5, 1);
    coronaSprite.position.set(0, 0, -0.5);
    haloGroup.add(coronaSprite);

    // Outer moonlight-silver ring with subtle etched compass ticks
    const outerRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.3, 0.012, 16, 128),
      new THREE.MeshStandardMaterial({
        color: 0xadb3bd,
        metalness: 0.88,
        roughness: 0.18,
        transparent: true,
        opacity: 0.7,
      })
    );
    outerRing.rotation.set(0.22, -0.18, 0);
    haloGroup.add(outerRing);

    const tickGeo = new THREE.BoxGeometry(0.016, 0.12, 0.012);
    const tickMat = new THREE.MeshStandardMaterial({
      color: 0xadb3bd,
      metalness: 0.8,
      roughness: 0.24,
      transparent: true,
      opacity: 0.55,
    });
    const tickRing = new THREE.Group();
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      const tick = new THREE.Mesh(tickGeo, tickMat);
      const major = i % 6 === 0;
      tick.scale.set(major ? 1.35 : 0.8, major ? 1.45 : 0.7, 1);
      tick.position.set(Math.cos(a) * 2.3, Math.sin(a) * 2.3, 0);
      tick.rotation.z = a - Math.PI * 0.5;
      tickRing.add(tick);
    }
    tickRing.rotation.set(0.22, -0.18, 0);
    haloGroup.add(tickRing);

    // Primary crimson eclipse ring
    const eclipseRingMat = new THREE.MeshStandardMaterial({
      color: 0xb9233d,
      emissive: 0x6f1528,
      emissiveIntensity: 0.85,
      metalness: 0.74,
      roughness: 0.24,
      transparent: true,
      opacity: 0.88,
    });
    const eclipseRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.82, 0.016, 18, 128),
      eclipseRingMat
    );
    eclipseRing.rotation.set(0.28, 0.38, -0.25);
    haloGroup.add(eclipseRing);

    // Sculpted inner triad crescents (abstract geometric symmetry)
    const triadGroup = new THREE.Group();
    const bladeShape = new THREE.Shape();
    bladeShape.moveTo(0, 0);
    bladeShape.quadraticCurveTo(0.24, 0.13, 0.17, 0.42);
    bladeShape.quadraticCurveTo(0.05, 0.21, 0, 0);
    const bladeGeo = new THREE.ShapeGeometry(bladeShape, 12);
    const bladeMat = new THREE.MeshStandardMaterial({
      color: 0x151116,
      emissive: 0xb9233d,
      emissiveIntensity: 0.42,
      metalness: 0.8,
      roughness: 0.22,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.84,
    });
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2;
      const blade = new THREE.Mesh(bladeGeo, bladeMat);
      blade.position.set(Math.cos(a) * 1.62, Math.sin(a) * 1.62, -0.04);
      blade.rotation.z = a + 0.54;
      triadGroup.add(blade);
    }
    triadGroup.rotation.set(0.28, 0.38, -0.25);
    haloGroup.add(triadGroup);

    // Inclined moonlight-silver steel ring
    const inclinedRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.08, 0.01, 14, 112),
      new THREE.MeshStandardMaterial({
        color: 0x999096,
        metalness: 0.84,
        roughness: 0.22,
        transparent: true,
        opacity: 0.55,
      })
    );
    inclinedRing.rotation.set(-0.92, 0.56, 0.32);
    haloGroup.add(inclinedRing);

    // 16 drifting obsidian crow feathers
    const featherGeo = createFeatherGeometry();
    const featherDarkMat = new THREE.MeshStandardMaterial({
      color: 0x151116,
      emissive: 0x28131b,
      emissiveIntensity: 0.3,
      metalness: 0.72,
      roughness: 0.34,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.9,
    });
    const featherRimMat = new THREE.MeshStandardMaterial({
      color: 0x28131b,
      emissive: 0x6f1528,
      emissiveIntensity: 0.42,
      metalness: 0.78,
      roughness: 0.26,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.88,
    });

    interface FeatherState {
      mesh: THREE.Mesh;
      angle: number;
      speed: number;
      radius: number;
      yAmp: number;
      phase: number;
      spin: number;
    }
    const feathers: FeatherState[] = [];
    for (let i = 0; i < 16; i++) {
      const mesh = new THREE.Mesh(
        featherGeo,
        i % 4 === 0 ? featherRimMat : featherDarkMat
      );
      const scale = 0.62 + (i % 4) * 0.14;
      mesh.scale.set(scale, scale, scale);
      haloGroup.add(mesh);
      feathers.push({
        mesh,
        angle: (i / 16) * Math.PI * 2,
        speed: 0.11 + (i % 4) * 0.032,
        radius: 1.84 + (i % 5) * 0.16,
        yAmp: 0.42 + (i % 4) * 0.18,
        phase: i * 1.05,
        spin: (i % 2 === 0 ? 1 : -1) * (0.35 + (i % 3) * 0.16),
      });
    }

    const targetPtr = { x: 0, y: 0 };
    const currPtr = { x: 0, y: 0 };
    let pulseVel = 0;
    let accumSpin = 0;
    let flare = 0;
    let isVisible = true;
    let rafId = 0;
    const startTime = performance.now();

    const onPointerMove = (e: PointerEvent) => {
      targetPtr.x = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      targetPtr.y = (e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1;
    };

    const onPulse = () => {
      pulseVel = Math.min(pulseVel + 0.1, 0.2);
      flare = 1.0;
    };

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry || !renderer) return;
      const w = Math.max(entry.contentRect.width, 1);
      const h = Math.max(entry.contentRect.height, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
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
      currPtr.x += (targetPtr.x - currPtr.x) * 0.05;
      currPtr.y += (targetPtr.y - currPtr.y) * 0.05;
      accumSpin += pulseVel;
      pulseVel *= 0.94;
      flare *= 0.93;

      haloGroup.rotation.y = t * 0.06 + currPtr.x * 0.3 + accumSpin * 0.55;
      haloGroup.rotation.x = Math.sin(t * 0.15) * 0.07 + currPtr.y * 0.2;

      outerRing.rotation.z = t * 0.05;
      tickRing.rotation.z = -t * 0.04;
      inclinedRing.rotation.z = 0.32 + t * 0.07;
      triadGroup.rotation.z = -0.25 - t * 0.12 - accumSpin * 0.95;

      eclipseRingMat.emissiveIntensity = 0.8 + Math.sin(t * 0.9) * 0.15 + flare * 0.95;
      glowMat.opacity = 0.62 + Math.sin(t * 0.9) * 0.08 + flare * 0.28;
      crimsonRim.intensity = 4.0 + flare * 3.0;
      crimsonRim.position.x = -2.2 + currPtr.x * 1.2;
      crimsonRim.position.y = 0.8 - currPtr.y * 0.9;

      for (let i = 0; i < feathers.length; i++) {
        const f = feathers[i];
        const a = f.angle + t * f.speed + accumSpin * 0.35;
        const r = f.radius + Math.sin(t * 0.65 + f.phase) * 0.12;
        f.mesh.position.set(
          Math.cos(a) * r,
          Math.sin(a * 0.8 + f.phase) * f.yAmp,
          Math.sin(a) * r * 0.55
        );
        f.mesh.rotation.set(
          Math.sin(t * f.spin + f.phase) * 0.65,
          a + Math.PI * 0.5,
          Math.cos(t * f.spin * 0.7 + f.phase) * 0.75
        );
      }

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
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          const m = obj.material;
          if (Array.isArray(m)) m.forEach((x) => x.dispose());
          else m.dispose();
        }
      });
      glowTexture?.dispose();
    };
  }, [prefersReducedMotion]);

  if (fallbackActive || prefersReducedMotion) return <QuietOrbitFallback />;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute -inset-x-6 -inset-y-10 z-0 opacity-95 lg:-inset-x-12 lg:-inset-y-14"
    />
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import * as THREE from "three";

/**
 * Refined static orbital fallback used during initial hydration,
 * on compact mobile viewports, when prefers-reduced-motion is enabled,
 * or if WebGL context initialization fails.
 */
export function QuietOrbitFallback() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -inset-x-14 -inset-y-12 -z-10 flex items-center justify-center opacity-75"
    >
      <svg
        viewBox="0 0 420 420"
        className="h-full w-full max-w-[520px]"
        fill="none"
      >
        <defs>
          <radialGradient id="orbit-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#829AA8" stopOpacity="0.16" />
            <stop offset="55%" stopColor="#D5B68E" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#151B20" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="210" cy="210" r="195" fill="url(#orbit-glow)" />
        <ellipse
          cx="210"
          cy="210"
          rx="184"
          ry="74"
          transform="rotate(-24 210 210)"
          stroke="#829AA8"
          strokeOpacity="0.32"
          strokeWidth="1"
        />
        <ellipse
          cx="210"
          cy="210"
          rx="168"
          ry="62"
          transform="rotate(28 210 210)"
          stroke="#C5CBC9"
          strokeOpacity="0.22"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <circle
          cx="210"
          cy="210"
          r="142"
          stroke="#D5B68E"
          strokeOpacity="0.18"
          strokeWidth="1"
        />
        <circle cx="376" cy="138" r="2.5" fill="#D5B68E" fillOpacity="0.7" />
        <circle cx="62" cy="278" r="2" fill="#C5CBC9" fillOpacity="0.6" />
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
  grad.addColorStop(0.35, "rgba(197, 203, 201, 0.55)");
  grad.addColorStop(1, "rgba(21, 27, 32, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 32, 32);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

/**
 * "THE QUIET ORBIT": Lightweight Three.js orbital composition that sits subtly behind
 * the hero portrait, reacting gently to pointer position and scrolling offscreen pause.
 */
export function QuietOrbitCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [fallbackActive, setFallbackActive] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const container = containerRef.current;
    if (!container) return;

    // Keep mobile lightweight with the crisp SVG orbital backdrop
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
    camera.position.set(0, 0, 5.45);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    // Subtle atmospheric lighting
    const ambient = new THREE.AmbientLight(0x829aa8, 1.1);
    scene.add(ambient);

    const coolKeyLight = new THREE.DirectionalLight(0xc5cbc9, 1.6);
    coolKeyLight.position.set(-4, 4, 5);
    scene.add(coolKeyLight);

    const warmRimLight = new THREE.PointLight(0xd5b68e, 3.2, 12);
    warmRimLight.position.set(2.8, 1.8, 3.2);
    scene.add(warmRimLight);

    // Core orbital pivot group
    const orbitGroup = new THREE.Group();
    scene.add(orbitGroup);

    // Ring 1 — Silver Hairline Outer Gimbal Ring
    const ring1Geo = new THREE.TorusGeometry(2.22, 0.015, 16, 128);
    const ring1Mat = new THREE.MeshStandardMaterial({
      color: 0xc5cbc9,
      metalness: 0.78,
      roughness: 0.22,
      transparent: true,
      opacity: 0.72,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.set(1.08, 0.35, -0.2);
    orbitGroup.add(ring1);

    // Ring 2 — Muted Blue Counter-Inclined Orbital Path
    const ring2Geo = new THREE.TorusGeometry(1.9, 0.013, 16, 112);
    const ring2Mat = new THREE.MeshStandardMaterial({
      color: 0x829aa8,
      metalness: 0.72,
      roughness: 0.25,
      transparent: true,
      opacity: 0.65,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.set(-0.85, 0.62, 0.48);
    orbitGroup.add(ring2);

    // Ring 3 — Warm Sunlight Inner Equatorial Ring
    const ring3Geo = new THREE.TorusGeometry(1.56, 0.015, 16, 96);
    const ring3Mat = new THREE.MeshStandardMaterial({
      color: 0xd5b68e,
      metalness: 0.8,
      roughness: 0.2,
      transparent: true,
      opacity: 0.6,
    });
    const ring3 = new THREE.Mesh(ring3Geo, ring3Mat);
    ring3.rotation.set(0.42, -0.78, 0.9);
    orbitGroup.add(ring3);

    // Sculptural Wireframe Torus-Knot Accent (continuous motion & neural-net elegance)
    const coreGeo = new THREE.TorusKnotGeometry(0.92, 0.016, 120, 10, 2, 3);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x829aa8,
      metalness: 0.65,
      roughness: 0.28,
      transparent: true,
      opacity: 0.35,
      wireframe: true,
    });
    const core = new THREE.Mesh(coreGeo, coreMat);
    orbitGroup.add(core);

    // Orbiting Satellite Micro-Nodes
    const nodeGeo = new THREE.SphereGeometry(0.036, 12, 12);
    const nodeWarmMat = new THREE.MeshBasicMaterial({
      color: 0xd5b68e,
      transparent: true,
      opacity: 0.85,
    });
    const nodeLeafMat = new THREE.MeshBasicMaterial({
      color: 0x788f7b,
      transparent: true,
      opacity: 0.8,
    });
    const satelliteA = new THREE.Mesh(nodeGeo, nodeWarmMat);
    const satelliteB = new THREE.Mesh(nodeGeo, nodeLeafMat);
    orbitGroup.add(satelliteA, satelliteB);

    // Ambient Sparse Orbital Dust Particles (72 points)
    const particleCount = 72;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const radius = 1.25 + (i % 7) * 0.19;
      const theta = (i / particleCount) * Math.PI * 2;
      const phi = ((i * 1.618) % 1) * Math.PI - Math.PI * 0.5;
      positions[i * 3] = radius * Math.cos(theta) * Math.cos(phi);
      positions[i * 3 + 1] = radius * Math.sin(phi) * 0.72;
      positions[i * 3 + 2] = radius * Math.sin(theta) * Math.cos(phi);
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );
    const particleTexture = createSoftParticleTexture();
    const particlesMat = new THREE.PointsMaterial({
      size: 0.055,
      color: 0xc5cbc9,
      map: particleTexture,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(particlesGeo, particlesMat);
    orbitGroup.add(particles);

    // Subtle cursor & click-pulse state
    const targetPointer = { x: 0, y: 0 };
    const currentPointer = { x: 0, y: 0 };
    let boostVelocity = 0;
    let accumImpulse = 0;
    let isVisible = true;
    let rafId = 0;
    const startTime = performance.now();

    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      const ny = (e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1;
      targetPointer.x = nx;
      targetPointer.y = ny;
    };

    const onPulse = () => {
      boostVelocity = Math.min(boostVelocity + 0.085, 0.16);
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
      if (!isVisible || !renderer) return;

      const t = (performance.now() - startTime) * 0.001;

      currentPointer.x += (targetPointer.x - currentPointer.x) * 0.05;
      currentPointer.y += (targetPointer.y - currentPointer.y) * 0.05;
      accumImpulse += boostVelocity;
      boostVelocity *= 0.94;

      // Calm idle rotation blended with stronger pointer depth tilt & click impulse
      orbitGroup.rotation.y = t * 0.1 + currentPointer.x * 0.34 + accumImpulse;
      orbitGroup.rotation.x =
        Math.sin(t * 0.16) * 0.1 + currentPointer.y * 0.22;

      ring1.rotation.z = -0.2 + t * 0.08;
      ring2.rotation.y = 0.62 - t * 0.09;
      ring3.rotation.x = 0.42 + Math.sin(t * 0.25) * 0.16;
      core.rotation.y = -t * 0.14 - accumImpulse * 0.6;
      particles.rotation.y = t * 0.045;

      // Gentle elliptical motion for satellite markers
      satelliteA.position.set(
        Math.cos(t * 0.48 + accumImpulse) * 2.22,
        Math.sin(t * 0.48 + accumImpulse) * 1.0,
        Math.sin(t * 0.48) * 1.56
      );
      satelliteB.position.set(
        Math.sin(t * 0.35 + 1.4) * 1.9,
        Math.cos(t * 0.35 + 1.4) * 1.24,
        Math.cos(t * 0.35) * 1.32
      );

      warmRimLight.position.x = 2.6 + currentPointer.x * 1.1;
      warmRimLight.position.y = 1.6 - currentPointer.y * 0.9;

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
        if (obj instanceof THREE.Mesh || obj instanceof THREE.Points) {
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
      className="pointer-events-none absolute -inset-x-14 -inset-y-12 -z-10 opacity-95"
    />
  );
}

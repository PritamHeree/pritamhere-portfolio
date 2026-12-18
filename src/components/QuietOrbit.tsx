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
      className="pointer-events-none absolute -inset-x-4 -inset-y-8 -z-10 flex items-center justify-center opacity-80 sm:-inset-x-10 sm:-inset-y-12"
    >
      <svg
        viewBox="0 0 420 420"
        className="h-full w-full max-w-[520px]"
        fill="none"
      >
        <defs>
          <radialGradient id="orbit-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#829AA8" stopOpacity="0.18" />
            <stop offset="55%" stopColor="#D5B68E" stopOpacity="0.08" />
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
          strokeOpacity="0.35"
          strokeWidth="1"
        />
        <ellipse
          cx="210"
          cy="210"
          rx="168"
          ry="62"
          transform="rotate(28 210 210)"
          stroke="#C5CBC9"
          strokeOpacity="0.24"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <circle
          cx="210"
          cy="210"
          r="142"
          stroke="#D5B68E"
          strokeOpacity="0.2"
          strokeWidth="1"
        />
        <polygon
          points="210,36 360,124 360,296 210,384 60,296 60,124"
          stroke="#829AA8"
          strokeOpacity="0.14"
          strokeWidth="0.9"
          strokeDasharray="3 5"
        />
        <circle cx="376" cy="138" r="2.5" fill="#D5B68E" fillOpacity="0.75" />
        <circle cx="62" cy="278" r="2" fill="#C5CBC9" fillOpacity="0.65" />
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
  grad.addColorStop(0.35, "rgba(197, 203, 201, 0.58)");
  grad.addColorStop(1, "rgba(21, 27, 32, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 32, 32);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

/**
 * "THE QUIET ORBIT": Layered Three.js celestial astrolabe & particle halo behind
 * the hero portrait, reacting smoothly to pointer parallax, pulse ripples, and scroll visibility.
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
    camera.position.set(0, 0, 5.55);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0x829aa8, 1.2);
    scene.add(ambient);

    const coolKeyLight = new THREE.DirectionalLight(0xc5cbc9, 1.65);
    coolKeyLight.position.set(-4, 4, 5);
    scene.add(coolKeyLight);

    const warmRimLight = new THREE.PointLight(0xd5b68e, 3.6, 14);
    warmRimLight.position.set(2.8, 1.8, 3.2);
    scene.add(warmRimLight);

    const orbitGroup = new THREE.Group();
    scene.add(orbitGroup);

    // Outer calibrated silver gimbal ring
    const ring1Geo = new THREE.TorusGeometry(2.26, 0.014, 16, 128);
    const ring1Mat = new THREE.MeshStandardMaterial({
      color: 0xc5cbc9,
      metalness: 0.82,
      roughness: 0.2,
      transparent: true,
      opacity: 0.74,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.set(1.08, 0.35, -0.2);
    orbitGroup.add(ring1);

    // Counter-inclined muted rain-blue orbital path
    const ring2Geo = new THREE.TorusGeometry(1.94, 0.013, 16, 112);
    const ring2Mat = new THREE.MeshStandardMaterial({
      color: 0x829aa8,
      metalness: 0.74,
      roughness: 0.24,
      transparent: true,
      opacity: 0.68,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.set(-0.85, 0.62, 0.48);
    orbitGroup.add(ring2);

    // Warm champagne-gold equatorial ring
    const ring3Geo = new THREE.TorusGeometry(1.6, 0.015, 16, 96);
    const ring3Mat = new THREE.MeshStandardMaterial({
      color: 0xd5b68e,
      metalness: 0.82,
      roughness: 0.18,
      transparent: true,
      opacity: 0.62,
    });
    const ring3 = new THREE.Mesh(ring3Geo, ring3Mat);
    ring3.rotation.set(0.42, -0.78, 0.9);
    orbitGroup.add(ring3);

    // Sculptural faceted icosahedron wireframe lattice peeking behind the portrait edge
    const polyBaseGeo = new THREE.IcosahedronGeometry(2.04, 0);
    const polyEdgesGeo = new THREE.EdgesGeometry(polyBaseGeo);
    polyBaseGeo.dispose();
    const polyMat = new THREE.LineBasicMaterial({
      color: 0x829aa8,
      transparent: true,
      opacity: 0.2,
    });
    const polyFrame = new THREE.LineSegments(polyEdgesGeo, polyMat);
    orbitGroup.add(polyFrame);

    // Continuous sculptural torus-knot core
    const coreGeo = new THREE.TorusKnotGeometry(0.95, 0.015, 120, 10, 2, 3);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x829aa8,
      metalness: 0.65,
      roughness: 0.26,
      transparent: true,
      opacity: 0.34,
      wireframe: true,
    });
    const core = new THREE.Mesh(coreGeo, coreMat);
    orbitGroup.add(core);

    // Calibrated orbital dot ring (160 luminous points forming a quiet halo)
    const haloCount = 160;
    const haloPos = new Float32Array(haloCount * 3);
    for (let i = 0; i < haloCount; i++) {
      const a = (i / haloCount) * Math.PI * 2;
      const r = 2.38 + Math.sin(i * 7) * 0.04;
      haloPos[i * 3] = Math.cos(a) * r;
      haloPos[i * 3 + 1] = Math.sin(a) * r * 0.92;
      haloPos[i * 3 + 2] = Math.sin(a * 2) * 0.14;
    }
    const haloGeo = new THREE.BufferGeometry();
    haloGeo.setAttribute("position", new THREE.BufferAttribute(haloPos, 3));
    const particleTexture = createSoftParticleTexture();
    const haloMat = new THREE.PointsMaterial({
      size: 0.046,
      color: 0xd5b68e,
      map: particleTexture,
      transparent: true,
      opacity: 0.58,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const haloRing = new THREE.Points(haloGeo, haloMat);
    haloRing.rotation.set(0.18, -0.14, 0.08);
    orbitGroup.add(haloRing);

    // Ambient Sparse Orbital Dust Particles (84 points)
    const particleCount = 84;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const radius = 1.3 + (i % 8) * 0.18;
      const theta = (i / particleCount) * Math.PI * 2;
      const phi = ((i * 1.618) % 1) * Math.PI - Math.PI * 0.5;
      positions[i * 3] = radius * Math.cos(theta) * Math.cos(phi);
      positions[i * 3 + 1] = radius * Math.sin(phi) * 0.78;
      positions[i * 3 + 2] = radius * Math.sin(theta) * Math.cos(phi);
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );
    const particlesMat = new THREE.PointsMaterial({
      size: 0.055,
      color: 0xc5cbc9,
      map: particleTexture,
      transparent: true,
      opacity: 0.52,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(particlesGeo, particlesMat);
    orbitGroup.add(particles);

    // Orbiting Satellite Micro-Nodes
    const nodeGeo = new THREE.SphereGeometry(0.038, 12, 12);
    const nodeWarmMat = new THREE.MeshBasicMaterial({
      color: 0xd5b68e,
      transparent: true,
      opacity: 0.9,
    });
    const nodeLeafMat = new THREE.MeshBasicMaterial({
      color: 0x788f7b,
      transparent: true,
      opacity: 0.85,
    });
    const satelliteA = new THREE.Mesh(nodeGeo, nodeWarmMat);
    const satelliteB = new THREE.Mesh(nodeGeo, nodeLeafMat);
    orbitGroup.add(satelliteA, satelliteB);

    const targetPointer = { x: 0, y: 0 };
    const currentPointer = { x: 0, y: 0 };
    let boostVelocity = 0;
    let accumImpulse = 0;
    let pulseScale = 0;
    let isVisible = true;
    let rafId = 0;
    const startTime = performance.now();

    const onPointerMove = (e: PointerEvent) => {
      targetPointer.x = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      targetPointer.y = (e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1;
    };

    const onPulse = () => {
      boostVelocity = Math.min(boostVelocity + 0.095, 0.18);
      pulseScale = 0.065;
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

      const scaleFactor = 1 + pulseScale;
      orbitGroup.scale.set(scaleFactor, scaleFactor, scaleFactor);
      orbitGroup.rotation.y = t * 0.1 + currentPointer.x * 0.36 + accumImpulse;
      orbitGroup.rotation.x = Math.sin(t * 0.16) * 0.1 + currentPointer.y * 0.24;

      ring1.rotation.z = -0.2 + t * 0.085;
      ring2.rotation.y = 0.62 - t * 0.095;
      ring3.rotation.x = 0.42 + Math.sin(t * 0.26) * 0.18;
      polyFrame.rotation.z = -t * 0.05;
      polyFrame.rotation.x = t * 0.035;
      core.rotation.y = -t * 0.14 - accumImpulse * 0.6;
      haloRing.rotation.z = t * 0.04;
      particles.rotation.y = t * 0.05;

      satelliteA.position.set(
        Math.cos(t * 0.5 + accumImpulse) * 2.26,
        Math.sin(t * 0.5 + accumImpulse) * 1.04,
        Math.sin(t * 0.5) * 1.56
      );
      satelliteB.position.set(
        Math.sin(t * 0.37 + 1.4) * 1.94,
        Math.cos(t * 0.37 + 1.4) * 1.28,
        Math.cos(t * 0.37) * 1.34
      );

      warmRimLight.position.x = 2.6 + currentPointer.x * 1.2;
      warmRimLight.position.y = 1.6 - currentPointer.y * 0.95;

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

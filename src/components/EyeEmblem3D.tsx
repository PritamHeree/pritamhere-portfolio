"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import * as THREE from "three";

/**
 * Crisp static SVG fallback for the Opening Screen abstract eye-inspired emblem
 * when running on compact mobile devices, prefers-reduced-motion, or if WebGL fails.
 */
export function EyeEmblemFallback({ className = "h-44 w-44" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 240"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="emblem-core-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#D32943" stopOpacity="0.34" />
          <stop offset="45%" stopColor="#800E20" stopOpacity="0.22" />
          <stop offset="78%" stopColor="#211116" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#070709" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="120" cy="120" r="112" fill="url(#emblem-core-glow)" />
      <circle
        cx="120"
        cy="120"
        r="96"
        stroke="#D8D2D3"
        strokeOpacity="0.35"
        strokeWidth="0.9"
        strokeDasharray="16 8 3 8"
      />
      <circle
        cx="120"
        cy="120"
        r="76"
        stroke="#B5122B"
        strokeOpacity="0.72"
        strokeWidth="1.6"
      />
      <circle
        cx="120"
        cy="120"
        r="58"
        stroke="#800E20"
        strokeOpacity="0.78"
        strokeWidth="1"
        strokeDasharray="30 14"
      />
      {[0, 120, 240].map((deg) => (
        <path
          key={deg}
          d="M120 56 C142 74, 146 104, 120 116 C108 100, 108 76, 120 56 Z"
          fill="#111014"
          stroke="#B5122B"
          strokeWidth="1.2"
          transform={`rotate(${deg} 120 120)`}
        />
      ))}
      <circle cx="120" cy="120" r="18" fill="#070709" stroke="#D32943" strokeWidth="1.2" />
      <circle cx="120" cy="120" r="7" fill="#B5122B" fillOpacity="0.85" />
    </svg>
  );
}

/**
 * Original 3D concentric eye-inspired geometric emblem rendered on the Opening Screen.
 * Lightweight Three.js scene with safe static SVG fallback and full resource disposal.
 */
export function EyeEmblem3D({ className = "h-48 w-48 sm:h-56 sm:w-56" }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const container = containerRef.current;
    if (!container) return;

    if (!window.matchMedia("(min-width: 640px)").matches) {
      const id = window.requestAnimationFrame(() => setFallback(true));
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
      const id = window.requestAnimationFrame(() => setFallback(true));
      return () => window.cancelAnimationFrame(id);
    }

    const scene = new THREE.Scene();
    const size = Math.max(container.clientWidth, 180);
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 30);
    camera.position.set(0, 0, 5.2);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(size, size);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0x211116, 1.4));
    const silverKey = new THREE.DirectionalLight(0xd8d2d3, 2.2);
    silverKey.position.set(3, 4, 5);
    scene.add(silverKey);

    const crimsonLight = new THREE.PointLight(0xb5122b, 5.5, 14);
    crimsonLight.position.set(0, 0, 2.8);
    scene.add(crimsonLight);

    const root = new THREE.Group();
    scene.add(root);

    // Outer moonlight-silver ring
    const rOuter = new THREE.Mesh(
      new THREE.TorusGeometry(1.52, 0.016, 16, 128),
      new THREE.MeshStandardMaterial({
        color: 0xd8d2d3,
        metalness: 0.9,
        roughness: 0.18,
      })
    );
    root.add(rOuter);

    // Inclined eclipse ring
    const rEclipse = new THREE.Mesh(
      new THREE.TorusGeometry(1.24, 0.022, 16, 128),
      new THREE.MeshStandardMaterial({
        color: 0xb5122b,
        emissive: 0x800e20,
        emissiveIntensity: 0.95,
        metalness: 0.72,
        roughness: 0.24,
      })
    );
    root.add(rEclipse);

    // Inner obsidian iris disc
    const coreDisc = new THREE.Mesh(
      new THREE.CylinderGeometry(0.95, 0.95, 0.06, 64),
      new THREE.MeshStandardMaterial({
        color: 0x111014,
        emissive: 0x211116,
        emissiveIntensity: 0.75,
        metalness: 0.8,
        roughness: 0.28,
      })
    );
    coreDisc.rotation.x = Math.PI * 0.5;
    coreDisc.position.z = -0.06;
    root.add(coreDisc);

    // Three sculpted geometric triad blades
    const triadGroup = new THREE.Group();
    const bladeShape = new THREE.Shape();
    bladeShape.moveTo(0, 0);
    bladeShape.quadraticCurveTo(0.28, 0.16, 0.14, 0.76);
    bladeShape.quadraticCurveTo(-0.08, 0.36, 0, 0);
    const bladeGeo = new THREE.ShapeGeometry(bladeShape, 12);
    const bladeMat = new THREE.MeshStandardMaterial({
      color: 0x070709,
      emissive: 0xb5122b,
      emissiveIntensity: 0.5,
      metalness: 0.82,
      roughness: 0.2,
      side: THREE.DoubleSide,
    });
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2;
      const b = new THREE.Mesh(bladeGeo, bladeMat);
      b.position.set(Math.cos(a) * 0.28, Math.sin(a) * 0.28, 0.03);
      b.rotation.z = a - 0.15;
      triadGroup.add(b);
    }
    root.add(triadGroup);

    // Center crimson pupil glint
    const pupil = new THREE.Mesh(
      new THREE.TorusGeometry(0.22, 0.025, 16, 64),
      new THREE.MeshStandardMaterial({
        color: 0xd32943,
        emissive: 0xb5122b,
        emissiveIntensity: 1.25,
        metalness: 0.65,
        roughness: 0.2,
      })
    );
    pupil.position.z = 0.06;
    root.add(pupil);

    // Outer orbital ring angled across Z
    const tiltRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.68, 0.012, 12, 112),
      new THREE.MeshStandardMaterial({
        color: 0xd8d2d3,
        metalness: 0.88,
        roughness: 0.2,
        transparent: true,
        opacity: 0.55,
      })
    );
    tiltRing.rotation.set(1.05, 0.35, 0);
    root.add(tiltRing);

    let rafId = 0;
    const start = performance.now();

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (document.visibilityState === "hidden" || !renderer) return;
      const t = (performance.now() - start) * 0.001;

      root.rotation.y = Math.sin(t * 0.55) * 0.22;
      root.rotation.x = Math.cos(t * 0.45) * 0.16;
      triadGroup.rotation.z = -t * 0.45;
      rOuter.rotation.z = t * 0.14;
      tiltRing.rotation.z = -t * 0.32;
      crimsonLight.intensity = 5.0 + Math.sin(t * 1.8) * 1.0;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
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
    };
  }, [prefersReducedMotion]);

  if (fallback || prefersReducedMotion) {
    return (
      <div className={`flex items-center justify-center ${className}`}>
        <EyeEmblemFallback className="h-full w-full" />
      </div>
    );
  }

  return <div ref={containerRef} className={className} aria-hidden="true" />;
}

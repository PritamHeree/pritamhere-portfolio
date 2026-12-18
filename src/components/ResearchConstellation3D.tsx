"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import * as THREE from "three";

const NODE_COORDS: Array<{
  id: string;
  label: string;
  pos: [number, number, number];
  rot: [number, number];
}> = [
  { id: "nlp", label: "NLP", pos: [-1.25, 0.72, 0.55], rot: [0.3, -0.45] },
  { id: "xai", label: "XAI", pos: [0.0, 1.18, -0.2], rot: [0.45, 0.0] },
  { id: "trustworthy", label: "TRUST", pos: [1.28, 0.65, 0.45], rot: [0.28, 0.48] },
  { id: "llms", label: "LLMs", pos: [-1.18, -0.68, -0.48], rot: [-0.28, -0.4] },
  { id: "ml", label: "ML", pos: [0.05, -1.12, 0.65], rot: [-0.42, 0.05] },
  { id: "hai", label: "H-AI", pos: [1.22, -0.64, -0.42], rot: [-0.24, 0.42] },
];

export function ResearchConstellationFallback({
  activeId,
}: {
  activeId: string;
}) {
  return (
    <div className="relative flex h-64 w-full items-center justify-center overflow-hidden border border-[rgba(173,179,189,0.14)] bg-[#0E1317]">
      <svg viewBox="0 0 360 220" className="h-full w-full" aria-hidden="true">
        <g stroke="#999096" strokeOpacity="0.32" strokeWidth="1" strokeDasharray="3 4">
          <line x1="80" y1="68" x2="180" y2="42" />
          <line x1="180" y1="42" x2="280" y2="68" />
          <line x1="80" y1="68" x2="88" y2="152" />
          <line x1="88" y1="152" x2="180" y2="178" />
          <line x1="180" y1="178" x2="274" y2="152" />
          <line x1="274" y1="152" x2="280" y2="68" />
          <line x1="180" y1="42" x2="180" y2="178" />
          <line x1="80" y1="68" x2="274" y2="152" />
          <line x1="280" y1="68" x2="88" y2="152" />
        </g>
        {[
          { id: "nlp", x: 80, y: 68, t: "NLP" },
          { id: "xai", x: 180, y: 42, t: "XAI" },
          { id: "trustworthy", x: 280, y: 68, t: "TRUST" },
          { id: "llms", x: 88, y: 152, t: "LLMs" },
          { id: "ml", x: 180, y: 178, t: "ML" },
          { id: "hai", x: 274, y: 152, t: "H-AI" },
        ].map((n) => {
          const isActive = n.id === activeId;
          return (
            <g key={n.id}>
              <circle
                cx={n.x}
                cy={n.y}
                r={isActive ? 16 : 11}
                fill={isActive ? "rgba(185, 35, 61,0.16)" : "rgba(153, 144, 150,0.12)"}
                stroke={isActive ? "#B9233D" : "#999096"}
                strokeWidth="1.2"
              />
              <text
                x={n.x}
                y={n.y + 3}
                textAnchor="middle"
                fill={isActive ? "#B9233D" : "#ADB3BD"}
                fontSize="8"
                fontFamily="ui-monospace, monospace"
              >
                {n.t}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/**
 * Interactive 3D WebGL Research Constellation on /research that highlights
 * and rotates cleanly toward the selected focus area.
 */
export function ResearchConstellation3D({ activeId }: { activeId: string }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const activeIdRef = useRef(activeId);
  const prefersReducedMotion = useReducedMotion();
  const [fallbackActive, setFallbackActive] = useState(false);

  useEffect(() => {
    activeIdRef.current = activeId;
  }, [activeId]);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const container = containerRef.current;
    if (!container) return;

    const isWide = window.matchMedia("(min-width: 768px)").matches;
    if (!isWide) {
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
      40,
      Math.max(container.clientWidth, 1) / Math.max(container.clientHeight, 1),
      0.1,
      30
    );
    camera.position.set(0, 0, 5.1);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0x999096, 1.3);
    const point = new THREE.PointLight(0xb9233d, 3.2, 12);
    point.position.set(2.2, 2.2, 3.5);
    scene.add(ambient, point);

    const group = new THREE.Group();
    scene.add(group);

    // Outer subtle orbital ring
    const ringGeo = new THREE.TorusGeometry(1.78, 0.01, 12, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x999096,
      transparent: true,
      opacity: 0.28,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = 1.15;
    group.add(ring);

    // Nodes & connection edges
    const nodeGeo = new THREE.IcosahedronGeometry(0.14, 1);
    const haloGeo = new THREE.TorusGeometry(0.24, 0.012, 8, 36);
    const nodeMeshes = new Map<
      string,
      { core: THREE.Mesh; halo: THREE.Mesh; mat: THREE.MeshStandardMaterial }
    >();

    const linePts: THREE.Vector3[] = [];
    for (let i = 0; i < NODE_COORDS.length; i++) {
      const n = NODE_COORDS[i];
      const mat = new THREE.MeshStandardMaterial({
        color: 0x999096,
        emissive: 0x08080b,
        metalness: 0.65,
        roughness: 0.25,
      });
      const core = new THREE.Mesh(nodeGeo, mat);
      core.position.set(...n.pos);

      const haloMat = new THREE.MeshBasicMaterial({
        color: 0xb9233d,
        transparent: true,
        opacity: 0.25,
      });
      const halo = new THREE.Mesh(haloGeo, haloMat);
      halo.position.copy(core.position);

      group.add(core, halo);
      nodeMeshes.set(n.id, { core, halo, mat });

      // Connect each node to center and two neighbors
      linePts.push(new THREE.Vector3(...n.pos), new THREE.Vector3(0, 0, 0));
      const next = NODE_COORDS[(i + 1) % NODE_COORDS.length];
      linePts.push(new THREE.Vector3(...n.pos), new THREE.Vector3(...next.pos));
    }

    const coreCenterGeo = new THREE.OctahedronGeometry(0.22, 0);
    const coreCenterMat = new THREE.MeshBasicMaterial({
      color: 0xb9233d,
      wireframe: true,
      transparent: true,
      opacity: 0.55,
    });
    const centerMesh = new THREE.Mesh(coreCenterGeo, coreCenterMat);
    group.add(centerMesh);

    const edgesGeo = new THREE.BufferGeometry().setFromPoints(linePts);
    const edgesMat = new THREE.LineBasicMaterial({
      color: 0x999096,
      transparent: true,
      opacity: 0.28,
    });
    const edges = new THREE.LineSegments(edgesGeo, edgesMat);
    group.add(edges);

    let isVisible = true;
    let rafId = 0;
    const start = performance.now();
    let curRx = 0;
    let curRy = 0;

    const ro = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry || !renderer) return;
      const w = Math.max(entry.contentRect.width, 1);
      const h = Math.max(entry.contentRect.height, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    ro.observe(container);

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    const renderLoop = () => {
      rafId = window.requestAnimationFrame(renderLoop);
      if (!isVisible || document.visibilityState === "hidden" || !renderer) return;

      const t = (performance.now() - start) * 0.001;
      const activeNode =
        NODE_COORDS.find((n) => n.id === activeIdRef.current) ?? NODE_COORDS[0];

      const targetRx = activeNode.rot[0] + Math.sin(t * 0.4) * 0.08;
      const targetRy = activeNode.rot[1] + Math.cos(t * 0.28) * 0.14;
      curRx += (targetRx - curRx) * 0.05;
      curRy += (targetRy - curRy) * 0.05;

      group.rotation.x = curRx;
      group.rotation.y = curRy;
      centerMesh.rotation.y = t * 0.45;
      centerMesh.rotation.z = t * 0.25;
      ring.rotation.z = t * 0.12;

      NODE_COORDS.forEach((n) => {
        const entry = nodeMeshes.get(n.id);
        if (!entry) return;
        const isCurrent = n.id === activeIdRef.current;
        const s = isCurrent ? 1.45 + Math.sin(t * 3) * 0.08 : 0.92;
        entry.core.scale.setScalar(s);
        entry.halo.scale.setScalar(isCurrent ? 1.45 : 0.9);
        entry.halo.rotation.x = t * (isCurrent ? 1.2 : 0.3);
        entry.halo.rotation.y = t * 0.5;
        entry.mat.color.setHex(isCurrent ? 0xb9233d : 0x999096);
        entry.mat.emissive.setHex(isCurrent ? 0x614c2b : 0x08080b);
        (entry.halo.material as THREE.MeshBasicMaterial).opacity = isCurrent
          ? 0.85
          : 0.2;
      });

      renderer.render(scene, camera);
    };

    renderLoop();

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      if (renderer) {
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
        renderer.dispose();
      }
      scene.traverse((obj) => {
        if (
          obj instanceof THREE.Mesh ||
          obj instanceof THREE.LineSegments
        ) {
          obj.geometry.dispose();
          const mat = obj.material;
          if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
          else mat.dispose();
        }
      });
    };
  }, [prefersReducedMotion]);

  if (fallbackActive || prefersReducedMotion) {
    return <ResearchConstellationFallback activeId={activeId} />;
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="relative h-64 w-full overflow-hidden border border-[rgba(173,179,189,0.16)] bg-[#0E1317]"
    >
      <div className="pointer-events-none absolute top-3 left-3 font-mono text-[10px] tracking-[0.2em] text-[#999096] uppercase">
        3D RESEARCH LATTICE // {activeId.toUpperCase()}
      </div>
    </div>
  );
}

import React, { useEffect, useMemo, useRef, useState } from "react";
// eslint-disable-next-line @typescript-eslint/no-var-requires
const THREE: any = require("three");

type Props = {
  /** Observe hero visibility and only render when visible for performance */
  enabled?: boolean;
  /** Height of overlay; leave unset to stretch to parent */
  className?: string;
};

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

const HeroParticlesOverlay: React.FC<Props> = ({ enabled = true, className }) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);

  const sceneRef = useRef<any>(null);
  const cameraRef = useRef<any>(null);
  const rendererRef = useRef<any>(null);

  const particlesRef = useRef<any>(null);
  const geometryRef = useRef<any>(null);
  const positionsRef = useRef<Float32Array | null>(null);
  const colorsRef = useRef<Float32Array | null>(null);


  const basePositionsRef = useRef<Float32Array | null>(null);
  const velocitiesRef = useRef<Float32Array | null>(null);

  const mouseRef = useRef({ x: 0, y: 0 });
  const targetMouseRef = useRef({ x: 0, y: 0 });

  const explodeRef = useRef({
    exploding: false,
    until: 0,
    intensity: 1,
  });

  const [isMounted, setIsMounted] = useState(false);

  // Simple deterministic palette
  const palette = useMemo(
    () => [
      new THREE.Color("#7c3aed"), // violet
      new THREE.Color("#22d3ee"), // cyan
      new THREE.Color("#f97316"), // orange
      new THREE.Color("#a3e635"), // lime
      new THREE.Color("#60a5fa"), // blue
    ],
    []
  );

  useEffect(() => {
    if (!enabled) return;
    if (!mountRef.current) return;
    setIsMounted(true);

    const mount = mountRef.current;

    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const width = mount.clientWidth || window.innerWidth;
    const height = mount.clientHeight || window.innerHeight;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 2000);
    camera.position.set(0, 0, 550);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height);
    rendererRef.current = renderer;

    mount.appendChild(renderer.domElement);

    // Particles
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const initialParticleCount = prefersReducedMotion ? 800 : 2500;

    const isTouch =
      typeof window !== "undefined" &&
      ("ontouchstart" in window || (navigator as any).maxTouchPoints > 0);

    // Responsive particle count (10k desktop / 3k mobile concept)
    const particleCount = isTouch ? 3000 : 10000;

    const effectiveParticleCount = Math.min(particleCount, initialParticleCount);

    const spreadX = 360;
    const spreadY = 160;
    const spreadZ = 120;


    const positions = new Float32Array(particleCount * 3);
    const basePositions = new Float32Array(particleCount * 3);
    const velocities = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;

      // distribute in a roughly hero-text-ish cloud
      const rx = (Math.random() - 0.5) * spreadX;
      const ry = (Math.random() - 0.5) * spreadY;
      const rz = (Math.random() - 0.5) * spreadZ;

      positions[i3 + 0] = rx;
      positions[i3 + 1] = ry;
      positions[i3 + 2] = rz;

      basePositions[i3 + 0] = rx;
      basePositions[i3 + 1] = ry;
      basePositions[i3 + 2] = rz;

      velocities[i3 + 0] = 0;
      velocities[i3 + 1] = 0;
      velocities[i3 + 2] = 0;

      const col = palette[Math.floor(Math.random() * palette.length)];
      colors[i3 + 0] = col.r;
      colors[i3 + 1] = col.g;
      colors[i3 + 2] = col.b;
    }

    positionsRef.current = positions;
    basePositionsRef.current = basePositions;
    velocitiesRef.current = velocities;
    colorsRef.current = colors;

    const geometry = new THREE.BufferGeometry();
    geometryRef.current = geometry;
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 4.5,
      sizeAttenuation: true,
      vertexColors: true,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particles = new THREE.Points(geometry, material);
    particlesRef.current = particles;
    scene.add(particles);

    // Mouse
    const onMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      targetMouseRef.current.x = x;
      targetMouseRef.current.y = y;
    };

    const onDoubleClick = () => {
      const now = performance.now();
      // Explosion state
      explodeRef.current.exploding = true;
      explodeRef.current.until = now + 1400;
      explodeRef.current.intensity = 1;

      // quick palette shift by nudging colors
      const c = colorsRef.current;
      if (c && geometryRef.current) {
        const attr = geometryRef.current.getAttribute("color") as any;
        for (let i = 0; i < particleCount; i++) {
          const i3 = i * 3;
          const col = palette[Math.floor(Math.random() * palette.length)];
          // Blend with existing color for smoothness
          c[i3 + 0] = c[i3 + 0] * 0.35 + col.r * 0.65;
          c[i3 + 1] = c[i3 + 1] * 0.35 + col.g * 0.65;
          c[i3 + 2] = c[i3 + 2] * 0.35 + col.b * 0.65;
        }
        attr.needsUpdate = true;
      }
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("dblclick", onDoubleClick);

    const onResize = () => {
      if (!mountRef.current || !rendererRef.current || !cameraRef.current) return;
      const w = mountRef.current.clientWidth || window.innerWidth;
      const h = mountRef.current.clientHeight || window.innerHeight;
      cameraRef.current.aspect = w / h;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(w, h);
    };

    window.addEventListener("resize", onResize);

    const animate = () => {
      rafRef.current = requestAnimationFrame(animate);
      if (!sceneRef.current || !cameraRef.current || !rendererRef.current) return;
      const positions = positionsRef.current;
      const basePositions = basePositionsRef.current;
      const velocities = velocitiesRef.current;
      const geometry = geometryRef.current;

      if (!positions || !basePositions || !velocities || !geometry) return;

      // smooth mouse
      mouseRef.current.x += (targetMouseRef.current.x - mouseRef.current.x) * 0.06;
      mouseRef.current.y += (targetMouseRef.current.y - mouseRef.current.y) * 0.06;

      const mX = mouseRef.current.x * (spreadX * 0.5);
      const mY = mouseRef.current.y * (spreadY * 0.5);

      const now = performance.now();
      if (explodeRef.current.exploding && now > explodeRef.current.until) {
        explodeRef.current.exploding = false;
      }

      // physics params
      const repulseRadius = 70;
      const repulseStrength = 0.018;
      const springBack = 0.02;
      const damping = 0.92;

      const exploding = explodeRef.current.exploding;
      const explodeT = explodeRef.current.exploding
        ? clamp01(1 - (explodeRef.current.until - now) / 1400)
        : 0;
      const explodeStrength = exploding ? (0.9 + explodeT * 1.8) * 0.065 : 0;

      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        const px = positions[i3 + 0];
        const py = positions[i3 + 1];
        const pz = positions[i3 + 2];

        const bx = basePositions[i3 + 0];
        const by = basePositions[i3 + 1];
        const bz = basePositions[i3 + 2];

        // hover proximity repulsion
        const dx = px - mX;
        const dy = py - mY;
        const dist2 = dx * dx + dy * dy;

        if (dist2 < repulseRadius * repulseRadius) {
          const dist = Math.sqrt(dist2) + 0.0001;
          const nx = dx / dist;
          const ny = dy / dist;

          // stronger close to cursor
          const falloff = 1 - dist / repulseRadius;
          velocities[i3 + 0] += nx * falloff * repulseStrength * 120;
          velocities[i3 + 1] += ny * falloff * repulseStrength * 120;

          // slight outward in z for depth
          velocities[i3 + 2] += (Math.random() - 0.5) * falloff * repulseStrength * 60;
        }

        // double-click explosion
        if (explodeStrength > 0) {
          // push away from camera/center
          const vx = px;
          const vy = py;
          const vz = pz;
          const mag = Math.sqrt(vx * vx + vy * vy + vz * vz) + 0.0001;
          const nx = vx / mag;
          const ny = vy / mag;
          const nz = vz / mag;

          velocities[i3 + 0] += nx * explodeStrength * 160;
          velocities[i3 + 1] += ny * explodeStrength * 160;
          velocities[i3 + 2] += nz * explodeStrength * 160;
        }

        // spring back to base
        velocities[i3 + 0] += (bx - px) * springBack;
        velocities[i3 + 1] += (by - py) * springBack;
        velocities[i3 + 2] += (bz - pz) * springBack;

        // integrate
        positions[i3 + 0] = px + velocities[i3 + 0];
        positions[i3 + 1] = py + velocities[i3 + 1];
        positions[i3 + 2] = pz + velocities[i3 + 2];

        velocities[i3 + 0] *= damping;
        velocities[i3 + 1] *= damping;
        velocities[i3 + 2] *= damping;
      }

      geometry.attributes.position.needsUpdate = true;

      rendererRef.current.render(scene, camera);
    };

    animate();

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("dblclick", onDoubleClick);
      window.removeEventListener("resize", onResize);

      // cleanup three
      if (mount && renderer && renderer.domElement && mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
      particles?.geometry?.dispose?.();
      (particlesRef.current?.material as any | undefined)?.dispose?.();
      geometry.dispose();
      renderer.dispose();

      scene.clear();

      rafRef.current = null;
      sceneRef.current = null;
      cameraRef.current = null;
      rendererRef.current = null;
      particlesRef.current = null;
      geometryRef.current = null;
      positionsRef.current = null;
      velocitiesRef.current = null;
      basePositionsRef.current = null;
      colorsRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, palette]);

  if (!enabled) return null;

  return (
    <div
      ref={mountRef}
      className={className}
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        zIndex: 0,
      }}
      aria-hidden
    />
  );
};

export default HeroParticlesOverlay;


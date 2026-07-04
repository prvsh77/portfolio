import React, { useEffect, useMemo, useRef } from "react";

// eslint-disable-next-line @typescript-eslint/no-var-requires
const THREE: any = require("three");


type Props = {
  enabled?: boolean;
};

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

const GlobalParticlesOverlay: React.FC<Props> = ({ enabled = true }) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);

  const sceneRef = useRef<any>(null);
  const cameraRef = useRef<any>(null);
  const rendererRef = useRef<any>(null);

  const particlesRef = useRef<any>(null);
  const geometryRef = useRef<any>(null);
  const positionsRef = useRef<Float32Array | null>(null);
  const basePositionsRef = useRef<Float32Array | null>(null);
  const velocitiesRef = useRef<Float32Array | null>(null);
  const colorsRef = useRef<Float32Array | null>(null);

  const mouseRef = useRef({ x: 0, y: 0 });
  const targetMouseRef = useRef({ x: 0, y: 0 });
  const scrollRef = useRef(0);
  const targetScrollRef = useRef(0);
  const wasDarkRef = useRef(true);

  const explodeRef = useRef({
    exploding: false,
    until: 0,
  });

  const palette = useMemo(
    () => ["#7c3aed", "#22d3ee", "#f97316", "#a3e635", "#60a5fa"],
    []
  );

  useEffect(() => {
    if (!enabled) return;
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 3000);
    camera.position.set(0, 0, 700);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    rendererRef.current = renderer;

    mount.appendChild(renderer.domElement);

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const isTouch =
      typeof window !== "undefined" &&
      ("ontouchstart" in window || (navigator as any).maxTouchPoints > 0);

    const particleCount = prefersReducedMotion ? 1600 : isTouch ? 5200 : 14000;
    const spreadX = 1500;
    const spreadY = 1600;
    const spreadZ = 900;

    const positions = new Float32Array(particleCount * 3);
    const basePositions = new Float32Array(particleCount * 3);
    const velocities = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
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
      const c = new THREE.Color(col);
      colors[i3 + 0] = c.r;
      colors[i3 + 1] = c.g;
      colors[i3 + 2] = c.b;
    }

    positionsRef.current = positions;
    basePositionsRef.current = basePositions;
    velocitiesRef.current = velocities;
    colorsRef.current = colors;

    const geometry = new THREE.BufferGeometry();
    geometryRef.current = geometry;
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const isDarkInitial = typeof document !== "undefined" && document.documentElement.classList.contains("dark");
    wasDarkRef.current = isDarkInitial;

    const material = new THREE.PointsMaterial({
      size: 4.5,
      sizeAttenuation: true,
      vertexColors: true,
      transparent: true,
      opacity: isDarkInitial ? 0.72 : 0.88,
      blending: isDarkInitial ? THREE.AdditiveBlending : THREE.NormalBlending,
      depthWrite: false,
    });

    const particles = new THREE.Points(geometry, material);
    particles.frustumCulled = false;
    particlesRef.current = particles;
    scene.add(particles);

    const onMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      targetMouseRef.current.x = x;
      targetMouseRef.current.y = y;
    };

    const onDoubleClick = () => {
      const now = performance.now();
      explodeRef.current.exploding = true;
      explodeRef.current.until = now + 900;
    };

    const onScroll = () => {
      targetScrollRef.current = window.scrollY;
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("dblclick", onDoubleClick);
    window.addEventListener("scroll", onScroll, { passive: true });

    const onResize = () => {
      if (!mountRef.current || !rendererRef.current || !cameraRef.current) return;
      const w = mountRef.current.clientWidth || window.innerWidth;
      const h = mountRef.current.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", onResize);
    onResize();

    const animate = () => {
      rafRef.current = requestAnimationFrame(animate);
      const positionsA = positionsRef.current;
      const basePositionsA = basePositionsRef.current;
      const velocitiesA = velocitiesRef.current;
      const geometryA = geometryRef.current;
      if (!positionsA || !basePositionsA || !velocitiesA || !geometryA) return;

      mouseRef.current.x += (targetMouseRef.current.x - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (targetMouseRef.current.y - mouseRef.current.y) * 0.05;
      scrollRef.current += (targetScrollRef.current - scrollRef.current) * 0.05;

      // Dynamic Theme (Light/Dark) Blending Adjustments
      const isDark = typeof document !== "undefined" && document.documentElement.classList.contains("dark");
      if (isDark !== wasDarkRef.current) {
        wasDarkRef.current = isDark;
        if (particlesRef.current && particlesRef.current.material) {
          const mat = particlesRef.current.material;
          mat.blending = isDark ? THREE.AdditiveBlending : THREE.NormalBlending;
          mat.opacity = isDark ? 0.72 : 0.88;
          mat.needsUpdate = true;
        }
      }

      // 3D Parallax camera motion
      const camY = -scrollRef.current * 0.4;
      const camZ = 700 + Math.min(250, scrollRef.current * 0.04);
      camera.position.y = camY;
      camera.position.z = camZ;

      // Rotate camera slightly to show perspective parallax (clamped to prevent tilting out of view)
      camera.rotation.x = -scrollRef.current * 0.000015;
      camera.rotation.y = scrollRef.current * 0.00001;

      // Dynamic mouse tracking adjusted for camera translation & depth scaling
      const depthScale = camZ / 700;
      const mX = mouseRef.current.x * 600 * depthScale;
      const mY = (mouseRef.current.y * 350 * depthScale) + camY;

      const now = performance.now();
      if (explodeRef.current.exploding && now > explodeRef.current.until) {
        explodeRef.current.exploding = false;
      }

      // Subtle hover reaction tuning
      const repulseRadius = 115;
      const repulseStrength = 0.0105;
      const springBack = 0.017;
      const damping = 0.90;

      const exploding = explodeRef.current.exploding;
      const explodeT = exploding ? clamp01(1 - (explodeRef.current.until - now) / 900) : 0;
      const explodeStrength = exploding ? (0.8 + explodeT * 1.2) * 0.055 : 0;

      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        const px = positionsA[i3 + 0];
        const py = positionsA[i3 + 1];
        const pz = positionsA[i3 + 2];

        const bx = basePositionsA[i3 + 0];
        const by = basePositionsA[i3 + 1];
        const bz = basePositionsA[i3 + 2];

        const dx = px - mX;
        const dy = py - mY;
        const dist2 = dx * dx + dy * dy;

        if (dist2 < repulseRadius * repulseRadius) {
          const dist = Math.sqrt(dist2) + 1e-4;
          const nx = dx / dist;
          const ny = dy / dist;
          const falloff = 1 - dist / repulseRadius;

          velocitiesA[i3 + 0] += nx * falloff * repulseStrength * 170;
          velocitiesA[i3 + 1] += ny * falloff * repulseStrength * 170;
          velocitiesA[i3 + 2] += (Math.random() - 0.5) * falloff * repulseStrength * 90;
        }

        if (explodeStrength > 0) {
          const vx = px;
          const vy = py;
          const vz = pz;
          const mag = Math.sqrt(vx * vx + vy * vy + vz * vz) + 1e-4;
          const nx = vx / mag;
          const ny = vy / mag;
          const nz = vz / mag;

          velocitiesA[i3 + 0] += nx * explodeStrength * 160;
          velocitiesA[i3 + 1] += ny * explodeStrength * 160;
          velocitiesA[i3 + 2] += nz * explodeStrength * 160;
        }

        velocitiesA[i3 + 0] += (bx - px) * springBack;
        velocitiesA[i3 + 1] += (by - py) * springBack;
        velocitiesA[i3 + 2] += (bz - pz) * springBack;

        positionsA[i3 + 0] = px + velocitiesA[i3 + 0];
        positionsA[i3 + 1] = py + velocitiesA[i3 + 1];
        positionsA[i3 + 2] = pz + velocitiesA[i3 + 2];

        // Infinite scroll vertical wrapping relative to camera Y
        const relY = positionsA[i3 + 1] - camY;
        if (relY > 800) {
          positionsA[i3 + 1] -= 1600;
          basePositionsA[i3 + 1] -= 1600;
        } else if (relY < -800) {
          positionsA[i3 + 1] += 1600;
          basePositionsA[i3 + 1] += 1600;
        }

        velocitiesA[i3 + 0] *= damping;
        velocitiesA[i3 + 1] *= damping;
        velocitiesA[i3 + 2] *= damping;
      }


      geometryA.attributes.position.needsUpdate = true;
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("dblclick", onDoubleClick);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);

      try {
        if (rendererRef.current?.domElement && mount.contains(rendererRef.current.domElement)) {
          mount.removeChild(rendererRef.current.domElement);
        }
      } catch {
        // ignore
      }

      try {
        geometry.dispose();
        material.dispose?.();
        renderer.dispose();
      } catch {
        // ignore
      }

      scene.clear();
    };
  }, [enabled, palette]);

  if (!enabled) return null;

  return (
    <div
      ref={mountRef}
      aria-hidden
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
      }}
    />
  );
};

export default GlobalParticlesOverlay;


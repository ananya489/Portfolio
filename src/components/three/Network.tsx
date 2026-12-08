"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

interface Props {
  nodes: number;
  accent: string;
  ink: string;
  animate: boolean;
}

/** Deterministic PRNG so server/client and re-renders agree. */
function mulberry(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeDot() {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d")!;
  g.beginPath();
  g.arc(32, 32, 30, 0, Math.PI * 2);
  g.fillStyle = "#fff";
  g.fill();
  return new THREE.CanvasTexture(c);
}

function buildGraph(count: number) {
  const rnd = mulberry(2816);
  const pts: THREE.Vector3[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const th = golden * i;
    const rad = 2.1 * (0.82 + rnd() * 0.4);
    pts.push(new THREE.Vector3(Math.cos(th) * r * rad, y * rad, Math.sin(th) * r * rad));
  }
  const edges: [number, number][] = [];
  const deg = new Array(count).fill(0);
  const cands: [number, number, number][] = [];
  for (let i = 0; i < count; i++)
    for (let j = i + 1; j < count; j++) cands.push([i, j, pts[i].distanceTo(pts[j])]);
  cands.sort((a, b) => a[2] - b[2]);
  const maxLen = 1.35 * Math.sqrt(count > 50 ? 1 : 1.6);
  for (const [i, j, d] of cands) {
    if (d > maxLen) break;
    if (deg[i] >= 4 || deg[j] >= 4) continue;
    edges.push([i, j]);
    deg[i]++;
    deg[j]++;
  }
  return { pts, edges };
}

function Scene({ nodes, accent, ink, animate }: Props) {
  const group = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);
  const pulseRef = useRef<THREE.Points>(null);
  const { pts, edges } = useMemo(() => buildGraph(nodes), [nodes]);

  const nodeGeo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pts.flatMap((p) => [p.x, p.y, p.z]), 3));
    return g;
  }, [pts]);

  const lineGeo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const arr: number[] = [];
    edges.forEach(([a, b]) => arr.push(pts[a].x, pts[a].y, pts[a].z, pts[b].x, pts[b].y, pts[b].z));
    g.setAttribute("position", new THREE.Float32BufferAttribute(arr, 3));
    return g;
  }, [pts, edges]);

  const pulses = useMemo(() => {
    const rnd = mulberry(77);
    return Array.from({ length: Math.min(7, Math.max(3, edges.length)) }, () => ({
      edge: Math.floor(rnd() * edges.length),
      t: rnd(),
      speed: 0.18 + rnd() * 0.25,
    }));
  }, [edges]);
  const pulseGeo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(new Float32Array(pulses.length * 3), 3));
    return g;
  }, [pulses]);

  const dot = useMemo(() => makeDot(), []);
  const target = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const move = (e: PointerEvent) => {
      target.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      target.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  const updatePulses = (dt: number, rnd = Math.random) => {
    const attr = pulseGeo.getAttribute("position") as THREE.BufferAttribute;
    pulses.forEach((p, i) => {
      p.t += dt * p.speed;
      if (p.t >= 1) {
        p.t = 0;
        p.edge = Math.floor(rnd() * edges.length);
      }
      const [a, b] = edges[p.edge] ?? [0, 0];
      attr.setXYZ(i, ...pts[a].clone().lerp(pts[b], p.t).toArray());
    });
    attr.needsUpdate = true;
  };

  useEffect(() => updatePulses(0.5), []); // eslint-disable-line react-hooks/exhaustive-deps

  useFrame((_, dt) => {
    if (!animate) return;
    const g = group.current;
    if (g) {
      g.rotation.y += dt * 0.07;
      g.rotation.x += (target.current.y * 0.22 - g.rotation.x) * 0.04;
      g.position.x += (target.current.x * 0.25 - g.position.x) * 0.04;
    }
    if (core.current) {
      core.current.rotation.x += dt * 0.15;
      core.current.rotation.z += dt * 0.1;
    }
    updatePulses(Math.min(dt, 0.05));
  });

  return (
    <group ref={group}>
      <lineSegments geometry={lineGeo}>
        <lineBasicMaterial color={ink} transparent opacity={0.16} />
      </lineSegments>
      <points geometry={nodeGeo}>
        <pointsMaterial color={ink} size={0.07} sizeAttenuation transparent opacity={0.85} map={dot} alphaTest={0.3} depthWrite={false} />
      </points>
      <points ref={pulseRef} geometry={pulseGeo}>
        <pointsMaterial color={accent} size={0.18} sizeAttenuation transparent opacity={0.95} map={dot} alphaTest={0.3} depthWrite={false} />
      </points>
      <mesh ref={core}>
        <icosahedronGeometry args={[0.95, 1]} />
        <meshBasicMaterial color={accent} wireframe transparent opacity={0.55} />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[0.35, 0]} />
        <meshBasicMaterial color={accent} />
      </mesh>
    </group>
  );
}

export default function Network(props: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0 });
    io.observe(el);
    const onVis = () => document.hidden && setVisible(false);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <div ref={wrapRef} className="absolute inset-0">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 7.2], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
        frameloop={props.animate && visible ? "always" : "demand"}
        aria-hidden
      >
        <Scene {...props} />
      </Canvas>
    </div>
  );
}

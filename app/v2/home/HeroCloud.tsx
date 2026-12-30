"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import * as THREE from "three";
import { BRAND_PATHS } from "./ui";

const CONFIG = {
  count: 7000,
  size: 2.5,
  grid: 1.25,
  color: "#e4e4e2",
  accent: "#ff6a3d",
  accentShare: 0.05,
  cycle: 14, // seconds for one full morph loop
  depth: 1.6,
  repel: 0.16,
};

const vertexShader = /* glsl */ `
uniform float uTime;
uniform float uMorph;
uniform float uScatter;
uniform float uIntro;
uniform float uSize;
uniform float uPixelRatio;
uniform vec2 uPointer;
uniform float uAspect;
uniform float uRepel;
attribute vec3 aCloud;
attribute vec3 aLattice;
attribute vec4 aRand;
varying float vAlpha;
varying float vAccent;

// Per-point eased progress so shapes assemble in a wave.
float ease(float t, float offset) {
  float p = clamp((t - offset * 0.45) / 0.55, 0.0, 1.0);
  return p * p * (3.0 - 2.0 * p);
}

vec3 drift(vec3 p, float s) {
  float t = uTime * 0.35;
  return vec3(
    sin(p.y * 0.9 + t + s),
    sin(p.z * 1.1 + t * 1.2 + s * 1.7),
    sin(p.x * 0.8 + t * 0.8 + s * 2.3)
  );
}

void main() {
  float o = aRand.x;
  vec3 cloud = aCloud + drift(aCloud, aRand.y * 6.28) * 0.45;

  // uMorph: 0 cloud -> 1 mark -> 2 lattice -> 3 cloud
  float a = ease(clamp(uMorph, 0.0, 1.0), o);
  float b = ease(clamp(uMorph - 1.0, 0.0, 1.0), o);
  float c = ease(clamp(uMorph - 2.0, 0.0, 1.0), o);

  vec3 p = mix(cloud, position, a);
  p = mix(p, aLattice, b);
  p = mix(p, cloud, c);

  float travel = sin(3.14159 * a) + sin(3.14159 * b) + sin(3.14159 * c);
  p += drift(p * 1.4, aRand.z * 6.28) * travel * 0.9;
  p += drift(p * 3.0, aRand.z * 6.28) * 0.012;

  float s = ease(uScatter, aRand.y);
  p += normalize(aCloud + 0.001) * s * (3.0 + aRand.z * 6.0);

  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vec4 clip = projectionMatrix * mv;

  // Push points away from the pointer in screen space.
  vec2 ndc = clip.xy / clip.w;
  vec2 d = (ndc - uPointer) * vec2(uAspect, 1.0);
  float force = smoothstep(0.38, 0.0, length(d)) * uRepel;
  clip.xy += normalize(d + 0.0001) / vec2(uAspect, 1.0) * force * clip.w;
  gl_Position = clip;

  float depth = -mv.z;
  gl_PointSize = uSize * uPixelRatio * (0.75 + aRand.z * 0.5) * (18.0 / depth);
  float fade = smoothstep(30.0, 13.0, depth);
  float twinkle = 0.75 + 0.25 * sin(uTime * 1.5 + aRand.y * 40.0);
  vAlpha = mix(0.2, 0.95, fade) * twinkle * ease(uIntro, o) * (1.0 - s * 0.8);
  vAccent = aRand.w;
}
`;

const fragmentShader = /* glsl */ `
uniform vec3 uColor;
uniform vec3 uAccent;
varying float vAlpha;
varying float vAccent;
void main() {
  float r = length(gl_PointCoord - 0.5);
  float disc = smoothstep(0.5, 0.3, r);
  if (disc <= 0.0) discard;
  gl_FragColor = vec4(mix(uColor, uAccent, vAccent), disc * vAlpha);
}
`;

function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function buildShapes() {
  const rand = rng(20220128);
  const n = CONFIG.count;
  const mark = new Float32Array(n * 3);
  const cloud = new Float32Array(n * 3);
  const lattice = new Float32Array(n * 3);
  const randoms = new Float32Array(n * 4);

  // Sample the brand mark on an offscreen canvas.
  const ctx = document.createElement("canvas").getContext("2d")!;
  const paths = BRAND_PATHS.map((d) => new Path2D(d));
  const scale = 11 / 95;

  // Ordered grid of points on the front and back faces, plus a few in between.
  const cells: [number, number][] = [];
  for (let gy = 0; gy <= 95; gy += CONFIG.grid) {
    for (let gx = 0; gx <= 72; gx += CONFIG.grid) {
      if (paths.some((p) => ctx.isPointInPath(p, gx, gy))) cells.push([gx, gy]);
    }
  }
  const layers = Math.max(1, Math.ceil(n / cells.length));

  for (let i = 0; i < n; i++) {
    const [x, y] = cells[i % cells.length];
    const l = Math.floor(i / cells.length);
    const layer = layers > 1 ? l / (layers - 1) - 0.5 : 0;
    mark.set([(x - 36) * scale, (47.5 - y) * scale, layer * CONFIG.depth], i * 3);

    // Loose shell of points: the unformed idea.
    const u = rand() * 2 - 1;
    const th = rand() * Math.PI * 2;
    const r = 3.2 + Math.pow(rand(), 0.6) * 3.4;
    const k = Math.sqrt(1 - u * u);
    cloud.set([Math.cos(th) * k * r, u * r, Math.sin(th) * k * r], i * 3);

    // Stacked rings: structured, production-ready.
    const rings = 28;
    const per = 125;
    const ring = i % rings;
    const idx = Math.floor(i / rings);
    const shell = Math.floor(idx / per);
    const ang = ((idx % per) / per) * Math.PI * 2 + ring * 0.05;
    const rr = 4.6 - shell * 1.3 - Math.cos((ring / (rings - 1)) * Math.PI * 2) * 0.6;
    lattice.set([Math.cos(ang) * rr, (ring / (rings - 1) - 0.5) * 10, Math.sin(ang) * rr], i * 3);

    randoms.set([y / 95 * 0.7 + rand() * 0.3, rand(), rand(), rand() < CONFIG.accentShare ? 1 : 0], i * 4);
  }
  return { mark, cloud, lattice, randoms };
}

/** Maps loop time to morph progress, holding on each shape. */
function morphAt(t: number) {
  const phase = (t % CONFIG.cycle) / CONFIG.cycle;
  const seg = (from: number, to: number) => Math.min(Math.max((phase - from) / (to - from), 0), 1);
  return seg(0.02, 0.18) + seg(0.56, 0.7) + seg(0.86, 1);
}

function Points({ still, pointer }: { still: boolean; pointer: RefObject<{ x: number; y: number; on: number }> }) {
  const group = useRef<THREE.Group>(null);
  const material = useRef<THREE.ShaderMaterial>(null);
  const { viewport, gl, size } = useThree();
  const shapes = useMemo(() => buildShapes(), []);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMorph: { value: still ? 1 : 0 },
      uScatter: { value: 0 },
      uIntro: { value: still ? 1 : 0 },
      uSize: { value: CONFIG.size },
      uPixelRatio: { value: 1 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uAspect: { value: 1 },
      uRepel: { value: 0 },
      uColor: { value: new THREE.Color(CONFIG.color) },
      uAccent: { value: new THREE.Color(CONFIG.accent) },
    }),
    [still],
  );

  const wide = size.width >= 1024;
  const fit = wide ? Math.min(1, viewport.height / 17) * 0.76 : Math.min(0.75, viewport.width / 17);

  useFrame((state, delta) => {
    const m = material.current;
    const g = group.current;
    if (!m || !g) return;
    const u = m.uniforms;
    const t = state.clock.elapsedTime;
    const dt = Math.min(delta, 0.05);
    u.uPixelRatio.value = gl.getPixelRatio();
    u.uAspect.value = size.width / size.height;
    u.uSize.value = CONFIG.size * (wide ? 1 : 0.75);
    if (still) {
      g.rotation.set(0.08, -0.35, 0);
      return;
    }
    u.uTime.value = t;
    u.uIntro.value = Math.min(t / 2.2, 1);
    u.uMorph.value = morphAt(t + 0.3);
    const scroll = Math.min(window.scrollY / window.innerHeight, 1);
    u.uScatter.value = THREE.MathUtils.damp(u.uScatter.value, scroll, 6, dt);

    const p = pointer.current;
    const target = u.uPointer.value as THREE.Vector2;
    target.x = THREE.MathUtils.damp(target.x, p.x, 8, dt);
    target.y = THREE.MathUtils.damp(target.y, p.y, 8, dt);
    u.uRepel.value = THREE.MathUtils.damp(u.uRepel.value, p.on * CONFIG.repel, 4, dt);

    const sway = u.uRepel.value / CONFIG.repel;
    g.rotation.y = -0.3 + Math.sin(t * 0.35) * 0.45 + target.x * 0.25 * sway;
    g.rotation.x = 0.1 - target.y * 0.12 * sway;
  });

  return (
    <group ref={group} scale={fit} position={[wide ? viewport.width * 0.2 : 0, wide ? 1.1 : 1.6, 0]}>
      <points frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[shapes.mark, 3]} />
          <bufferAttribute attach="attributes-aCloud" args={[shapes.cloud, 3]} />
          <bufferAttribute attach="attributes-aLattice" args={[shapes.lattice, 3]} />
          <bufferAttribute attach="attributes-aRand" args={[shapes.randoms, 4]} />
        </bufferGeometry>
        <shaderMaterial
          ref={material}
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          uniforms={uniforms}
          transparent
          depthWrite={false}
        />
      </points>
    </group>
  );
}

export default function HeroCloud() {
  const wrap = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: 0, y: 0, on: 0 });
  const [visible, setVisible] = useState(true);
  const [still] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(el);
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointer.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
        on: 1,
      };
    };
    const leave = () => {
      pointer.current.on = 0;
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      io.disconnect();
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div ref={wrap} className="absolute inset-0">
      <Canvas
        camera={{ position: [0, 0, 20], fov: 50 }}
        dpr={[1, 1.75]}
        gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
        frameloop={still ? "demand" : visible ? "always" : "never"}
        flat
        linear
      >
        <Points still={still} pointer={pointer} />
      </Canvas>
    </div>
  );
}

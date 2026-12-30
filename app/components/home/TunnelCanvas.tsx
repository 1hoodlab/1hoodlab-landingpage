"use client";

import { Canvas } from "@react-three/fiber";
import { TorusPointCloud } from "../../lab3/TorusPointCloud";

export default function TunnelCanvas({ active }: { active: boolean }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 0], fov: 74, near: 0.01 }}
      dpr={[1, 1.5]}
      gl={{ antialias: false, powerPreference: "high-performance" }}
      frameloop={active ? "always" : "never"}
    >
      <color attach="background" args={["#111111"]} />
      <TorusPointCloud />
    </Canvas>
  );
}

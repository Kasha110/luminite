"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, ContactShadows } from "@react-three/drei";
import { Bottle } from "./Bottle";

type Props = {
  accent?: string;
  exploded?: number;
  spin?: number;
  interactive?: boolean;
};

/**
 * Shared 3D canvas wrapper that provides cinematic lighting, a subtle
 * environment, and soft contact shadows. Used by hero, product, and recs.
 */
export function BottleStage({
  accent = "#c9a96a",
  exploded = 0,
  spin = 0.2,
  interactive = true,
}: Props) {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0.4, 5.5], fov: 30 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className="!absolute inset-0"
    >
      <color attach="background" args={["#000000"]} />
      <fog attach="fog" args={["#050507", 7, 14]} />

      <ambientLight intensity={0.35} />
      <directionalLight
        position={[5, 6, 4]}
        intensity={1.4}
        color={"#ffffff"}
      />
      <spotLight
        position={[-4, 3, 2]}
        angle={0.45}
        penumbra={0.8}
        intensity={2.8}
        color={accent}
      />
      <spotLight
        position={[4, -1, 3]}
        angle={0.5}
        penumbra={1}
        intensity={1.4}
        color={"#bf8cff"}
      />
      <pointLight position={[0, 1, 3]} intensity={0.6} />

      <Suspense fallback={null}>
        <Bottle accent={accent} exploded={exploded} spin={spin} />
        <ContactShadows
          position={[0, -1.55, 0]}
          opacity={0.5}
          scale={6}
          blur={2.2}
          far={3}
        />
        <Environment preset="studio" />
      </Suspense>

      {/* Scene ambient particles */}
      <group>
        {Array.from({ length: 24 }).map((_, i) => (
          <mesh
            key={i}
            position={[
              Math.sin(i * 1.3) * 2.8,
              Math.cos(i * 0.7) * 1.6,
              Math.cos(i * 1.1) * 2,
            ]}
          >
            <sphereGeometry args={[0.01 + (i % 3) * 0.005, 8, 8]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={0.5} />
          </mesh>
        ))}
      </group>

      {interactive ? null : null}
    </Canvas>
  );
}

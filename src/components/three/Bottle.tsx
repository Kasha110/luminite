"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

type BottleProps = {
  /** Accent color used for liquid + rim lighting. */
  accent?: string;
  /** If true, the bottle parts drift apart into an exploded view. */
  exploded?: number; // 0..1
  /** Base rotation speed (radians/second). */
  spin?: number;
};

/**
 * A stylized futuristic perfume bottle built from primitives — no external
 * GLTF asset, so the build has no runtime download dependency.
 * Parts: anchor base, prism glass body, sensor collar, milled cap.
 */
export function Bottle({
  accent = "#c9a96a",
  exploded = 0,
  spin = 0.15,
}: BottleProps) {
  const group = useRef<THREE.Group>(null!);
  const glass = useRef<THREE.Mesh>(null!);
  const cap = useRef<THREE.Mesh>(null!);
  const collar = useRef<THREE.Mesh>(null!);
  const base = useRef<THREE.Mesh>(null!);
  const liquid = useRef<THREE.Mesh>(null!);

  useFrame((state, delta) => {
    if (group.current) {
      group.current.rotation.y += spin * delta;
      // Subtle breathing float
      group.current.position.y =
        Math.sin(state.clock.elapsedTime * 0.8) * 0.06;
    }
    // Exploded offsets
    const e = exploded;
    if (cap.current) cap.current.position.y = 1.55 + e * 0.8;
    if (collar.current) collar.current.position.y = 1.2 + e * 0.35;
    if (glass.current) glass.current.position.y = 0 + e * 0.02;
    if (base.current) base.current.position.y = -1.15 - e * 0.35;
    if (liquid.current) liquid.current.position.y = -0.1 + e * 0.02;
  });

  return (
    <group ref={group} position={[0, 0, 0]}>
      {/* Floor halo */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.55, 0]}>
        <ringGeometry args={[0.45, 1.4, 64]} />
        <meshBasicMaterial color={accent} transparent opacity={0.12} />
      </mesh>

      {/* Anchor base */}
      <mesh ref={base} position={[0, -1.15, 0]} castShadow>
        <cylinderGeometry args={[0.65, 0.72, 0.18, 64]} />
        <meshStandardMaterial
          color="#1a1a22"
          metalness={0.95}
          roughness={0.25}
        />
      </mesh>

      {/* Prism glass body */}
      <mesh ref={glass} position={[0, 0, 0]} castShadow>
        <boxGeometry args={[1.15, 2.2, 1.15]} />
        <meshPhysicalMaterial
          color="#0b0b10"
          transmission={0.85}
          thickness={0.8}
          roughness={0.08}
          metalness={0.05}
          ior={1.45}
          attenuationColor={accent}
          attenuationDistance={2.2}
          clearcoat={1}
          clearcoatRoughness={0.05}
        />
      </mesh>

      {/* Liquid inside */}
      <mesh ref={liquid} position={[0, -0.1, 0]}>
        <boxGeometry args={[0.95, 1.55, 0.95]} />
        <meshPhysicalMaterial
          color={accent}
          transmission={0.55}
          roughness={0.1}
          thickness={1.5}
          ior={1.33}
          emissive={accent}
          emissiveIntensity={0.12}
        />
      </mesh>

      {/* Sensor collar */}
      <mesh ref={collar} position={[0, 1.2, 0]}>
        <cylinderGeometry args={[0.34, 0.34, 0.22, 64]} />
        <meshStandardMaterial
          color="#e5e5ea"
          metalness={1}
          roughness={0.22}
        />
      </mesh>

      {/* Sensor collar ring */}
      <mesh position={[0, 1.2, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.35, 0.012, 16, 96]} />
        <meshStandardMaterial
          color={accent}
          emissive={accent}
          emissiveIntensity={0.6}
          metalness={1}
          roughness={0.15}
        />
      </mesh>

      {/* Milled cap */}
      <mesh ref={cap} position={[0, 1.55, 0]} castShadow>
        <cylinderGeometry args={[0.33, 0.33, 0.38, 6]} />
        <meshStandardMaterial
          color="#d6d6dc"
          metalness={1}
          roughness={0.18}
        />
      </mesh>

      {/* Tiny sparkle on cap */}
      <mesh position={[0.14, 1.75, 0.14]}>
        <sphereGeometry args={[0.02, 16, 16]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
    </group>
  );
}

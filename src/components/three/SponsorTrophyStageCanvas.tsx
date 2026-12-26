"use client";

import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer, OrbitControls, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { WebGLFallbackBoundary } from "./WebGLFallbackBoundary";
import { useInViewport } from "./useInViewport";
import { SponsorshipTier } from "@/data/sponsors";

const TIER_VISUALS: Record<
  SponsorshipTier["id"],
  { primary: string; secondary: string; emissive: string }
> = {
  title: { primary: "#F5C451", secondary: "#FFE18B", emissive: "#B8860B" },
  diamond: { primary: "#E0F2FE", secondary: "#7DD3FC", emissive: "#0284C7" },
  platinum: { primary: "#E2E8F0", secondary: "#94A3B8", emissive: "#475569" },
  gold: { primary: "#D4A037", secondary: "#FDE68A", emissive: "#92400E" },
  silver: { primary: "#CBD5E1", secondary: "#94A3B8", emissive: "#334155" },
  bronze: { primary: "#CD7F32", secondary: "#FDBA74", emissive: "#7C2D12" },
};

function TierTrophyMonument({ tierId }: { tierId: SponsorshipTier["id"] }) {
  const sculptRef = useRef<THREE.Group>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const palette = TIER_VISUALS[tierId];

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (sculptRef.current) {
      sculptRef.current.rotation.y += delta * 0.55;
    }
    if (ringARef.current) {
      ringARef.current.rotation.z += delta * 0.7;
      ringARef.current.rotation.x = Math.sin(t * 0.7) * 0.35 + 0.6;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.z -= delta * 0.5;
      ringBRef.current.rotation.y = Math.cos(t * 0.6) * 0.4;
    }
  });

  return (
    <group position={[0, -0.15, 0]}>
      {/* Velvet & Brass Stepped Award Pedestal */}
      <mesh position={[0, -1.22, 0]}>
        <cylinderGeometry args={[1.4, 1.58, 0.28, 36]} />
        <meshStandardMaterial color="#4A090B" roughness={0.5} metalness={0.25} />
      </mesh>
      <mesh position={[0, -1.04, 0]}>
        <cylinderGeometry args={[1.15, 1.28, 0.16, 36]} />
        <meshStandardMaterial color="#180C0A" roughness={0.4} metalness={0.45} />
      </mesh>
      <mesh position={[0, -0.96, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.16, 0.04, 14, 48]} />
        <meshStandardMaterial color={palette.primary} metalness={0.92} roughness={0.18} />
      </mesh>

      <Float speed={2.1} rotationIntensity={0.15} floatIntensity={0.35}>
        <group ref={sculptRef} position={[0, 0.18, 0]}>
          {tierId === "title" && (
            <group>
              {/* Crowned Golden Obelisk */}
              <mesh position={[0, 0.05, 0]}>
                <octahedronGeometry args={[0.78, 0]} />
                <meshStandardMaterial
                  color={palette.primary}
                  emissive={palette.emissive}
                  emissiveIntensity={0.35}
                  metalness={0.94}
                  roughness={0.14}
                />
              </mesh>
              <mesh position={[0, 0.92, 0]}>
                <coneGeometry args={[0.32, 0.48, 6]} />
                <meshStandardMaterial color={palette.secondary} metalness={0.95} roughness={0.12} />
              </mesh>
              <mesh position={[0, -0.68, 0]}>
                <cylinderGeometry args={[0.25, 0.55, 0.42, 18]} />
                <meshStandardMaterial color="#7B1113" metalness={0.5} roughness={0.3} />
              </mesh>
            </group>
          )}

          {tierId === "diamond" && (
            <group>
              <mesh>
                <icosahedronGeometry args={[0.82, 0]} />
                <meshPhysicalMaterial
                  color={palette.primary}
                  emissive={palette.emissive}
                  emissiveIntensity={0.25}
                  metalness={0.35}
                  roughness={0.08}
                  clearcoat={1}
                  clearcoatRoughness={0.05}
                />
              </mesh>
              <mesh>
                <icosahedronGeometry args={[0.96, 0]} />
                <meshStandardMaterial color={palette.secondary} wireframe />
              </mesh>
            </group>
          )}

          {tierId === "platinum" && (
            <mesh>
              <torusKnotGeometry args={[0.56, 0.18, 96, 20]} />
              <meshStandardMaterial
                color={palette.primary}
                metalness={0.96}
                roughness={0.12}
              />
            </mesh>
          )}

          {tierId === "gold" && (
            <group>
              {/* Brass Film Reel Sculpture */}
              <mesh>
                <torusGeometry args={[0.76, 0.08, 16, 48]} />
                <meshStandardMaterial color={palette.primary} metalness={0.92} roughness={0.18} />
              </mesh>
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.24, 0.24, 0.22, 24]} />
                <meshStandardMaterial color={palette.secondary} metalness={0.95} roughness={0.15} />
              </mesh>
              {[0, 1, 2, 3, 4, 5].map((i) => {
                const a = (i * Math.PI * 2) / 6;
                return (
                  <mesh
                    key={i}
                    position={[Math.cos(a) * 0.38, Math.sin(a) * 0.38, 0]}
                    rotation={[0, 0, a]}
                  >
                    <boxGeometry args={[0.68, 0.06, 0.04]} />
                    <meshStandardMaterial color={palette.primary} metalness={0.9} roughness={0.2} />
                  </mesh>
                );
              })}
            </group>
          )}

          {(tierId === "silver" || tierId === "bronze") && (
            <group>
              <mesh>
                <dodecahedronGeometry args={[0.72, 0]} />
                <meshStandardMaterial
                  color={palette.primary}
                  emissive={palette.emissive}
                  emissiveIntensity={0.22}
                  metalness={0.88}
                  roughness={0.22}
                />
              </mesh>
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.96, 0.04, 12, 42]} />
                <meshStandardMaterial color={palette.secondary} metalness={0.9} roughness={0.2} />
              </mesh>
            </group>
          )}
        </group>
      </Float>

      {/* Dual Orbiting Aura Rings */}
      <mesh ref={ringARef} position={[0, 0.18, 0]}>
        <torusGeometry args={[1.38, 0.025, 10, 56]} />
        <meshStandardMaterial color={palette.secondary} metalness={0.9} roughness={0.18} />
      </mesh>
      <mesh ref={ringBRef} position={[0, 0.18, 0]} rotation={[1.1, 0.4, 0]}>
        <torusGeometry args={[1.55, 0.018, 10, 56]} />
        <meshStandardMaterial color="#9E1B1E" metalness={0.75} roughness={0.25} />
      </mesh>
    </group>
  );
}

export function SponsorTrophyStageCanvas({
  selectedTier,
}: {
  selectedTier: SponsorshipTier["id"];
}) {
  const { ref, inView } = useInViewport("120px");

  return (
    <div ref={ref} className="h-full w-full">
      <WebGLFallbackBoundary
        fallback={
          <div className="h-full w-full flex items-center justify-center rounded-2xl border border-marquee-gold/30 bg-cinema-velvet/40 p-6">
            <span className="font-poster text-xl text-marquee-amber">
              {selectedTier.toUpperCase()} TIER TROPHY
            </span>
          </div>
        }
      >
        <Canvas
          frameloop={inView ? "always" : "never"}
          dpr={[1, 1.5]}
          camera={{ position: [0, 0.35, 4.4], fov: 42 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        >
          <ambientLight intensity={0.8} color="#FFE7BA" />
          <directionalLight position={[4, 5, 4]} intensity={2.2} color="#FFF0C8" />
          <pointLight position={[-3, 1, 2]} intensity={1.7} color="#9E1B1E" />

          <Environment resolution={128}>
            <Lightformer
              form="rect"
              intensity={2.8}
              color="#FFE18B"
              position={[0, 5, 3]}
              rotation={[Math.PI / 2, 0, 0]}
              scale={[10, 4, 1]}
            />
            <Lightformer
              form="ring"
              intensity={2.2}
              color="#38BDF8"
              position={[4, 1, -2]}
              scale={4}
            />
            <Lightformer
              form="ring"
              intensity={2}
              color="#9E1B1E"
              position={[-4, 1, 2]}
              scale={4}
            />
          </Environment>

          <TierTrophyMonument tierId={selectedTier} />

          <Sparkles
            count={40}
            scale={[4.5, 3.2, 4.5]}
            size={2.3}
            speed={0.38}
            color={TIER_VISUALS[selectedTier].secondary}
            opacity={0.75}
          />

          <OrbitControls
            enableZoom={false}
            enablePan={false}
            rotateSpeed={0.68}
          />
        </Canvas>
      </WebGLFallbackBoundary>
    </div>
  );
}

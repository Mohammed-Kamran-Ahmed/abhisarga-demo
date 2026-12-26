"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { WebGLFallbackBoundary } from "./WebGLFallbackBoundary";
import { useInViewport } from "./useInViewport";

function FilmReel({
  position,
  radius = 0.72,
  speed = 0.7,
}: {
  position: [number, number, number];
  radius?: number;
  speed?: number;
}) {
  const reelRef = useRef<THREE.Group>(null);

  const spokes = useMemo(() => [0, 1, 2, 3, 4], []);

  useFrame((_, delta) => {
    if (reelRef.current) {
      reelRef.current.rotation.z -= delta * speed;
    }
  });

  return (
    <group ref={reelRef} position={position}>
      {/* Outer metallic brass rim */}
      <mesh>
        <torusGeometry args={[radius, 0.055, 12, 36]} />
        <meshStandardMaterial color="#E5B44B" metalness={0.78} roughness={0.28} />
      </mesh>
      {/* Inner celluloid film coil */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[radius * 0.78, radius * 0.78, 0.11, 28]} />
        <meshStandardMaterial color="#21110E" metalness={0.3} roughness={0.65} />
      </mesh>
      {/* Center brass hub */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.16, 0.16, 0.16, 18]} />
        <meshStandardMaterial color="#F5C451" metalness={0.85} roughness={0.2} />
      </mesh>
      {/* Spokes */}
      {spokes.map((idx) => {
        const angle = (idx * Math.PI * 2) / spokes.length;
        return (
          <mesh
            key={idx}
            position={[
              Math.cos(angle) * (radius * 0.45),
              Math.sin(angle) * (radius * 0.45),
              0.07,
            ]}
            rotation={[0, 0, angle]}
          >
            <boxGeometry args={[radius * 0.85, 0.06, 0.025]} />
            <meshStandardMaterial color="#C9A15E" metalness={0.7} roughness={0.35} />
          </mesh>
        );
      })}
    </group>
  );
}

function VintageProjector() {
  const groupRef = useRef<THREE.Group>(null);
  const beamRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.rotation.y =
        -0.42 + Math.sin(t * 0.45) * 0.08 + state.pointer.x * 0.18;
      groupRef.current.rotation.x = 0.06 + state.pointer.y * 0.08;
    }
    if (beamRef.current) {
      const mat = beamRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = 0.16 + Math.sin(t * 7.5) * 0.025;
    }
  });

  return (
    <group ref={groupRef} position={[0.45, -0.05, 0]} scale={0.95}>
      {/* Main Cast-Iron Projector Body */}
      <mesh position={[0, -0.15, 0]}>
        <boxGeometry args={[1.55, 0.92, 0.72]} />
        <meshStandardMaterial color="#2A1713" metalness={0.55} roughness={0.45} />
      </mesh>

      {/* Crimson Side Accent Plate */}
      <mesh position={[0, -0.15, 0.37]}>
        <boxGeometry args={[1.28, 0.65, 0.04]} />
        <meshStandardMaterial color="#7B1113" metalness={0.3} roughness={0.5} />
      </mesh>

      {/* Gold Plaque Trim */}
      <mesh position={[0, -0.15, 0.395]}>
        <boxGeometry args={[0.72, 0.24, 0.02]} />
        <meshStandardMaterial color="#E5B44B" metalness={0.85} roughness={0.22} />
      </mesh>

      {/* Lamp House Rear Cylinder */}
      <mesh position={[-0.65, -0.08, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.32, 0.32, 0.58, 20]} />
        <meshStandardMaterial color="#3B231C" metalness={0.6} roughness={0.4} />
      </mesh>

      {/* Brass Projection Lens Barrel */}
      <mesh position={[0.96, -0.05, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <cylinderGeometry args={[0.2, 0.25, 0.58, 22]} />
        <meshStandardMaterial color="#D4A037" metalness={0.85} roughness={0.2} />
      </mesh>

      {/* Glowing Amber Lens Element */}
      <mesh position={[1.25, -0.05, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <cylinderGeometry args={[0.16, 0.16, 0.04, 20]} />
        <meshBasicMaterial color="#FFE18B" />
      </mesh>

      {/* Volumetric-style Light Cone */}
      <mesh
        ref={beamRef}
        position={[3.05, -0.05, 0]}
        rotation={[0, 0, Math.PI / 2]}
      >
        <coneGeometry args={[1.45, 3.6, 24, 1, true]} />
        <meshBasicMaterial
          color="#F5C451"
          transparent
          opacity={0.16}
          side={THREE.DoubleSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Twin Film Reels on Top */}
      <FilmReel position={[-0.45, 0.85, 0]} radius={0.68} speed={0.85} />
      <FilmReel position={[0.58, 0.72, 0]} radius={0.54} speed={1.1} />

      {/* Tripod / Pedestal Base */}
      <mesh position={[0, -0.78, 0]}>
        <cylinderGeometry args={[0.14, 0.42, 0.42, 16]} />
        <meshStandardMaterial color="#1B0E0B" metalness={0.7} roughness={0.35} />
      </mesh>
    </group>
  );
}

function RetroClapperboard() {
  const clapperTopRef = useRef<THREE.Group>(null);
  const boardRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (clapperTopRef.current) {
      // Periodic gentle clap motion every ~4 seconds
      const cycle = t % 4.2;
      const angle =
        cycle < 0.45 ? Math.sin((cycle / 0.45) * Math.PI) * 0.36 : 0.06;
      clapperTopRef.current.rotation.z = angle;
    }
    if (boardRef.current) {
      boardRef.current.rotation.y = 0.45 + Math.sin(t * 0.6) * 0.12;
    }
  });

  const stripes = useMemo(() => [-0.45, -0.15, 0.15, 0.45], []);

  return (
    <Float speed={2} rotationIntensity={0.25} floatIntensity={0.45}>
      <group ref={boardRef} position={[-1.95, 0.15, 0.45]} scale={0.78}>
        {/* Slate Body */}
        <mesh position={[0, -0.1, 0]}>
          <boxGeometry args={[1.35, 1.0, 0.08]} />
          <meshStandardMaterial color="#180D0B" roughness={0.5} metalness={0.2} />
        </mesh>
        {/* Gold Border Accent */}
        <mesh position={[0, -0.1, 0.045]}>
          <boxGeometry args={[1.22, 0.86, 0.015]} />
          <meshStandardMaterial color="#7B1113" roughness={0.45} />
        </mesh>
        {/* Hinge Bar */}
        <mesh position={[0, 0.45, 0]}>
          <boxGeometry args={[1.35, 0.12, 0.09]} />
          <meshStandardMaterial color="#F4E6C8" roughness={0.35} />
        </mesh>
        {/* Animated Top Clapper Stick */}
        <group ref={clapperTopRef} position={[-0.66, 0.54, 0]}>
          <mesh position={[0.66, 0.06, 0]}>
            <boxGeometry args={[1.35, 0.13, 0.09]} />
            <meshStandardMaterial color="#1A0E0C" roughness={0.4} />
          </mesh>
          {stripes.map((x, idx) => (
            <mesh key={idx} position={[0.66 + x, 0.06, 0.048]} rotation={[0, 0, 0.35]}>
              <boxGeometry args={[0.12, 0.12, 0.01]} />
              <meshStandardMaterial color="#F5C451" emissive="#B8860B" emissiveIntensity={0.25} />
            </mesh>
          ))}
        </group>
      </group>
    </Float>
  );
}

function InstancedMarqueeRing() {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const count = 26;
  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime;
    const radius = 3.1;
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + t * 0.08;
      dummy.position.set(Math.cos(a) * radius, Math.sin(a) * 1.95, -1.6);
      const pulse = 0.85 + 0.35 * Math.sin(t * 3.5 + i * 0.7);
      dummy.scale.setScalar(pulse);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[0.055, 8, 8]} />
      <meshBasicMaterial color="#FFE18B" />
    </instancedMesh>
  );
}

export function RetroCinemaHeroCanvas() {
  const { ref, inView } = useInViewport("120px");

  return (
    <div ref={ref} className="relative h-full w-full">
      <WebGLFallbackBoundary
        fallback={
          <div className="h-full w-full flex items-center justify-center rounded-2xl border border-marquee-gold/30 bg-cinema-velvet/40 p-8 text-center">
            <p className="font-serif text-parchment-200">
              Abhisarga 2027 • Retro & Indian Cinema 3D Theatre
            </p>
          </div>
        }
      >
        <Canvas
          frameloop={inView ? "always" : "never"}
          dpr={[1, 1.5]}
          camera={{ position: [0, 0.35, 5.4], fov: 42 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
        >
          <ambientLight intensity={0.7} color="#FFE7BA" />
          <directionalLight position={[4, 6, 4]} intensity={2.1} color="#FFF0C8" />
          <pointLight position={[-3, 2, 3]} intensity={1.8} color="#9E1B1E" />
          <pointLight position={[2.2, 0.2, 2.5]} intensity={2.2} color="#F5C451" />

          <VintageProjector />
          <RetroClapperboard />
          <InstancedMarqueeRing />

          <Sparkles
            count={36}
            scale={[6, 3.5, 3]}
            size={2.2}
            speed={0.3}
            color="#FFE18B"
            opacity={0.65}
          />

          <OrbitControls
            enableZoom={false}
            enablePan={false}
            minPolarAngle={Math.PI / 2.6}
            maxPolarAngle={Math.PI / 1.75}
            minAzimuthAngle={-0.55}
            maxAzimuthAngle={0.55}
            rotateSpeed={0.55}
          />
        </Canvas>
      </WebGLFallbackBoundary>
    </div>
  );
}

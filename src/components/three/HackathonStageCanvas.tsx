"use client";

import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer, OrbitControls, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { WebGLFallbackBoundary } from "./WebGLFallbackBoundary";
import { useInViewport } from "./useInViewport";

function RetroTerminalAndOrbiter() {
  const orbitRingRef = useRef<THREE.Mesh>(null);
  const orbitRingTwoRef = useRef<THREE.Mesh>(null);
  const satRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (orbitRingRef.current) {
      orbitRingRef.current.rotation.z += delta * 0.45;
      orbitRingRef.current.rotation.x = 0.75 + Math.sin(t * 0.6) * 0.12;
    }
    if (orbitRingTwoRef.current) {
      orbitRingTwoRef.current.rotation.z -= delta * 0.32;
      orbitRingTwoRef.current.rotation.y = 0.6 + Math.cos(t * 0.5) * 0.15;
    }
    if (satRef.current) {
      satRef.current.position.x = Math.cos(t * 1.1) * 1.9;
      satRef.current.position.z = Math.sin(t * 1.1) * 1.9;
      satRef.current.position.y = Math.sin(t * 1.8) * 0.35;
      satRef.current.rotation.y += delta * 1.2;
    }
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.65;
      coreRef.current.rotation.x = Math.sin(t * 0.7) * 0.25;
    }
  });

  return (
    <group position={[0, -0.1, 0]}>
      <Float speed={1.8} rotationIntensity={0.2} floatIntensity={0.35}>
        {/* Retro 90s CRT Monitor */}
        <group>
          <mesh position={[0, 0.25, 0]}>
            <boxGeometry args={[1.65, 1.28, 1.15]} />
            <meshStandardMaterial color="#EAD5AD" roughness={0.48} metalness={0.18} />
          </mesh>
          <mesh position={[0, 0.27, 0.56]}>
            <boxGeometry args={[1.38, 1.0, 0.06]} />
            <meshStandardMaterial color="#231410" roughness={0.38} metalness={0.25} />
          </mesh>
          <mesh position={[0, 0.27, 0.595]}>
            <planeGeometry args={[1.22, 0.84]} />
            <meshBasicMaterial color="#13291A" />
          </mesh>
          <mesh ref={coreRef} position={[0, 0.27, 0.65]}>
            <octahedronGeometry args={[0.25, 0]} />
            <meshStandardMaterial
              color="#F5C451"
              emissive="#E5B44B"
              emissiveIntensity={0.95}
              wireframe
            />
          </mesh>
          <mesh position={[0, -0.58, 0.42]} rotation={[-0.18, 0, 0]}>
            <boxGeometry args={[1.75, 0.14, 0.68]} />
            <meshStandardMaterial color="#C9A15E" roughness={0.42} metalness={0.38} />
          </mesh>
          <mesh position={[0, -0.42, 0]}>
            <cylinderGeometry args={[0.32, 0.48, 0.22, 20]} />
            <meshStandardMaterial color="#7B1113" metalness={0.48} roughness={0.35} />
          </mesh>
        </group>
      </Float>

      {/* Cosmix Dual Orbital Rings */}
      <mesh ref={orbitRingRef} position={[0, 0.25, 0]}>
        <torusGeometry args={[1.9, 0.03, 12, 56]} />
        <meshStandardMaterial color="#F5C451" metalness={0.92} roughness={0.18} />
      </mesh>
      <mesh ref={orbitRingTwoRef} position={[0, 0.25, 0]} rotation={[0.8, 0.4, 0]}>
        <torusGeometry args={[2.12, 0.018, 10, 56]} />
        <meshStandardMaterial color="#9E1B1E" metalness={0.75} roughness={0.25} />
      </mesh>

      {/* Orbiting Space-Tech Film Reel Satellite */}
      <group ref={satRef} position={[1.9, 0.25, 0]}>
        <mesh>
          <torusGeometry args={[0.25, 0.045, 12, 28]} />
          <meshStandardMaterial color="#F5C451" metalness={0.9} roughness={0.2} />
        </mesh>
        <mesh>
          <boxGeometry args={[0.16, 0.16, 0.16]} />
          <meshStandardMaterial color="#9E1B1E" metalness={0.5} roughness={0.35} />
        </mesh>
      </group>
    </group>
  );
}

export function HackathonStageCanvas() {
  const { ref, inView } = useInViewport("120px");

  return (
    <div ref={ref} className="h-full w-full">
      <WebGLFallbackBoundary
        fallback={
          <div className="h-full w-full flex items-center justify-center rounded-2xl border border-marquee-gold/30 bg-cinema-velvet/40 p-6">
            <span className="font-poster text-xl tracking-widest text-marquee-amber">
              AGENTICA • IDEAVERSE • COSMIX
            </span>
          </div>
        }
      >
        <Canvas
          frameloop={inView ? "always" : "never"}
          dpr={[1, 1.5]}
          camera={{ position: [0, 0.4, 4.8], fov: 42 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        >
          <ambientLight intensity={0.78} color="#FFE7BA" />
          <directionalLight position={[3, 5, 4]} intensity={2.1} color="#FFF0C8" />
          <pointLight position={[-3, 1, 2]} intensity={1.7} color="#9E1B1E" />

          <Environment resolution={128}>
            <Lightformer
              form="rect"
              intensity={2.4}
              color="#FFE18B"
              position={[0, 5, 3]}
              rotation={[Math.PI / 2, 0, 0]}
              scale={[10, 4, 1]}
            />
            <Lightformer
              form="ring"
              intensity={2}
              color="#9E1B1E"
              position={[-4, 1, 2]}
              scale={4}
            />
          </Environment>

          <RetroTerminalAndOrbiter />

          <Sparkles
            count={34}
            scale={[5, 3.2, 3.2]}
            size={2.2}
            speed={0.35}
            color="#F5C451"
            opacity={0.68}
          />

          <OrbitControls
            enableZoom={false}
            enablePan={false}
            rotateSpeed={0.6}
          />
        </Canvas>
      </WebGLFallbackBoundary>
    </div>
  );
}

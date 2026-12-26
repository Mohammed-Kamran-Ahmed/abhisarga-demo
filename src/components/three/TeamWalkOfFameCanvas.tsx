"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer, OrbitControls, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { WebGLFallbackBoundary } from "./WebGLFallbackBoundary";
import { useInViewport } from "./useInViewport";

function DirectorTrophyAndStar() {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  const starGeo = useMemo(() => {
    const shape = new THREE.Shape();
    const spikes = 5;
    const outer = 0.72;
    const inner = 0.32;
    for (let i = 0; i < spikes * 2; i++) {
      const r = i % 2 === 0 ? outer : inner;
      const a = (i * Math.PI) / spikes - Math.PI / 2;
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r;
      if (i === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    }
    shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.14,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.03,
      bevelSegments: 2,
    });
    geo.center();
    return geo;
  }, []);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.48;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z -= delta * 0.35;
      ringRef.current.rotation.x = 0.9 + Math.sin(state.clock.elapsedTime * 0.6) * 0.15;
    }
  });

  return (
    <group position={[0, -0.1, 0]}>
      {/* Velvet Pedestal */}
      <mesh position={[0, -1.18, 0]}>
        <cylinderGeometry args={[1.3, 1.48, 0.24, 36]} />
        <meshStandardMaterial color="#4A090B" roughness={0.5} metalness={0.25} />
      </mesh>
      <mesh position={[0, -1.04, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.3, 0.04, 12, 48]} />
        <meshStandardMaterial color="#F5C451" metalness={0.92} roughness={0.18} />
      </mesh>

      <Float speed={2} rotationIntensity={0.2} floatIntensity={0.35}>
        <group ref={groupRef} position={[0, 0.2, 0]}>
          {/* Walk of Fame Golden 3D Star */}
          <mesh geometry={starGeo}>
            <meshStandardMaterial
              color="#F5C451"
              emissive="#B8860B"
              emissiveIntensity={0.3}
              metalness={0.94}
              roughness={0.16}
            />
          </mesh>

          {/* Vintage Director's Megaphone */}
          <group position={[0.92, -0.35, 0.35]} rotation={[0.2, -0.5, 0.3]}>
            <mesh rotation={[0, 0, -Math.PI / 2]}>
              <coneGeometry args={[0.32, 0.72, 22, 1, true]} />
              <meshStandardMaterial
                color="#7B1113"
                metalness={0.4}
                roughness={0.38}
                side={THREE.DoubleSide}
              />
            </mesh>
            <mesh position={[0.34, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
              <torusGeometry args={[0.31, 0.03, 10, 24]} />
              <meshStandardMaterial color="#F5C451" metalness={0.92} roughness={0.18} />
            </mesh>
            <mesh position={[-0.18, -0.22, 0]}>
              <boxGeometry args={[0.08, 0.28, 0.08]} />
              <meshStandardMaterial color="#231410" metalness={0.5} roughness={0.4} />
            </mesh>
          </group>

          {/* Mini Brass Film Reel */}
          <group position={[-0.95, 0.3, -0.2]} rotation={[0.3, 0.4, 0]}>
            <mesh>
              <torusGeometry args={[0.36, 0.045, 12, 32]} />
              <meshStandardMaterial color="#FFE18B" metalness={0.92} roughness={0.18} />
            </mesh>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.12, 0.12, 0.1, 16]} />
              <meshStandardMaterial color="#7B1113" metalness={0.5} roughness={0.35} />
            </mesh>
          </group>
        </group>
      </Float>

      <mesh ref={ringRef} position={[0, 0.2, 0]}>
        <torusGeometry args={[1.48, 0.024, 10, 56]} />
        <meshStandardMaterial color="#E5B44B" metalness={0.9} roughness={0.2} />
      </mesh>
    </group>
  );
}

export function TeamWalkOfFameCanvas() {
  const { ref, inView } = useInViewport("120px");

  return (
    <div ref={ref} className="h-full w-full">
      <WebGLFallbackBoundary
        fallback={
          <div className="h-full w-full flex items-center justify-center rounded-2xl border border-marquee-gold/30 bg-cinema-velvet/40 p-6">
            <span className="font-poster text-xl text-marquee-amber">
              ABHISARGA CREW WALK OF FAME
            </span>
          </div>
        }
      >
        <Canvas
          frameloop={inView ? "always" : "never"}
          dpr={[1, 1.5]}
          camera={{ position: [0, 0.35, 4.3], fov: 42 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        >
          <ambientLight intensity={0.85} color="#FFE7BA" />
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
              intensity={2}
              color="#9E1B1E"
              position={[-4, 1, 2]}
              scale={4}
            />
          </Environment>

          <DirectorTrophyAndStar />

          <Sparkles
            count={42}
            scale={[4.5, 3, 4.5]}
            size={2.3}
            speed={0.4}
            color="#FFE18B"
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

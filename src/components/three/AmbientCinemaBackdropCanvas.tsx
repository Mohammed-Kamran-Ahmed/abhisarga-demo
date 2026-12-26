"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { WebGLFallbackBoundary } from "./WebGLFallbackBoundary";
import { cinemaSharedState } from "@/lib/cinemaState";

function DetailedAmbientReel({
  position,
  radius,
  speed,
  tilt,
}: {
  position: [number, number, number];
  radius: number;
  speed: number;
  tilt: [number, number, number];
}) {
  const groupRef = useRef<THREE.Group>(null);
  const spokes = useMemo(() => [0, 1, 2, 3, 4, 5], []);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.z += delta * speed;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.25} floatIntensity={0.55}>
      <group ref={groupRef} position={position} rotation={tilt}>
        <mesh>
          <torusGeometry args={[radius, 0.06, 14, 44]} />
          <meshStandardMaterial color="#F5C451" metalness={0.92} roughness={0.18} />
        </mesh>
        <mesh>
          <torusGeometry args={[radius * 0.78, 0.02, 10, 36]} />
          <meshStandardMaterial color="#C9A15E" metalness={0.85} roughness={0.25} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.22, 0.22, 0.14, 20]} />
          <meshStandardMaterial color="#7B1113" metalness={0.55} roughness={0.35} />
        </mesh>
        {spokes.map((idx) => {
          const a = (idx * Math.PI * 2) / spokes.length;
          return (
            <mesh
              key={idx}
              position={[Math.cos(a) * radius * 0.44, Math.sin(a) * radius * 0.44, 0]}
              rotation={[0, 0, a]}
            >
              <boxGeometry args={[radius * 0.78, 0.05, 0.025]} />
              <meshStandardMaterial color="#E5B44B" metalness={0.88} roughness={0.22} />
            </mesh>
          );
        })}
      </group>
    </Float>
  );
}

function FloatingCinemaArtifacts() {
  const camRig = useRef<THREE.Group>(null);
  const gemsRef = useRef<THREE.InstancedMesh>(null);
  const count = 18;
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const seeds = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        x: Math.sin(i * 1.9) * 5.2,
        y: Math.cos(i * 2.3) * 2.8,
        z: -1.5 - (i % 5) * 1.1,
        speed: 0.4 + (i % 4) * 0.2,
      })),
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (camRig.current) {
      camRig.current.rotation.y = THREE.MathUtils.lerp(
        camRig.current.rotation.y,
        cinemaSharedState.mouseX * 0.08,
        Math.min(1, delta * 3)
      );
      camRig.current.rotation.x = THREE.MathUtils.lerp(
        camRig.current.rotation.x,
        -cinemaSharedState.mouseY * 0.06,
        Math.min(1, delta * 3)
      );
    }

    if (gemsRef.current) {
      for (let i = 0; i < count; i++) {
        const s = seeds[i];
        dummy.position.set(
          s.x + Math.sin(t * 0.45 + i) * 0.3,
          s.y + Math.cos(t * 0.55 + i) * 0.3,
          s.z
        );
        dummy.rotation.set(t * s.speed, t * s.speed * 0.7, i);
        dummy.scale.setScalar(0.11 + (i % 3) * 0.04);
        dummy.updateMatrix();
        gemsRef.current.setMatrixAt(i, dummy.matrix);
      }
      gemsRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group ref={camRig}>
      <DetailedAmbientReel
        position={[-3.6, 1.45, -2.3]}
        radius={1.2}
        speed={0.32}
        tilt={[0.28, 0.42, 0]}
      />
      <DetailedAmbientReel
        position={[3.65, -1.25, -2.7]}
        radius={1.0}
        speed={-0.4}
        tilt={[-0.22, -0.48, 0.15]}
      />
      <DetailedAmbientReel
        position={[0.2, 2.3, -4.5]}
        radius={0.75}
        speed={0.5}
        tilt={[0.4, 0.1, 0]}
      />

      <instancedMesh ref={gemsRef} args={[undefined, undefined, count]}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial color="#F5C451" metalness={0.92} roughness={0.18} />
      </instancedMesh>

      <Sparkles
        count={64}
        scale={[12, 7, 6]}
        size={2.5}
        speed={0.3}
        color="#FFE18B"
        opacity={0.58}
      />
    </group>
  );
}

export function AmbientCinemaBackdropCanvas() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-75"
    >
      <WebGLFallbackBoundary fallback={null}>
        <Canvas
          dpr={[1, 1.35]}
          camera={{ position: [0, 0, 5.4], fov: 45 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        >
          <ambientLight intensity={0.75} color="#FFE7BA" />
          <directionalLight position={[4, 5, 4]} intensity={1.9} color="#F5C451" />
          <pointLight position={[-4, -2, 2]} intensity={1.5} color="#9E1B1E" />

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

          <FloatingCinemaArtifacts />
        </Canvas>
      </WebGLFallbackBoundary>
    </div>
  );
}

"use client";

import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer, OrbitControls, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { WebGLFallbackBoundary } from "./WebGLFallbackBoundary";
import { useInViewport } from "./useInViewport";

function MerchShowcaseObject({
  itemId,
  accentHex,
}: {
  itemId: string;
  accentHex: string;
}) {
  const spinRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (spinRef.current) {
      spinRef.current.rotation.y += delta * 0.55;
    }
  });

  const isMug = itemId === "interval-mug";
  const isPins = itemId === "cassette-pins";
  const isCap = itemId === "directors-cap";
  const isTote = itemId === "celluloid-tote";

  return (
    <group>
      {/* Turntable Velvet & Brass Pedestal */}
      <mesh position={[0, -1.15, 0]}>
        <cylinderGeometry args={[1.38, 1.52, 0.24, 36]} />
        <meshStandardMaterial color="#4A090B" roughness={0.5} metalness={0.28} />
      </mesh>
      <mesh position={[0, -1.02, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.38, 0.045, 14, 48]} />
        <meshStandardMaterial color="#F5C451" metalness={0.92} roughness={0.18} />
      </mesh>

      <Float speed={2} rotationIntensity={0.18} floatIntensity={0.3}>
        <group ref={spinRef} position={[0, 0.05, 0]}>
          {isMug ? (
            <group>
              <mesh>
                <cylinderGeometry args={[0.62, 0.56, 1.25, 32]} />
                <meshStandardMaterial color={accentHex} roughness={0.28} metalness={0.1} />
              </mesh>
              <mesh position={[0.62, 0.02, 0]} rotation={[0, 0, -Math.PI / 2]}>
                <torusGeometry args={[0.34, 0.075, 14, 28, Math.PI]} />
                <meshStandardMaterial color={accentHex} roughness={0.28} metalness={0.1} />
              </mesh>
              <mesh position={[0, 0.05, 0.6]}>
                <boxGeometry args={[0.72, 0.45, 0.04]} />
                <meshStandardMaterial color="#7B1113" roughness={0.38} />
              </mesh>
            </group>
          ) : isPins ? (
            <group>
              <mesh position={[-0.45, 0.25, 0]}>
                <boxGeometry args={[1.15, 0.72, 0.14]} />
                <meshStandardMaterial color="#F5C451" metalness={0.92} roughness={0.18} />
              </mesh>
              <mesh position={[-0.68, 0.25, 0.09]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.14, 0.14, 0.04, 18]} />
                <meshStandardMaterial color="#160B09" />
              </mesh>
              <mesh position={[-0.22, 0.25, 0.09]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.14, 0.14, 0.04, 18]} />
                <meshStandardMaterial color="#160B09" />
              </mesh>
              <mesh position={[0.55, -0.35, 0.15]} rotation={[0, 0, -0.15]}>
                <boxGeometry args={[0.92, 0.78, 0.12]} />
                <meshStandardMaterial color="#7B1113" metalness={0.7} roughness={0.26} />
              </mesh>
            </group>
          ) : isCap ? (
            <group>
              <mesh position={[0, 0.05, 0]}>
                <sphereGeometry args={[0.78, 28, 18, 0, Math.PI * 2, 0, Math.PI / 2]} />
                <meshStandardMaterial color={accentHex} roughness={0.72} />
              </mesh>
              <mesh position={[0, 0.02, 0.68]} rotation={[0.15, 0, 0]}>
                <cylinderGeometry args={[0.76, 0.84, 0.07, 24, 1, false, -0.9, 1.8]} />
                <meshStandardMaterial color="#4A090B" roughness={0.68} />
              </mesh>
              <mesh position={[0, 0.85, 0]}>
                <sphereGeometry args={[0.09, 14, 14]} />
                <meshStandardMaterial color="#F5C451" metalness={0.9} roughness={0.18} />
              </mesh>
            </group>
          ) : isTote ? (
            <group>
              <mesh position={[0, -0.1, 0]}>
                <boxGeometry args={[1.25, 1.45, 0.36]} />
                <meshStandardMaterial color={accentHex} roughness={0.82} />
              </mesh>
              <mesh position={[0, -0.05, 0.19]}>
                <boxGeometry args={[0.95, 0.72, 0.02]} />
                <meshStandardMaterial color="#7B1113" roughness={0.55} />
              </mesh>
              <mesh position={[0, 0.65, 0]}>
                <torusGeometry args={[0.36, 0.045, 10, 24, Math.PI]} />
                <meshStandardMaterial color="#F5C451" metalness={0.85} roughness={0.22} />
              </mesh>
            </group>
          ) : (
            <group>
              <mesh position={[0, -0.05, 0]}>
                <boxGeometry args={[1.22, 1.48, 0.38]} />
                <meshStandardMaterial color={accentHex} roughness={0.72} />
              </mesh>
              <mesh position={[-0.82, 0.38, 0]} rotation={[0, 0, 0.45]}>
                <boxGeometry args={[0.56, 0.42, 0.34]} />
                <meshStandardMaterial color={accentHex} roughness={0.72} />
              </mesh>
              <mesh position={[0.82, 0.38, 0]} rotation={[0, 0, -0.45]}>
                <boxGeometry args={[0.56, 0.42, 0.34]} />
                <meshStandardMaterial color={accentHex} roughness={0.72} />
              </mesh>
              <mesh position={[0, 0.12, 0.2]}>
                <boxGeometry args={[0.74, 0.56, 0.03]} />
                <meshStandardMaterial color="#F4E6C8" roughness={0.38} />
              </mesh>
              <mesh position={[0, 0.12, 0.22]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.18, 0.18, 0.02, 24]} />
                <meshStandardMaterial color="#F5C451" metalness={0.92} roughness={0.18} />
              </mesh>
            </group>
          )}
        </group>
      </Float>
    </group>
  );
}

export function MerchViewerCanvas({
  itemId,
  accentHex,
}: {
  itemId: string;
  accentHex: string;
}) {
  const { ref, inView } = useInViewport("120px");

  return (
    <div ref={ref} className="h-full w-full">
      <WebGLFallbackBoundary
        fallback={
          <div className="h-full w-full flex items-center justify-center rounded-xl bg-cinema-velvet/40 border border-marquee-gold/30 p-6">
            <span className="font-poster text-xl text-marquee-amber">
              3D Merch Stage
            </span>
          </div>
        }
      >
        <Canvas
          frameloop={inView ? "always" : "never"}
          dpr={[1, 1.5]}
          camera={{ position: [0, 0.25, 4.1], fov: 40 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        >
          <ambientLight intensity={0.85} color="#FFF0D1" />
          <directionalLight position={[3, 4, 4]} intensity={2.1} color="#FFE7BA" />
          <pointLight position={[-3, 1, -2]} intensity={1.6} color="#9E1B1E" />

          <Environment resolution={128}>
            <Lightformer
              form="rect"
              intensity={2.5}
              color="#FFE18B"
              position={[0, 5, 3]}
              rotation={[Math.PI / 2, 0, 0]}
              scale={[10, 4, 1]}
            />
            <Lightformer
              form="ring"
              intensity={1.8}
              color="#9E1B1E"
              position={[-4, 1, 2]}
              scale={4}
            />
          </Environment>

          <MerchShowcaseObject itemId={itemId} accentHex={accentHex} />

          <Sparkles
            count={24}
            scale={[4, 3, 4]}
            size={2}
            speed={0.3}
            color="#FFE18B"
            opacity={0.55}
          />

          <OrbitControls
            enableZoom={false}
            enablePan={false}
            rotateSpeed={0.7}
          />
        </Canvas>
      </WebGLFallbackBoundary>
    </div>
  );
}

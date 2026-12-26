"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, OrbitControls, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { WebGLFallbackBoundary } from "./WebGLFallbackBoundary";
import { useInViewport } from "./useInViewport";
import { ARCHIVE_PHOTOS } from "@/data/archive";

function RevolvingArchiveReel() {
  const carouselRef = useRef<THREE.Group>(null);
  const frames = useMemo(() => ARCHIVE_PHOTOS.slice(0, 8), []);

  const textures = useMemo(() => {
    if (typeof window === "undefined") return [];
    const loader = new THREE.TextureLoader();
    return frames.map((photo) => {
      const tex = loader.load(photo.image);
      tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    });
  }, [frames]);

  useEffect(() => {
    return () => {
      textures.forEach((t) => t.dispose());
    };
  }, [textures]);

  useFrame((_, delta) => {
    if (carouselRef.current) {
      carouselRef.current.rotation.y += delta * 0.28;
    }
  });

  return (
    <group ref={carouselRef} position={[0, 0, 0]}>
      {/* Central Film Reel Core */}
      <mesh>
        <cylinderGeometry args={[0.58, 0.58, 1.5, 28]} />
        <meshStandardMaterial color="#7B1113" metalness={0.55} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.76, 0]}>
        <cylinderGeometry args={[0.92, 0.92, 0.06, 32]} />
        <meshStandardMaterial color="#F5C451" metalness={0.92} roughness={0.18} />
      </mesh>
      <mesh position={[0, -0.76, 0]}>
        <cylinderGeometry args={[0.92, 0.92, 0.06, 32]} />
        <meshStandardMaterial color="#F5C451" metalness={0.92} roughness={0.18} />
      </mesh>

      {/* Orbiting 35mm Celluloid Frames with Real Abhisarga '26 Photos */}
      {frames.map((photo, i) => {
        const angle = (i / frames.length) * Math.PI * 2;
        const radius = 2.15;
        const tex = textures[i];
        return (
          <group
            key={photo.id}
            position={[Math.cos(angle) * radius, 0, Math.sin(angle) * radius]}
            rotation={[0, -angle + Math.PI / 2, 0]}
          >
            {/* Outer Celluloid Frame */}
            <mesh>
              <boxGeometry args={[1.18, 0.9, 0.045]} />
              <meshStandardMaterial color="#180C0A" metalness={0.3} roughness={0.45} />
            </mesh>
            {/* Brass Trim Frame */}
            <mesh position={[0, 0, 0.022]}>
              <boxGeometry args={[1.04, 0.76, 0.015]} />
              <meshStandardMaterial color="#E5B44B" metalness={0.85} roughness={0.22} />
            </mesh>
            {/* Real Photo Print (Front & Back) */}
            <mesh position={[0, 0, 0.034]}>
              <planeGeometry args={[0.94, 0.66]} />
              {tex ? (
                <meshBasicMaterial map={tex} toneMapped={false} />
              ) : (
                <meshStandardMaterial color="#EAD5AD" />
              )}
            </mesh>
            <mesh position={[0, 0, -0.026]} rotation={[0, Math.PI, 0]}>
              <planeGeometry args={[0.94, 0.66]} />
              {tex ? (
                <meshBasicMaterial map={tex} toneMapped={false} />
              ) : (
                <meshStandardMaterial color="#EAD5AD" />
              )}
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

export function ArchiveReelCanvas() {
  const { ref, inView } = useInViewport("120px");

  return (
    <div ref={ref} className="h-full w-full">
      <WebGLFallbackBoundary
        fallback={
          <div className="h-full w-full flex items-center justify-center rounded-2xl border border-marquee-gold/30 bg-cinema-velvet/40 p-6">
            <span className="font-poster text-xl text-marquee-amber">
              35mm Archive Reel
            </span>
          </div>
        }
      >
        <Canvas
          frameloop={inView ? "always" : "never"}
          dpr={[1, 1.5]}
          camera={{ position: [0, 1.05, 5.1], fov: 42 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        >
          <ambientLight intensity={0.85} color="#FFE7BA" />
          <directionalLight position={[4, 5, 4]} intensity={2.0} color="#FFF0C8" />
          <pointLight position={[-3, 2, -2]} intensity={1.6} color="#9E1B1E" />

          <Environment resolution={128}>
            <Lightformer
              form="rect"
              intensity={2.6}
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

          <RevolvingArchiveReel />

          <Sparkles
            count={36}
            scale={[6, 3, 6]}
            size={2.2}
            speed={0.3}
            color="#FFE18B"
            opacity={0.65}
          />

          <OrbitControls
            enableZoom={false}
            enablePan={false}
            rotateSpeed={0.65}
          />
        </Canvas>
      </WebGLFallbackBoundary>
    </div>
  );
}

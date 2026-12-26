"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { WebGLFallbackBoundary } from "./WebGLFallbackBoundary";
import { cinemaSharedState } from "@/lib/cinemaState";

const PALETTE_COLORS = {
  gold: new THREE.Color("#F5C451"),
  crimson: new THREE.Color("#EF4444"),
  technicolor: new THREE.Color("#38BDF8"),
};

function SpinningFilmReel({
  position,
  radius = 0.72,
  speed = 0.8,
}: {
  position: [number, number, number];
  radius?: number;
  speed?: number;
}) {
  const ref = useRef<THREE.Group>(null);
  const spokes = useMemo(() => [0, 1, 2, 3, 4, 5], []);

  useFrame((_, delta) => {
    if (ref.current) {
      const boost = 1 + cinemaSharedState.reelBoost;
      ref.current.rotation.z -= delta * speed * boost;
    }
  });

  return (
    <group ref={ref} position={position}>
      {/* Outer Brass Rim */}
      <mesh>
        <torusGeometry args={[radius, 0.065, 16, 48]} />
        <meshStandardMaterial color="#F5C451" metalness={0.92} roughness={0.18} />
      </mesh>
      {/* Inner Flange Ring */}
      <mesh>
        <torusGeometry args={[radius * 0.82, 0.02, 10, 40]} />
        <meshStandardMaterial color="#C9A15E" metalness={0.85} roughness={0.25} />
      </mesh>
      {/* Celluloid Spool Core */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[radius * 0.72, radius * 0.72, 0.14, 32]} />
        <meshStandardMaterial color="#1A0C0A" metalness={0.35} roughness={0.6} />
      </mesh>
      {/* Polished Brass Hub */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.19, 0.19, 0.2, 24]} />
        <meshStandardMaterial color="#FFE18B" metalness={0.95} roughness={0.14} />
      </mesh>
      {spokes.map((idx) => {
        const angle = (idx * Math.PI * 2) / spokes.length;
        return (
          <mesh
            key={idx}
            position={[
              Math.cos(angle) * (radius * 0.45),
              Math.sin(angle) * (radius * 0.45),
              0.08,
            ]}
            rotation={[0, 0, angle]}
          >
            <boxGeometry args={[radius * 0.78, 0.06, 0.025]} />
            <meshStandardMaterial color="#E5B44B" metalness={0.88} roughness={0.22} />
          </mesh>
        );
      })}
    </group>
  );
}

function HeroProjectorAssembly() {
  const groupRef = useRef<THREE.Group>(null);
  const innerBeamRef = useRef<THREE.Mesh>(null);
  const outerBeamRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const mx = cinemaSharedState.mouseX;
    const my = cinemaSharedState.mouseY;

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        -0.48 + Math.sin(t * 0.4) * 0.08 + mx * 0.34,
        0.08
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        0.06 + my * 0.2,
        0.08
      );
    }

    if (innerBeamRef.current) {
      const mat = innerBeamRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = 0.26 + Math.sin(t * 9) * 0.04;
      mat.color.lerp(PALETTE_COLORS[cinemaSharedState.palette], 0.08);
    }
    if (outerBeamRef.current) {
      const mat = outerBeamRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = 0.11 + Math.sin(t * 6) * 0.02;
      mat.color.lerp(PALETTE_COLORS[cinemaSharedState.palette], 0.08);
    }
  });

  return (
    <group ref={groupRef} position={[1.65, 0.1, 0.35]} scale={1.06}>
      {/* Main Cast-Iron & Velvet Projector Chassis */}
      <mesh position={[0, -0.15, 0]}>
        <boxGeometry args={[1.68, 1.0, 0.78]} />
        <meshStandardMaterial color="#23120F" metalness={0.72} roughness={0.34} />
      </mesh>
      {/* Top Crown Plate */}
      <mesh position={[0, 0.38, 0]}>
        <boxGeometry args={[1.5, 0.08, 0.68]} />
        <meshStandardMaterial color="#C9A15E" metalness={0.85} roughness={0.22} />
      </mesh>
      {/* Crimson Side Housing */}
      <mesh position={[0, -0.15, 0.4]}>
        <boxGeometry args={[1.36, 0.7, 0.04]} />
        <meshStandardMaterial color="#7B1113" metalness={0.35} roughness={0.42} />
      </mesh>
      {/* Gold Nameplate + Ruby Power Jewel */}
      <mesh position={[0, -0.15, 0.425]}>
        <boxGeometry args={[0.78, 0.25, 0.02]} />
        <meshStandardMaterial color="#E5B44B" metalness={0.9} roughness={0.18} />
      </mesh>
      <mesh position={[-0.52, 0.08, 0.425]}>
        <sphereGeometry args={[0.045, 12, 12]} />
        <meshStandardMaterial color="#EF4444" emissive="#FF2E2E" emissiveIntensity={1.6} />
      </mesh>

      {/* Rear Lamp House */}
      <mesh position={[-0.7, -0.08, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.34, 0.34, 0.6, 24]} />
        <meshStandardMaterial color="#3B231C" metalness={0.68} roughness={0.36} />
      </mesh>

      {/* Stepped Brass Projection Lens Barrel */}
      <mesh position={[0.96, -0.05, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <cylinderGeometry args={[0.23, 0.29, 0.56, 26]} />
        <meshStandardMaterial color="#D4A037" metalness={0.92} roughness={0.16} />
      </mesh>
      <mesh position={[1.28, -0.05, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <cylinderGeometry args={[0.26, 0.22, 0.16, 26]} />
        <meshStandardMaterial color="#FFE18B" metalness={0.95} roughness={0.14} />
      </mesh>
      {/* Glowing Optical Glass Lens */}
      <mesh position={[1.37, -0.05, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <cylinderGeometry args={[0.19, 0.19, 0.03, 24]} />
        <meshBasicMaterial color="#FFF3C4" />
      </mesh>

      {/* Dual Volumetric Light Cones */}
      <mesh ref={innerBeamRef} position={[3.65, -0.05, 0]} rotation={[0, 0, Math.PI / 2]}>
        <coneGeometry args={[1.65, 4.6, 28, 1, true]} />
        <meshBasicMaterial
          color="#F5C451"
          transparent
          opacity={0.26}
          side={THREE.DoubleSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      <mesh ref={outerBeamRef} position={[4.1, -0.05, 0]} rotation={[0, 0, Math.PI / 2]}>
        <coneGeometry args={[2.55, 5.5, 28, 1, true]} />
        <meshBasicMaterial
          color="#F5C451"
          transparent
          opacity={0.11}
          side={THREE.DoubleSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Twin 35mm Reels */}
      <SpinningFilmReel position={[-0.46, 0.9, 0]} radius={0.74} speed={0.95} />
      <SpinningFilmReel position={[0.64, 0.76, 0]} radius={0.58} speed={1.25} />

      {/* Pedestal Column */}
      <mesh position={[0, -0.86, 0]}>
        <cylinderGeometry args={[0.16, 0.48, 0.56, 20]} />
        <meshStandardMaterial color="#1B0E0B" metalness={0.75} roughness={0.32} />
      </mesh>
    </group>
  );
}

function FloatingPhoenixEmblem({
  position,
  scale = 1,
}: {
  position: [number, number, number];
  scale?: number;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const texture = useMemo(() => {
    if (typeof window === "undefined") return null;
    const loader = new THREE.TextureLoader();
    const tex = loader.load("/images/mascot-phoenix.png");
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, []);

  useEffect(() => {
    return () => {
      texture?.dispose();
    };
  }, [texture]);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y =
        Math.sin(state.clock.elapsedTime * 0.55) * 0.28 +
        cinemaSharedState.mouseX * 0.22;
    }
  });

  if (!texture) return null;

  return (
    <Float speed={2.1} rotationIntensity={0.18} floatIntensity={0.55}>
      <group ref={groupRef} position={position} scale={scale}>
        {/* Golden Halo Ring */}
        <mesh>
          <torusGeometry args={[0.92, 0.032, 12, 48]} />
          <meshStandardMaterial
            color="#F5C451"
            emissive="#B8860B"
            emissiveIntensity={0.45}
            metalness={0.92}
            roughness={0.16}
          />
        </mesh>
        {/* Mascot Medallion Plane */}
        <mesh position={[0, 0, 0.02]}>
          <planeGeometry args={[1.5, 1.5]} />
          <meshBasicMaterial map={texture} transparent alphaTest={0.08} side={THREE.DoubleSide} />
        </mesh>
      </group>
    </Float>
  );
}

function CinemaProjectionScreen({
  zPos,
  scale = 1,
}: {
  zPos: number;
  scale?: number;
}) {
  const videoTex = useMemo(() => {
    if (typeof window === "undefined") return null;
    const video = document.createElement("video");
    video.src = "/videos/retro-film-reel-clean.mp4";
    video.crossOrigin = "anonymous";
    video.loop = true;
    video.muted = true;
    video.playsInline = true;
    video.play().catch(() => {});
    const tex = new THREE.VideoTexture(video);
    tex.colorSpace = THREE.SRGBColorSpace;
    return { tex, video };
  }, []);

  useEffect(() => {
    return () => {
      if (videoTex) {
        videoTex.video.pause();
        videoTex.video.src = "";
        videoTex.tex.dispose();
      }
    };
  }, [videoTex]);

  const curtainPleats = useMemo(() => [-3.35, -3.05, -2.75, 2.75, 3.05, 3.35], []);

  return (
    <group position={[0, 0.2, zPos]} scale={scale}>
      {/* Gold Outer Cinema Screen Frame */}
      <mesh>
        <boxGeometry args={[5.15, 3.05, 0.14]} />
        <meshStandardMaterial color="#C9A15E" metalness={0.86} roughness={0.22} />
      </mesh>
      {/* Inner Dark Bezel */}
      <mesh position={[0, 0, 0.06]}>
        <boxGeometry args={[4.85, 2.75, 0.04]} />
        <meshStandardMaterial color="#160B09" roughness={0.6} />
      </mesh>
      {/* Live Retro Film Reel Projection Surface */}
      <mesh position={[0, 0, 0.09]}>
        <planeGeometry args={[4.58, 2.52]} />
        {videoTex ? (
          <meshBasicMaterial map={videoTex.tex} color="#FFE8B5" toneMapped={false} />
        ) : (
          <meshBasicMaterial color="#EAD5AD" />
        )}
      </mesh>

      {/* Draped 3D Velvet Side Curtains */}
      {curtainPleats.map((x, idx) => (
        <mesh key={idx} position={[x, -0.1, 0.28]}>
          <cylinderGeometry args={[0.22, 0.26, 4.4, 14]} />
          <meshStandardMaterial color="#5C0A0C" roughness={0.82} metalness={0.12} />
        </mesh>
      ))}
    </group>
  );
}

function HeroClapperboard() {
  const topRef = useRef<THREE.Group>(null);
  const boardRef = useRef<THREE.Group>(null);
  const stripes = useMemo(() => [-0.45, -0.15, 0.15, 0.45], []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (topRef.current) {
      const cycle = t % 3.4;
      topRef.current.rotation.z =
        cycle < 0.45 ? Math.sin((cycle / 0.45) * Math.PI) * 0.48 : 0.04;
    }
    if (boardRef.current) {
      boardRef.current.rotation.y =
        0.48 + Math.sin(t * 0.6) * 0.16 + cinemaSharedState.mouseX * 0.25;
      boardRef.current.rotation.x = cinemaSharedState.mouseY * 0.12;
    }
  });

  return (
    <Float speed={2.2} rotationIntensity={0.32} floatIntensity={0.55}>
      <group ref={boardRef} position={[-2.35, -0.45, 0.9]} scale={0.78}>
        <mesh position={[0, -0.1, 0]}>
          <boxGeometry args={[1.4, 1.04, 0.08]} />
          <meshStandardMaterial color="#180D0B" roughness={0.42} metalness={0.28} />
        </mesh>
        <mesh position={[0, -0.1, 0.045]}>
          <boxGeometry args={[1.24, 0.88, 0.015]} />
          <meshStandardMaterial color="#7B1113" roughness={0.45} />
        </mesh>
        {/* Brass Hinge Plate */}
        <mesh position={[-0.62, 0.48, 0.05]}>
          <boxGeometry args={[0.16, 0.16, 0.03]} />
          <meshStandardMaterial color="#F5C451" metalness={0.9} roughness={0.18} />
        </mesh>
        <mesh position={[0, 0.46, 0]}>
          <boxGeometry args={[1.4, 0.12, 0.09]} />
          <meshStandardMaterial color="#F4E6C8" roughness={0.35} />
        </mesh>
        <group ref={topRef} position={[-0.68, 0.55, 0]}>
          <mesh position={[0.68, 0.06, 0]}>
            <boxGeometry args={[1.4, 0.13, 0.09]} />
            <meshStandardMaterial color="#1A0E0C" roughness={0.4} />
          </mesh>
          {stripes.map((x, idx) => (
            <mesh key={idx} position={[0.68 + x, 0.06, 0.05]} rotation={[0, 0, 0.35]}>
              <boxGeometry args={[0.13, 0.12, 0.01]} />
              <meshStandardMaterial
                color="#F5C451"
                emissive="#B8860B"
                emissiveIntensity={0.45}
                metalness={0.85}
                roughness={0.2}
              />
            </mesh>
          ))}
        </group>
      </group>
    </Float>
  );
}

function TheatreAuditoriumSeats() {
  const backsRef = useRef<THREE.InstancedMesh>(null);
  const cushionsRef = useRef<THREE.InstancedMesh>(null);
  const rows = 5;
  const cols = 12;
  const count = rows * cols;
  const dummy = useMemo(() => new THREE.Object3D(), []);

  useEffect(() => {
    if (!backsRef.current || !cushionsRef.current) return;
    let idx = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const offset = c - (cols - 1) / 2;
        const curveY = Math.pow(offset * 0.14, 2);
        const x = offset * 0.72;
        const y = -2.25 + r * 0.18;
        const z = 2.1 - r * 0.9 + curveY;

        dummy.position.set(x, y + 0.16, z);
        dummy.rotation.set(-0.12, -offset * 0.03, 0);
        dummy.scale.set(0.46, 0.48, 0.12);
        dummy.updateMatrix();
        backsRef.current.setMatrixAt(idx, dummy.matrix);

        dummy.position.set(x, y - 0.04, z + 0.14);
        dummy.rotation.set(0, -offset * 0.03, 0);
        dummy.scale.set(0.46, 0.14, 0.34);
        dummy.updateMatrix();
        cushionsRef.current.setMatrixAt(idx, dummy.matrix);
        idx++;
      }
    }
    backsRef.current.instanceMatrix.needsUpdate = true;
    cushionsRef.current.instanceMatrix.needsUpdate = true;
  }, [dummy]);

  return (
    <group>
      <instancedMesh ref={backsRef} args={[undefined, undefined, count]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#6B0E11" roughness={0.75} metalness={0.18} />
      </instancedMesh>
      <instancedMesh ref={cushionsRef} args={[undefined, undefined, count]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#4A090B" roughness={0.8} metalness={0.12} />
      </instancedMesh>
    </group>
  );
}

function CurvedFilmstripHighway() {
  const { railA, railB, rungs } = useMemo(() => {
    const ptsA = [
      new THREE.Vector3(-4.0, -1.6, 2.5),
      new THREE.Vector3(2.8, 0.8, -2.5),
      new THREE.Vector3(-3.4, 1.4, -7.5),
      new THREE.Vector3(3.2, -0.8, -12.5),
      new THREE.Vector3(-2.8, 1.1, -17.5),
      new THREE.Vector3(0.3, 0.2, -23.0),
    ];
    const ptsB = ptsA.map((p) => new THREE.Vector3(p.x + 0.42, p.y - 0.08, p.z));
    const curveA = new THREE.CatmullRomCurve3(ptsA);
    const curveB = new THREE.CatmullRomCurve3(ptsB);
    const rungItems: { pos: THREE.Vector3; rotY: number }[] = [];
    for (let i = 0; i <= 28; i++) {
      const t = i / 28;
      const a = curveA.getPoint(t);
      const b = curveB.getPoint(t);
      const mid = a.clone().add(b).multiplyScalar(0.5);
      rungItems.push({ pos: mid, rotY: Math.atan2(b.z - a.z, b.x - a.x) });
    }
    return {
      railA: new THREE.TubeGeometry(curveA, 96, 0.05, 8, false),
      railB: new THREE.TubeGeometry(curveB, 96, 0.05, 8, false),
      rungs: rungItems,
    };
  }, []);

  return (
    <group>
      <mesh geometry={railA}>
        <meshStandardMaterial
          color="#F5C451"
          emissive="#7B1113"
          emissiveIntensity={0.3}
          metalness={0.88}
          roughness={0.2}
        />
      </mesh>
      <mesh geometry={railB}>
        <meshStandardMaterial
          color="#E5B44B"
          emissive="#7B1113"
          emissiveIntensity={0.3}
          metalness={0.88}
          roughness={0.2}
        />
      </mesh>
      {rungs.map((r, idx) => (
        <mesh key={idx} position={r.pos} rotation={[0, r.rotY, 0]}>
          <boxGeometry args={[0.45, 0.03, 0.14]} />
          <meshStandardMaterial color="#1C0E0B" metalness={0.5} roughness={0.5} />
        </mesh>
      ))}
    </group>
  );
}

function InstancedGoldenTickets() {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const count = 26;
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const seeds = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        x: Math.sin(i * 2.1) * 4.4,
        y: Math.cos(i * 1.7) * 2.3,
        z: 1.5 - i * 0.92,
        speed: 0.45 + (i % 4) * 0.22,
      })),
    []
  );

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime;
    for (let i = 0; i < count; i++) {
      const s = seeds[i];
      dummy.position.set(
        s.x + Math.sin(t * 0.6 + i) * 0.35,
        s.y + Math.cos(t * 0.7 + i) * 0.3,
        s.z
      );
      dummy.rotation.set(t * s.speed * 0.4, t * s.speed, i * 0.4);
      dummy.scale.set(0.56, 0.3, 0.035);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#F5C451" metalness={0.92} roughness={0.18} />
    </instancedMesh>
  );
}

function TheatreProsceniumArch({ zPos }: { zPos: number }) {
  const bulbsRef = useRef<THREE.InstancedMesh>(null);
  const count = 34;
  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame((state) => {
    if (!bulbsRef.current) return;
    const t = state.clock.elapsedTime;
    for (let i = 0; i < count; i++) {
      const angle = (i / (count - 1)) * Math.PI;
      dummy.position.set(Math.cos(angle) * 4.45, Math.sin(angle) * 2.65 - 0.1, zPos);
      const pulse = 0.72 + 0.5 * Math.sin(t * 5 - i * 0.55);
      dummy.scale.setScalar(pulse);
      dummy.updateMatrix();
      bulbsRef.current.setMatrixAt(i, dummy.matrix);
    }
    bulbsRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <group>
      <mesh position={[-4.45, -0.4, zPos]}>
        <cylinderGeometry args={[0.42, 0.52, 5.5, 18]} />
        <meshStandardMaterial color="#5C0A0C" roughness={0.62} metalness={0.22} />
      </mesh>
      <mesh position={[4.45, -0.4, zPos]}>
        <cylinderGeometry args={[0.42, 0.52, 5.5, 18]} />
        <meshStandardMaterial color="#5C0A0C" roughness={0.62} metalness={0.22} />
      </mesh>
      {/* Brass Pillar Collars */}
      <mesh position={[-4.45, 2.2, zPos]}>
        <cylinderGeometry args={[0.52, 0.45, 0.24, 18]} />
        <meshStandardMaterial color="#E5B44B" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[4.45, 2.2, zPos]}>
        <cylinderGeometry args={[0.52, 0.45, 0.24, 18]} />
        <meshStandardMaterial color="#E5B44B" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[0, -0.1, zPos]}>
        <torusGeometry args={[4.45, 0.15, 12, 48, Math.PI]} />
        <meshStandardMaterial color="#E5B44B" metalness={0.92} roughness={0.18} />
      </mesh>
      <instancedMesh ref={bulbsRef} args={[undefined, undefined, count]}>
        <sphereGeometry args={[0.075, 10, 10]} />
        <meshBasicMaterial color="#FFE18B" />
      </instancedMesh>
    </group>
  );
}

function RetroBoomboxAndGramophone({
  position,
}: {
  position: [number, number, number];
}) {
  const discRef = useRef<THREE.Group>(null);
  const boomRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (discRef.current) discRef.current.rotation.y += delta * 1.1;
    if (boomRef.current) {
      boomRef.current.rotation.y =
        -0.35 + Math.sin(state.clock.elapsedTime * 0.8) * 0.25;
    }
  });

  return (
    <group position={position}>
      <Float speed={1.7} floatIntensity={0.45}>
        <group position={[1.45, -0.25, 0]} rotation={[0.32, -0.35, 0]}>
          <mesh position={[0, -0.35, 0]}>
            <boxGeometry args={[1.6, 0.45, 1.6]} />
            <meshStandardMaterial color="#4A090B" roughness={0.45} metalness={0.25} />
          </mesh>
          <group ref={discRef} position={[0, -0.08, 0]}>
            <mesh>
              <cylinderGeometry args={[0.68, 0.68, 0.04, 32]} />
              <meshStandardMaterial color="#160B09" metalness={0.55} roughness={0.24} />
            </mesh>
            <mesh position={[0, 0.025, 0]}>
              <cylinderGeometry args={[0.24, 0.24, 0.02, 24]} />
              <meshStandardMaterial color="#E5B44B" metalness={0.9} roughness={0.18} />
            </mesh>
          </group>
          <mesh position={[-0.42, 0.45, -0.3]} rotation={[0.55, 0, -0.35]}>
            <coneGeometry args={[0.58, 1.1, 24, 1, true]} />
            <meshStandardMaterial
              color="#F5C451"
              metalness={0.94}
              roughness={0.16}
              side={THREE.DoubleSide}
            />
          </mesh>
        </group>
      </Float>

      <Float speed={2.0} floatIntensity={0.45}>
        <group ref={boomRef} position={[-1.85, 0.45, -1.2]} scale={0.9}>
          <mesh>
            <boxGeometry args={[2.1, 1.05, 0.55]} />
            <meshStandardMaterial color="#231410" metalness={0.62} roughness={0.34} />
          </mesh>
          <mesh position={[-0.68, -0.02, 0.28]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.34, 0.34, 0.06, 22]} />
            <meshStandardMaterial color="#E5B44B" metalness={0.88} roughness={0.2} />
          </mesh>
          <mesh position={[0.68, -0.02, 0.28]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.34, 0.34, 0.06, 22]} />
            <meshStandardMaterial color="#E5B44B" metalness={0.88} roughness={0.2} />
          </mesh>
          <mesh position={[0, -0.04, 0.29]}>
            <boxGeometry args={[0.56, 0.36, 0.03]} />
            <meshStandardMaterial color="#7B1113" roughness={0.4} />
          </mesh>
          <mesh position={[0, 0.68, 0]}>
            <boxGeometry args={[1.2, 0.1, 0.12]} />
            <meshStandardMaterial color="#C9A15E" metalness={0.85} roughness={0.22} />
          </mesh>
        </group>
      </Float>
    </group>
  );
}

function ShowtimeDoubleFeatureProps({ zPos }: { zPos: number }) {
  const crtRef = useRef<THREE.Group>(null);
  const micRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (crtRef.current) {
      crtRef.current.rotation.y = 0.4 + Math.sin(t * 0.7) * 0.18;
    }
    if (micRef.current) {
      micRef.current.rotation.y = -0.35 + Math.cos(t * 0.7) * 0.18;
    }
  });

  return (
    <group position={[0, 0, zPos]}>
      <Float speed={1.8} floatIntensity={0.4}>
        <group ref={crtRef} position={[-2.3, 0.2, 0]} scale={0.9}>
          <mesh>
            <boxGeometry args={[1.55, 1.2, 1.05]} />
            <meshStandardMaterial color="#EAD5AD" roughness={0.45} metalness={0.18} />
          </mesh>
          <mesh position={[0, 0.04, 0.54]}>
            <planeGeometry args={[1.15, 0.8]} />
            <meshBasicMaterial color="#163322" />
          </mesh>
        </group>
      </Float>

      <Float speed={2.1} floatIntensity={0.45}>
        <group ref={micRef} position={[2.3, 0.1, -0.5]}>
          <mesh position={[0, -0.7, 0]}>
            <cylinderGeometry args={[0.04, 0.05, 1.7, 12]} />
            <meshStandardMaterial color="#C9A15E" metalness={0.9} roughness={0.18} />
          </mesh>
          <mesh position={[0, 0.25, 0]}>
            <capsuleGeometry args={[0.18, 0.22, 8, 16]} />
            <meshStandardMaterial color="#F5C451" metalness={0.94} roughness={0.16} />
          </mesh>
        </group>
      </Float>
    </group>
  );
}

function SweepingStageSpotlights({ zPos }: { zPos: number }) {
  const leftBeam = useRef<THREE.Mesh>(null);
  const rightBeam = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (leftBeam.current) {
      leftBeam.current.rotation.z = -0.38 + Math.sin(t * 0.9) * 0.32;
      (leftBeam.current.material as THREE.MeshBasicMaterial).color.lerp(
        PALETTE_COLORS[cinemaSharedState.palette],
        0.08
      );
    }
    if (rightBeam.current) {
      rightBeam.current.rotation.z = 0.38 - Math.sin(t * 0.9) * 0.32;
    }
  });

  return (
    <group position={[0, 2.5, zPos]}>
      <mesh ref={leftBeam} position={[-2.7, -1.7, 0]}>
        <coneGeometry args={[1.55, 4.9, 20, 1, true]} />
        <meshBasicMaterial
          color="#FFE18B"
          transparent
          opacity={0.14}
          side={THREE.DoubleSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      <mesh ref={rightBeam} position={[2.7, -1.7, 0]}>
        <coneGeometry args={[1.55, 4.9, 20, 1, true]} />
        <meshBasicMaterial
          color="#9E1B1E"
          transparent
          opacity={0.18}
          side={THREE.DoubleSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}

function ScrollCameraAndCorridor({
  scrollProgressRef,
}: {
  scrollProgressRef: React.MutableRefObject<number>;
}) {
  const smoothScroll = useRef(0);
  const keyLightRef = useRef<THREE.PointLight>(null);
  const targetLookAt = useMemo(() => new THREE.Vector3(0, 0, 0), []);

  useFrame((state, delta) => {
    if (cinemaSharedState.reelBoost > 0.01) {
      cinemaSharedState.reelBoost = THREE.MathUtils.lerp(
        cinemaSharedState.reelBoost,
        0,
        Math.min(1, delta * 2.2)
      );
    } else {
      cinemaSharedState.reelBoost = 0;
    }

    smoothScroll.current = THREE.MathUtils.lerp(
      smoothScroll.current,
      scrollProgressRef.current,
      Math.min(1, delta * 6)
    );
    const s = smoothScroll.current;

    const camZ = 5.6 - s * 18.6;
    const camX =
      Math.sin(s * Math.PI * 2.4) * 1.45 + cinemaSharedState.mouseX * 0.95;
    const camY =
      0.42 + Math.sin(s * Math.PI * 1.6) * 0.5 + cinemaSharedState.mouseY * 0.55;

    state.camera.position.set(camX, camY, camZ);
    targetLookAt.set(
      cinemaSharedState.mouseX * 0.5,
      cinemaSharedState.mouseY * 0.28,
      camZ - 5.5
    );
    state.camera.lookAt(targetLookAt);

    if (keyLightRef.current) {
      keyLightRef.current.color.lerp(PALETTE_COLORS[cinemaSharedState.palette], 0.08);
      keyLightRef.current.position.set(camX, camY + 1.2, camZ - 3.5);
    }
  });

  return (
    <>
      <pointLight ref={keyLightRef} intensity={2.8} distance={20} color="#F5C451" />

      <CurvedFilmstripHighway />
      <InstancedGoldenTickets />
      <TheatreAuditoriumSeats />

      {/* ACT 0: Prologue Projector + Clapperboard + Phoenix Mascot + Live Screen */}
      <TheatreProsceniumArch zPos={-2.2} />
      <HeroProjectorAssembly />
      <HeroClapperboard />
      <FloatingPhoenixEmblem position={[3.05, 1.4, 0.7]} scale={0.78} />

      {/* ACT 1: Legacy Giant Reels & Live Celluloid Cinema Screen */}
      <CinemaProjectionScreen zPos={-4.6} scale={0.9} />
      <Float speed={1.5} floatIntensity={0.6}>
        <group position={[-2.6, 0.9, -5.8]} rotation={[0.3, 0.6, 0]}>
          <SpinningFilmReel position={[0, 0, 0]} radius={1.15} speed={0.55} />
        </group>
      </Float>
      <Float speed={1.8} floatIntensity={0.55}>
        <group position={[2.7, -0.4, -6.9]} rotation={[-0.2, -0.5, 0.2]}>
          <SpinningFilmReel position={[0, 0, 0]} radius={0.95} speed={-0.7} />
        </group>
      </Float>

      {/* ACT 2: Sponsors Studio Boombox & Gramophone */}
      <TheatreProsceniumArch zPos={-9.2} />
      <RetroBoomboxAndGramophone position={[0.2, 0.0, -10.0]} />

      {/* ACT 3: Showtimes Double Feature + Sweeping Stage Spotlights */}
      <SweepingStageSpotlights zPos={-14.0} />
      <ShowtimeDoubleFeatureProps zPos={-14.4} />

      {/* ACT 4 & 5: Guest Legends & Grand Finale Arch + Mascot Seal */}
      <TheatreProsceniumArch zPos={-19.2} />
      <SweepingStageSpotlights zPos={-19.8} />
      <CinemaProjectionScreen zPos={-21.8} scale={1.08} />
      <FloatingPhoenixEmblem position={[-2.5, 1.0, -19.0]} scale={0.85} />

      <Sparkles
        count={140}
        scale={[13, 7, 28]}
        position={[0, 0, -9]}
        size={2.9}
        speed={0.42}
        color="#FFE18B"
        opacity={0.75}
      />
    </>
  );
}

export function CinemaWorldCanvas() {
  const scrollProgressRef = useRef(0);

  useEffect(() => {
    const updateScroll = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const val = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      scrollProgressRef.current = val;
      cinemaSharedState.scrollProgress = val;
    };
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <WebGLFallbackBoundary fallback={<div className="h-full w-full bg-cinema-dark" />}>
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0.4, 5.6], fov: 48, near: 0.1, far: 55 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
        >
          <fog attach="fog" args={["#160B09", 8, 28]} />
          <ambientLight intensity={0.75} color="#FFE7BA" />
          <directionalLight position={[4, 7, 6]} intensity={2.3} color="#FFF0C8" />
          <pointLight position={[-4, 2, 2]} intensity={2.0} color="#9E1B1E" />

          {/* Procedural Studio HDR Reflections (Zero Network Calls) */}
          <Environment resolution={128}>
            <Lightformer
              form="rect"
              intensity={2.8}
              color="#FFE18B"
              position={[0, 6, 3]}
              rotation={[Math.PI / 2, 0, 0]}
              scale={[12, 4, 1]}
            />
            <Lightformer
              form="rect"
              intensity={2.2}
              color="#9E1B1E"
              position={[-6, 1, -2]}
              rotation={[0, Math.PI / 2, 0]}
              scale={[8, 4, 1]}
            />
            <Lightformer
              form="ring"
              intensity={2.4}
              color="#F5C451"
              position={[5, 2, 4]}
              scale={4}
            />
          </Environment>

          <ScrollCameraAndCorridor scrollProgressRef={scrollProgressRef} />
        </Canvas>
      </WebGLFallbackBoundary>
    </div>
  );
}

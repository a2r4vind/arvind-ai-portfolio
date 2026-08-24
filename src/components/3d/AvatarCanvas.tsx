"use client";

import React, { useRef, Suspense, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  useGLTF,
  Float,
  Sparkles,
  Html
} from "@react-three/drei";
import * as THREE from "three";

/**
 * GLTF/GLB Avatar loader with head & torso pointer tracking
 */
function GLBAvatar({ url, onLoaded }: { url: string; onLoaded?: () => void }) {
  const gltf = useGLTF(url);
  const avatarRef = useRef<THREE.Group>(null);

  useEffect(() => {
    onLoaded?.();
  }, [onLoaded]);

  useFrame(({ pointer }) => {
    if (avatarRef.current) {
      // Smoothly interpolate rotation to track pointer
      avatarRef.current.rotation.y = THREE.MathUtils.lerp(
        avatarRef.current.rotation.y,
        pointer.x * 0.45,
        0.06
      );
      avatarRef.current.rotation.x = THREE.MathUtils.lerp(
        avatarRef.current.rotation.x,
        -pointer.y * 0.25,
        0.06
      );
    }
  });

  return (
    <group ref={avatarRef} position={[0, -1.2, 0]} scale={1.8}>
      <primitive object={gltf.scene} />
    </group>
  );
}

/**
 * Cybernetic AI Core & Holographic Avatar Entity
 * Highly optimized, responsive procedural model with pointer head-tracking matrix
 */
function CyberAvatarModel({ onLoaded }: { onLoaded?: () => void }) {
  const headGroup = useRef<THREE.Group>(null);
  const coreGroup = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);

  useEffect(() => {
    onLoaded?.();
  }, [onLoaded]);

  useFrame(({ pointer, clock }) => {
    const time = clock.getElapsedTime();

    // Head Matrix Pointer Tracking
    if (headGroup.current) {
      headGroup.current.rotation.y = THREE.MathUtils.lerp(
        headGroup.current.rotation.y,
        pointer.x * 0.6,
        0.07
      );
      headGroup.current.rotation.x = THREE.MathUtils.lerp(
        headGroup.current.rotation.x,
        -pointer.y * 0.35,
        0.07
      );
      headGroup.current.position.y = 0.5 + Math.sin(time * 1.5) * 0.04;
    }

    // Core pulsing & rotation
    if (coreGroup.current) {
      coreGroup.current.rotation.y = time * 0.2;
    }

    // Holographic Orbital Rings
    if (ring1Ref.current) ring1Ref.current.rotation.z = time * 0.4;
    if (ring2Ref.current) ring2Ref.current.rotation.x = time * 0.3;
    if (ring3Ref.current) ring3Ref.current.rotation.y = time * 0.5;
  });

  return (
    <group position={[0, -0.2, 0]}>
      {/* HEAD MATRIX (Tracks Cursor) */}
      <group ref={headGroup} position={[0, 0.5, 0]}>
        {/* Hologram Head Dome */}
        <mesh position={[0, 0, 0]}>
          <sphereGeometry args={[0.55, 32, 32]} />
          <meshStandardMaterial
            color="#080816"
            roughness={0.2}
            metalness={0.9}
            wireframe={false}
          />
        </mesh>

        {/* Outer Wireframe Hull */}
        <mesh position={[0, 0, 0]}>
          <sphereGeometry args={[0.58, 18, 18]} />
          <meshStandardMaterial
            color="#00f0ff"
            wireframe
            transparent
            opacity={0.35}
            emissive="#00f0ff"
            emissiveIntensity={0.6}
          />
        </mesh>

        {/* Cyber Visor / Optical HUD */}
        <mesh position={[0, 0.08, 0.46]} rotation={[0, 0, 0]}>
          <boxGeometry args={[0.62, 0.16, 0.2]} />
          <meshStandardMaterial
            color="#00f0ff"
            emissive="#00f0ff"
            emissiveIntensity={2.5}
            roughness={0.1}
            metalness={0.95}
          />
        </mesh>

        {/* Neural Audio/Comms Nodes */}
        <mesh position={[-0.58, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.12, 0.14, 0.12, 16]} />
          <meshStandardMaterial color="#7928ca" emissive="#7928ca" emissiveIntensity={1.2} />
        </mesh>
        <mesh position={[0.58, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.12, 0.14, 0.12, 16]} />
          <meshStandardMaterial color="#7928ca" emissive="#7928ca" emissiveIntensity={1.2} />
        </mesh>

        {/* Floating Halo Ring */}
        <mesh ref={ring1Ref} position={[0, 0.72, 0]} rotation={[Math.PI / 2.5, 0, 0]}>
          <torusGeometry args={[0.68, 0.015, 16, 64]} />
          <meshStandardMaterial
            color="#00f0ff"
            emissive="#00f0ff"
            emissiveIntensity={2.0}
          />
        </mesh>
      </group>

      {/* TORSO & NEURAL POWER CORE */}
      <group ref={coreGroup} position={[0, -0.65, 0]}>
        {/* Core Chest Armor Block */}
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[0.35, 0.2, 0.8, 6]} />
          <meshStandardMaterial
            color="#0a0a1a"
            roughness={0.3}
            metalness={0.85}
          />
        </mesh>

        {/* Glowing Quantum Power Core */}
        <mesh position={[0, 0.1, 0.25]}>
          <octahedronGeometry args={[0.14, 0]} />
          <meshStandardMaterial
            color="#7928ca"
            emissive="#a855f7"
            emissiveIntensity={3.0}
            roughness={0.1}
          />
        </mesh>

        {/* Orbital Gyro Rings around Core */}
        <mesh ref={ring2Ref} position={[0, 0, 0]}>
          <torusGeometry args={[0.55, 0.012, 16, 48]} />
          <meshStandardMaterial
            color="#00f0ff"
            emissive="#00f0ff"
            emissiveIntensity={1.5}
          />
        </mesh>
        <mesh ref={ring3Ref} position={[0, 0, 0]}>
          <torusGeometry args={[0.62, 0.01, 16, 48]} />
          <meshStandardMaterial
            color="#7928ca"
            emissive="#7928ca"
            emissiveIntensity={1.8}
          />
        </mesh>

        {/* Shoulder Armor Plating */}
        <mesh position={[-0.55, 0.25, 0]} rotation={[0, 0, -0.3]}>
          <boxGeometry args={[0.3, 0.12, 0.35]} />
          <meshStandardMaterial color="#0e0e22" roughness={0.4} metalness={0.8} />
        </mesh>
        <mesh position={[0.55, 0.25, 0]} rotation={[0, 0, 0.3]}>
          <boxGeometry args={[0.3, 0.12, 0.35]} />
          <meshStandardMaterial color="#0e0e22" roughness={0.4} metalness={0.8} />
        </mesh>
      </group>
    </group>
  );
}

function LoaderFallback() {
  return (
    <Html center>
      <div className="flex flex-col items-center justify-center pointer-events-none select-none">
        <div className="w-10 h-10 border-2 border-cyan-cyber border-t-transparent rounded-full animate-spin mb-3 shadow-[0_0_15px_rgba(0,240,255,0.4)]" />
        <span className="font-mono text-[10px] text-cyan-cyber tracking-widest uppercase animate-pulse">
          INITIALIZING 3D NEURAL CANVAS...
        </span>
      </div>
    </Html>
  );
}

interface AvatarCanvasProps {
  modelUrl?: string;
  onLoad?: () => void;
  className?: string;
}

export default function AvatarCanvas({ modelUrl, onLoad, className }: AvatarCanvasProps) {
  return (
    <div className={className || "w-full h-full relative"}>
      <Canvas
        camera={{ position: [0, 0.2, 3.8], fov: 42 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance"
        }}
        dpr={[1, 1.5]}
        className="w-full h-full"
      >
        {/* LIGHTING MATRIX */}
        <ambientLight intensity={0.4} color="#0a0a20" />
        <directionalLight position={[3, 4, 3]} intensity={1.5} color="#00f0ff" />
        <directionalLight position={[-3, -2, -2]} intensity={1.2} color="#7928ca" />
        <pointLight position={[0, 2, 2]} intensity={1.8} color="#00f0ff" distance={6} />
        <pointLight position={[0, -2, 1]} intensity={1.4} color="#a855f7" distance={5} />

        {/* AMBIENT QUANTUM PARTICLES */}
        <Sparkles count={45} scale={7} size={2.5} speed={0.4} color="#00f0ff" opacity={0.6} />
        <Sparkles count={35} scale={6} size={3} speed={0.3} color="#7928ca" opacity={0.5} />

        <Suspense fallback={<LoaderFallback />}>
          <Float
            speed={2.0}
            rotationIntensity={0.2}
            floatIntensity={0.5}
            floatingRange={[-0.08, 0.08]}
          >
            {modelUrl ? (
              <GLBAvatar url={modelUrl} onLoaded={onLoad} />
            ) : (
              <CyberAvatarModel onLoaded={onLoad} />
            )}
          </Float>
        </Suspense>
      </Canvas>
    </div>
  );
}

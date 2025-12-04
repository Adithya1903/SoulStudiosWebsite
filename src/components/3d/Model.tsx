"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";

const BASE_SCALE = 15;

// Global scroll progress (shared with parent)
let scrollProgress = 0;

export function setScrollProgress(progress: number) {
  scrollProgress = progress;
}

// Camera Model Component - Immediate load with idle + scroll animations
export default function Model() {
  const meshRef = useRef<THREE.Group>(null);
  const { scene } = useGLTF("/models/super_8_camera_canon_310xl.glb");

  // Clone the scene to avoid sharing materials
  const clonedScene = useMemo(() => scene.clone(), [scene]);

  useFrame((state) => {
    if (!meshRef.current) return;

    const time = state.clock.getElapsedTime();
    const offset = scrollProgress;

    // Idle rotation: slow, lazy spin
    const idleRotation = time * 0.15;
    
    // Scroll-driven rotation: spin 180 degrees as user scrolls
    const scrollRotation = Math.min(offset * 2, 1) * Math.PI;
    
    meshRef.current.rotation.y = idleRotation + scrollRotation;
    meshRef.current.rotation.x = Math.sin(time * 0.3) * 0.05 + Math.sin(scrollRotation) * 0.2;

    // Floating bob animation (sine wave)
    const floatY = Math.sin(time * 0.5) * 0.15;
    meshRef.current.position.set(0, floatY, -5 + offset * 2);

    // Scale: base scale + slight growth on scroll
    const currentScale = BASE_SCALE + offset * 8;
    meshRef.current.scale.set(currentScale, currentScale, currentScale);

    // Opacity fade out (30% to 80% scroll)
    const fadeStart = 0.3;
    const fadeEnd = 0.8;
    const fadeProgress = Math.max(0, Math.min(1, (offset - fadeStart) / (fadeEnd - fadeStart)));
    const opacity = 1 - fadeProgress;

    meshRef.current.traverse((child) => {
      if (child instanceof THREE.Mesh && child.material) {
        const material = child.material as THREE.MeshStandardMaterial;
        material.transparent = true;
        material.opacity = opacity;
      }
    });
  });

  return (
    <group ref={meshRef} position={[0, 0, -5]}>
      <primitive object={clonedScene} />
    </group>
  );
}

// Preload the camera model
useGLTF.preload("/models/super_8_camera_canon_310xl.glb");

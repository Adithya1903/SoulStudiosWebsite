"use client";

import { Suspense, useRef, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF, Environment } from "@react-three/drei";
import { motion } from "framer-motion";
import * as THREE from "three";

// Base scale
const BASE_SCALE = 15;

// Global scroll progress
let scrollProgress = 0;

function CameraModel() {
  const meshRef = useRef<THREE.Group>(null);
  const { scene } = useGLTF("/models/super_8_camera_canon_310xl.glb");

  useFrame((state) => {
    if (!meshRef.current) return;

    const offset = scrollProgress;
    const time = state.clock.getElapsedTime();

    // Rotation: spin the camera 180 degrees as user scrolls
    const rotationProgress = Math.min(offset * 2, 1);
    meshRef.current.rotation.y = rotationProgress * Math.PI;
    meshRef.current.rotation.x = Math.sin(rotationProgress * Math.PI) * 0.2;

    // Position: behind text, gentle float
    const floatY = Math.sin(time * 0.5) * 0.1;
    meshRef.current.position.set(0, floatY, -5 + offset * 2);

    // Scale: grow slightly as user scrolls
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
      <primitive object={scene} />
    </group>
  );
}

function Scene() {
  return (
    <>
      {/* Soft, even lighting for clean look */}
      <ambientLight intensity={1} />
      <directionalLight position={[5, 8, 5]} intensity={2} />
      <directionalLight position={[-5, 5, 5]} intensity={1} />
      <pointLight position={[-8, -5, -8]} intensity={0.5} color="#a855f7" />
      <pointLight position={[8, -5, 8]} intensity={0.4} color="#3b82f6" />
      <Environment preset="studio" environmentIntensity={1.2} />
      <CameraModel />
    </>
  );
}

function LoadingFallback() {
  return null; // Clean loading - no visual distraction
}

export default function Hero3D() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const scrollHeight = containerRef.current.offsetHeight - window.innerHeight;
      const progress = Math.max(0, Math.min(1, -rect.top / scrollHeight));
      scrollProgress = progress;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div ref={containerRef} className="relative h-[180vh]">
      {/* 3D Canvas - Fixed, behind everything */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <Canvas
          camera={{ position: [0, 0, 5], fov: 50 }}
          style={{ background: "transparent" }}
          gl={{ alpha: true, antialias: true }}
        >
          <Suspense fallback={<LoadingFallback />}>
            <Scene />
          </Suspense>
        </Canvas>
      </div>

      {/* Text overlay - Clean, editorial style */}
      <div className="relative z-10 flex h-screen flex-col items-center justify-center px-6">
        <motion.div
          className="text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.3 }}
        >
          <motion.span
            className="mb-6 block font-mono text-[10px] uppercase tracking-[0.4em] text-[#666666]"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Creative Studio
          </motion.span>

          <motion.h1
            className="font-aclonica text-7xl font-bold tracking-[-0.04em] text-[#F2F2F2]/90 mix-blend-difference md:text-9xl lg:text-[12rem]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            SOUL
          </motion.h1>

          <motion.h1
            className="font-aclonica text-7xl font-bold tracking-[-0.04em] text-[#F2F2F2]/90 mix-blend-difference md:text-9xl lg:text-[12rem]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.9 }}
          >
            STUDIOS
            <span className="text-purple-500">.</span>
          </motion.h1>

          <motion.p
            className="mx-auto mt-8 max-w-sm text-sm leading-relaxed text-[#888888]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.2 }}
          >
            High-impact content. Short-form mastery.
          </motion.p>
        </motion.div>

        {/* Scroll hint - minimal */}
        <motion.div
          className="absolute bottom-16 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ duration: 1, delay: 2 }}
        >
          <motion.div
            className="flex flex-col items-center gap-3"
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="h-8 w-[1px] bg-gradient-to-b from-[#666666] to-transparent" />
          </motion.div>
        </motion.div>
      </div>

      {/* Second section - Clean reveal */}
      <div className="relative z-10 flex h-[80vh] flex-col items-center justify-center bg-[#050505] px-6">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-30%" }}
          transition={{ duration: 0.8 }}
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-purple-500/80">
            What we do
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#F2F2F2] md:text-5xl">
            Vision meets motion.
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm text-[#666666]">
            Cinematic storytelling meets cutting-edge VFX.
          </p>
        </motion.div>
      </div>
    </div>
  );
}

useGLTF.preload("/models/super_8_camera_canon_310xl.glb");

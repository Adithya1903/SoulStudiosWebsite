"use client";

import { Suspense, useRef, useEffect, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useGLTF, Environment } from "@react-three/drei";
import { motion } from "framer-motion";
import * as THREE from "three";

// Base scale
const BASE_SCALE = 15;

// Global scroll progress (shared between React and Three.js)
let scrollProgress = 0;

function CameraModel() {
  const meshRef = useRef<THREE.Group>(null);
  const { scene } = useGLTF("/models/super_8_camera_canon_310xl.glb");

  useFrame((state) => {
    if (!meshRef.current) return;

    const offset = scrollProgress; // 0 to 1

    // Rotation: spin the camera 180 degrees
    meshRef.current.rotation.y = offset * Math.PI;
    meshRef.current.rotation.x = Math.sin(offset * Math.PI) * 0.15;

    // Position: behind text, gentle float
    const floatY = Math.sin(state.clock.elapsedTime * 0.5) * 0.08;
    meshRef.current.position.set(0, floatY, -5 + offset * 2);

    // Scale: grow slightly
    const currentScale = BASE_SCALE + offset * 10;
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
      <ambientLight intensity={1.2} />
      <directionalLight position={[10, 10, 5]} intensity={2.5} />
      <directionalLight position={[-5, 5, 5]} intensity={1.2} />
      <pointLight position={[-10, -5, -10]} intensity={0.8} color="#a855f7" />
      <pointLight position={[10, -5, 10]} intensity={0.6} color="#3b82f6" />
      <spotLight position={[0, 5, -10]} angle={0.3} penumbra={1} intensity={1.5} />
      <Environment preset="studio" environmentIntensity={1.5} />
      <CameraModel />
    </>
  );
}

function LoadingFallback() {
  return (
    <mesh position={[0, 0, -5]}>
      <boxGeometry args={[0.3, 0.3, 0.3]} />
      <meshStandardMaterial color="#a855f7" wireframe />
    </mesh>
  );
}

export default function Hero3D() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Track scroll progress
  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const scrollHeight = containerRef.current.offsetHeight - window.innerHeight;
      const progress = Math.max(0, Math.min(1, -rect.top / scrollHeight));
      scrollProgress = progress;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Initial call
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div ref={containerRef} className="relative h-[200vh]">
      {/* 3D Canvas - Fixed, behind content, NO pointer events */}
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

      {/* Text overlay - ABOVE the canvas */}
      <div className="relative z-10 flex h-screen flex-col items-center justify-center px-6">
        <motion.div
          className="text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <motion.span
            className="mb-4 block font-mono text-xs uppercase tracking-[0.3em] text-[#888888]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            Creative Marketing Agency
          </motion.span>

          <motion.h1
            className="text-6xl font-bold tracking-tighter text-[#F2F2F2] md:text-8xl lg:text-9xl"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 1 }}
          >
            SOUL
            <br />
            <span className="bg-gradient-to-r from-[#F2F2F2] to-[#666666] bg-clip-text text-transparent">
              STUDIOS
            </span>
            <span className="text-purple-500">.</span>
          </motion.h1>

          <motion.p
            className="mx-auto mt-6 max-w-md text-lg text-[#888888]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
          >
            Crafting high-impact content that moves audiences
          </motion.p>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          className="absolute bottom-12 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.5 }}
        >
          <motion.div
            className="flex flex-col items-center gap-2"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#888888]">
              Scroll
            </span>
            <div className="h-12 w-[1px] bg-gradient-to-b from-[#888888] to-transparent" />
          </motion.div>
        </motion.div>
      </div>

      {/* Second section */}
      <div className="relative z-10 flex h-screen flex-col items-center justify-center bg-gradient-to-b from-transparent via-[#050505] to-[#050505] px-6">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 0.8 }}
        >
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-purple-500">
            Our Craft
          </span>
          <h2 className="mt-4 text-4xl font-bold tracking-tight text-[#F2F2F2] md:text-6xl">
            Where vision
            <br />
            meets motion.
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-lg text-[#888888]">
            We blend cinematic storytelling with cutting-edge VFX to create
            content that doesn&apos;t just capture attention—it holds it.
          </p>
        </motion.div>
      </div>
    </div>
  );
}

useGLTF.preload("/models/super_8_camera_canon_310xl.glb");

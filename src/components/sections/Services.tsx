"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface Service {
  id: number;
  title: string;
  description: string;
  capabilities: string[];
  gradient: string;
  shape: "sphere" | "cube" | "torus";
}

const services: Service[] = [
  {
    id: 1,
    title: "Strategy",
    description:
      "We decode the algorithm and decode your audience. Data-driven content strategies that position your brand for viral success.",
    capabilities: ["Audience Analysis", "Content Calendar", "Platform Strategy", "Trend Forecasting"],
    gradient: "from-purple-500 via-violet-500 to-blue-500",
    shape: "sphere",
  },
  {
    id: 2,
    title: "Production",
    description:
      "From concept to cut. Premium short-form content crafted for TikTok, Reels, and Shorts with cinematic precision.",
    capabilities: ["Scripting", "Cinematography", "Editing", "Sound Design"],
    gradient: "from-orange-500 via-pink-500 to-purple-500",
    shape: "cube",
  },
  {
    id: 3,
    title: "VFX",
    description:
      "Motion graphics and visual effects that transcend reality. We make the impossible look effortless.",
    capabilities: ["3D Animation", "Compositing", "Motion Graphics", "AR Filters"],
    gradient: "from-cyan-500 via-blue-500 to-violet-500",
    shape: "torus",
  },
];

function AbstractShape({ shape, gradient, progress }: { shape: string; gradient: string; progress: number }) {
  const rotation = progress * 360;
  const scale = 0.8 + progress * 0.4;

  return (
    <div className="relative flex h-full w-full items-center justify-center">
      {/* Main shape */}
      <motion.div
        className="relative"
        style={{
          transform: `rotate(${rotation}deg) scale(${scale})`,
        }}
      >
        {shape === "sphere" && (
          <div className="relative h-64 w-64 md:h-80 md:w-80">
            <div
              className={`animate-morph absolute inset-0 bg-gradient-to-br ${gradient} opacity-40 blur-2xl`}
            />
            <div
              className={`animate-morph absolute inset-8 bg-gradient-to-br ${gradient} opacity-60 blur-xl`}
              style={{ animationDelay: "-2s" }}
            />
            <div
              className={`animate-morph absolute inset-16 bg-gradient-to-br ${gradient} opacity-80 blur-lg`}
              style={{ animationDelay: "-4s" }}
            />
          </div>
        )}

        {shape === "cube" && (
          <div className="relative h-64 w-64 md:h-80 md:w-80">
            <motion.div
              className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-30`}
              style={{
                clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
              }}
              animate={{
                rotate: [0, 360],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear",
              }}
            />
            <motion.div
              className={`absolute inset-8 bg-gradient-to-br ${gradient} opacity-50 blur-md`}
              style={{
                clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
              }}
              animate={{
                rotate: [360, 0],
              }}
              transition={{
                duration: 15,
                repeat: Infinity,
                ease: "linear",
              }}
            />
            <div
              className={`absolute inset-16 bg-gradient-to-br ${gradient} opacity-70 blur-sm`}
              style={{
                clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
              }}
            />
          </div>
        )}

        {shape === "torus" && (
          <div className="relative h-64 w-64 md:h-80 md:w-80">
            <motion.div
              className={`absolute inset-0 rounded-full border-[20px] border-transparent bg-gradient-to-br ${gradient} opacity-30`}
              style={{
                background: `conic-gradient(from 0deg, transparent, ${gradient.includes("cyan") ? "#06b6d4" : "#8b5cf6"}, transparent)`,
              }}
              animate={{
                rotate: [0, 360],
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                ease: "linear",
              }}
            />
            <div
              className={`absolute inset-8 rounded-full bg-gradient-to-br ${gradient} opacity-40 blur-xl`}
            />
            <div className="absolute inset-20 rounded-full bg-[#050505]" />
            <motion.div
              className={`absolute inset-16 rounded-full border-2 border-white/10`}
              animate={{
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </div>
        )}
      </motion.div>

      {/* Floating particles */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className={`absolute h-2 w-2 rounded-full bg-gradient-to-r ${gradient}`}
          style={{
            left: `${20 + i * 15}%`,
            top: `${30 + (i % 3) * 20}%`,
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.3, 0.7, 0.3],
          }}
          transition={{
            duration: 3 + i,
            repeat: Infinity,
            delay: i * 0.5,
          }}
        />
      ))}
    </div>
  );
}

export default function Services() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", `-${(services.length - 1) * 100}%`]);

  return (
    <section id="services" ref={containerRef} className="relative" style={{ height: `${services.length * 100}vh` }}>
      <div className="sticky top-0 flex h-screen overflow-hidden">
        {/* Section header - fixed on left */}
        <div className="absolute left-6 top-1/2 z-20 hidden -translate-y-1/2 lg:left-12 lg:block">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="font-mono-tech text-xs uppercase tracking-[0.3em] text-soul-muted">
              Services
            </span>
            <h2 className="mt-4 text-display-md font-bold tracking-tight text-soul-light">
              What we
              <br />
              <span className="text-gradient">create.</span>
            </h2>
          </motion.div>
        </div>

        {/* Horizontal scroll container */}
        <motion.div className="flex h-full" style={{ x }}>
          {services.map((service, index) => (
            <div
              key={service.id}
              className="relative flex h-full w-screen flex-shrink-0 items-center"
            >
              <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-12 px-6 md:px-12 lg:grid-cols-2 lg:gap-24 lg:px-24">
                {/* Abstract shape - left side on desktop */}
                <div className="order-2 flex items-center justify-center lg:order-1">
                  <AbstractShape
                    shape={service.shape}
                    gradient={service.gradient}
                    progress={index / (services.length - 1)}
                  />
                </div>

                {/* Content - right side on desktop */}
                <div className="order-1 flex flex-col justify-center lg:order-2">
                  {/* Mobile header */}
                  <div className="mb-8 lg:hidden">
                    <span className="font-mono-tech text-xs uppercase tracking-[0.3em] text-soul-muted">
                      Services
                    </span>
                  </div>

                  {/* Service number */}
                  <motion.span
                    className="font-mono-tech text-sm text-soul-muted"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    0{index + 1}
                  </motion.span>

                  {/* Title */}
                  <motion.h3
                    className="mt-4 text-display-lg font-bold tracking-tight text-soul-light"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                  >
                    {service.title}
                  </motion.h3>

                  {/* Description */}
                  <motion.p
                    className="mt-6 max-w-md text-lg leading-relaxed text-soul-muted"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                  >
                    {service.description}
                  </motion.p>

                  {/* Capabilities */}
                  <motion.div
                    className="mt-8 flex flex-wrap gap-3"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                  >
                    {service.capabilities.map((cap, i) => (
                      <span
                        key={i}
                        className="font-mono-tech rounded-full border border-white/10 px-4 py-2 text-xs uppercase tracking-wider text-soul-light/70"
                      >
                        {cap}
                      </span>
                    ))}
                  </motion.div>
                </div>
              </div>

              {/* Progress indicator */}
              <div className="absolute bottom-12 left-1/2 flex -translate-x-1/2 gap-2">
                {services.map((_, i) => (
                  <div
                    key={i}
                    className={`h-1 w-8 rounded-full transition-colors duration-300 ${
                      i === index ? "bg-soul-light" : "bg-soul-muted/30"
                    }`}
                  />
                ))}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}


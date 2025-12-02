"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import MagneticButton from "@/components/ui/MagneticButton";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const scrollToWork = () => {
    document.getElementById("portfolio")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.section
      ref={containerRef}
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6"
      style={{ opacity }}
    >

      <motion.div className="relative z-10" style={{ y }}>
        {/* Meta label */}
        <motion.div
          className="mb-8 flex justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="font-mono-tech text-xs uppercase tracking-[0.3em] text-soul-muted">
            Creative Marketing Agency
          </span>
        </motion.div>

        {/* Main title with liquid effect */}
        <motion.div
          className="relative"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          <h1 className="liquid-text text-center text-display-xl font-bold tracking-tighter text-soul-light">
            SOUL
            <br />
            <span className="text-gradient">STUDIOS</span>
            <span className="text-purple-500">.</span>
          </h1>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          className="mx-auto mt-8 max-w-xl text-center text-lg text-soul-muted md:text-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          We craft <span className="text-soul-light">high-impact content</span>{" "}
          that moves audiences. Short-form mastery. VFX brilliance.
        </motion.p>

        {/* CTA Button */}
        <motion.div
          className="mt-12 flex justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <MagneticButton onClick={scrollToWork}>View The Work</MagneticButton>
        </motion.div>

        {/* Stats row */}
        <motion.div
          className="mt-20 flex flex-wrap justify-center gap-12 md:gap-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          {[
            { value: "200M+", label: "Views Generated" },
            { value: "50+", label: "Brand Partners" },
            { value: "3x", label: "Avg. Engagement" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.4 + i * 0.1 }}
            >
              <div className="text-3xl font-bold text-soul-light md:text-4xl">
                {stat.value}
              </div>
              <div className="font-mono-tech mt-1 text-xs uppercase tracking-wider text-soul-muted">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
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
          <span className="font-mono-tech text-[10px] uppercase tracking-widest text-soul-muted">
            Scroll
          </span>
          <div className="h-12 w-[1px] bg-gradient-to-b from-soul-muted to-transparent" />
        </motion.div>
      </motion.div>
    </motion.section>
  );
}


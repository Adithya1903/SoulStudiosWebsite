"use client";

import { motion } from "framer-motion";
import Section from "@/components/ui/Section";

const clients = [
  "TECHFLOW",
  "NEXUS",
  "LUMINA",
  "ORBIT",
  "STELLAR",
  "FUSION",
  "VERTEX",
  "PRISM",
];

export default function Clients() {
  return (
    <Section className="py-24 md:py-32">
      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <span className="font-mono-tech text-xs uppercase tracking-[0.3em] text-soul-muted">
          Trusted By
        </span>
      </motion.div>

      {/* Marquee container */}
      <div className="relative mt-12 overflow-hidden">
        {/* Fade edges */}
        <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-32 bg-gradient-to-r from-[#050505] to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-32 bg-gradient-to-l from-[#050505] to-transparent" />

        {/* Marquee track */}
        <motion.div
          className="flex gap-16"
          animate={{ x: [0, -1920] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 30,
              ease: "linear",
            },
          }}
        >
          {/* Duplicate for seamless loop */}
          {[...clients, ...clients, ...clients, ...clients].map((client, i) => (
            <div
              key={i}
              className="flex-shrink-0 text-3xl font-bold tracking-tight text-white/10 transition-colors duration-300 hover:text-white/30 md:text-5xl"
            >
              {client}
            </div>
          ))}
        </motion.div>
      </div>

      {/* Stats */}
      <motion.div
        className="mt-20 grid grid-cols-2 gap-8 border-t border-white/5 pt-12 md:grid-cols-4"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        {[
          { value: "50+", label: "Clients" },
          { value: "200+", label: "Projects" },
          { value: "15", label: "Team Members" },
          { value: "4", label: "Years" },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
          >
            <div className="text-3xl font-bold text-soul-light md:text-4xl lg:text-5xl">
              {stat.value}
            </div>
            <div className="font-mono-tech mt-2 text-xs uppercase tracking-wider text-soul-muted">
              {stat.label}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}




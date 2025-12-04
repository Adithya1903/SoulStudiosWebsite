"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Section from "@/components/ui/Section";

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <Section id="about" className="py-32 md:py-48">
      <div ref={containerRef} className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-24">
        {/* Left - Text content */}
        <motion.div
          className="flex flex-col justify-center"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="font-mono-tech text-xs uppercase tracking-[0.3em] text-soul-muted">
            About Us
          </span>

          <h2 className="mt-6 text-display-md font-bold tracking-tight text-soul-light">
            We don&apos;t just make
            <br />
            <span className="text-gradient">content.</span>
          </h2>

          <p className="mt-8 text-lg leading-relaxed text-soul-muted">
            Soul Studios is a collective of creatives, strategists, and
            technologists obsessed with the intersection of culture and
            commerce. We understand that in the attention economy, you have
            three seconds to make an impression.
          </p>

          <p className="mt-4 text-lg leading-relaxed text-soul-muted">
            We make those three seconds{" "}
            <span className="text-soul-light">unforgettable</span>.
          </p>

          <motion.div
            className="mt-12 flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {["Algorithm-Native", "Culture-First", "Data-Driven"].map(
              (tag, i) => (
                <span
                  key={tag}
                  className="font-mono-tech rounded-full border border-purple-500/30 bg-purple-500/5 px-4 py-2 text-xs uppercase tracking-wider text-purple-400"
                >
                  {tag}
                </span>
              )
            )}
          </motion.div>
        </motion.div>

        {/* Right - Visual element */}
        <motion.div
          className="relative flex items-center justify-center"
          style={{ y }}
        >
          {/* Abstract composition */}
          <div className="relative h-[400px] w-full md:h-[500px]">
            {/* Main shape */}
            <motion.div
              className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 md:h-80 md:w-80"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
            >
              {/* Outer ring */}
              <motion.div
                className="absolute inset-0 rounded-full border border-white/10"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              />

              {/* Inner gradient */}
              <div className="absolute inset-8 rounded-full bg-gradient-to-br from-purple-500/20 via-blue-500/10 to-transparent blur-xl" />

              {/* Center glow */}
              <motion.div
                className="absolute inset-16 rounded-full bg-gradient-to-br from-purple-500/40 to-blue-500/20"
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.4, 0.6, 0.4],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              {/* Orbiting dots */}
              {[0, 1, 2, 3].map((i) => (
                <motion.div
                  key={i}
                  className="absolute h-2 w-2 rounded-full bg-purple-500"
                  style={{
                    left: "50%",
                    top: "50%",
                  }}
                  animate={{
                    x: [
                      Math.cos((i * Math.PI) / 2) * 100,
                      Math.cos((i * Math.PI) / 2 + Math.PI) * 100,
                      Math.cos((i * Math.PI) / 2) * 100,
                    ],
                    y: [
                      Math.sin((i * Math.PI) / 2) * 100,
                      Math.sin((i * Math.PI) / 2 + Math.PI) * 100,
                      Math.sin((i * Math.PI) / 2) * 100,
                    ],
                    opacity: [0.3, 0.8, 0.3],
                  }}
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                    delay: i * 0.5,
                    ease: "easeInOut",
                  }}
                />
              ))}
            </motion.div>

            {/* Floating text elements */}
            <motion.div
              className="font-mono-tech absolute left-4 top-12 text-xs uppercase tracking-widest text-soul-muted md:left-8"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 0.5 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              &lt;creative/&gt;
            </motion.div>

            <motion.div
              className="font-mono-tech absolute bottom-12 right-4 text-xs uppercase tracking-widest text-soul-muted md:right-8"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 0.5 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7 }}
            >
              &lt;impact/&gt;
            </motion.div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}




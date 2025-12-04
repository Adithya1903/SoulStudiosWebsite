"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import MagneticButton from "@/components/ui/MagneticButton";

const socialLinks = [
  { name: "TikTok", href: "#" },
  { name: "Instagram", href: "#" },
  { name: "Twitter", href: "#" },
  { name: "LinkedIn", href: "#" },
];

const footerLinks = [
  { name: "Work", href: "#portfolio" },
  { name: "Services", href: "#services" },
  { name: "About", href: "#" },
  { name: "Contact", href: "#" },
];

export default function Footer() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);

  return (
    <footer
      ref={containerRef}
      className="relative overflow-hidden bg-[#030303] px-6 py-24 md:px-12 md:py-32 lg:px-24"
    >
      {/* Background gradient */}
      <div className="absolute inset-0">
        <div className="absolute bottom-0 left-1/2 h-[600px] w-[800px] -translate-x-1/2 translate-y-1/2 rounded-full bg-purple-500/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-[1800px]">
        {/* Main CTA */}
        <motion.div
          className="mb-24 text-center md:mb-32"
          style={{ y, opacity }}
        >
          <motion.h2
            className="text-display-xl font-bold tracking-tighter text-soul-light"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            LET&apos;S CREATE
            <br />
            <span className="text-gradient">SOUL</span>
            <span className="text-purple-500">.</span>
          </motion.h2>

          <motion.div
            className="mt-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <MagneticButton>Start a Project</MagneticButton>
          </motion.div>
        </motion.div>

        {/* Footer content */}
        <motion.div
          className="grid grid-cols-1 gap-12 border-t border-white/5 pt-12 md:grid-cols-2 lg:grid-cols-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="text-2xl font-bold tracking-tight text-soul-light">
              SOUL STUDIOS<span className="text-purple-500">.</span>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-soul-muted">
              A creative marketing agency crafting high-impact short-form content
              and visual experiences that move audiences.
            </p>
            <div className="font-mono-tech mt-6 text-xs text-soul-muted">
              hello@soulstudios.co
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-mono-tech text-xs uppercase tracking-widest text-soul-muted">
              Navigation
            </h4>
            <ul className="mt-6 space-y-3">
              {footerLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-soul-light/70 transition-colors hover:text-soul-light"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-mono-tech text-xs uppercase tracking-widest text-soul-muted">
              Connect
            </h4>
            <ul className="mt-6 space-y-3">
              {socialLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="group flex items-center gap-2 text-sm text-soul-light/70 transition-colors hover:text-soul-light"
                  >
                    {link.name}
                    <svg
                      className="h-3 w-3 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                      />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* Bottom bar */}
        <motion.div
          className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 md:flex-row"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="font-mono-tech text-xs text-soul-muted">
            © {new Date().getFullYear()} Soul Studios. All rights reserved.
          </div>
          <div className="flex gap-6">
            <a
              href="#"
              className="font-mono-tech text-xs text-soul-muted transition-colors hover:text-soul-light"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="font-mono-tech text-xs text-soul-muted transition-colors hover:text-soul-light"
            >
              Terms of Service
            </a>
          </div>
        </motion.div>

        {/* Decorative bottom text */}
        <motion.div
          className="mt-24 overflow-hidden"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.02 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <div className="whitespace-nowrap text-[20vw] font-bold leading-none tracking-tighter text-white">
            SOUL STUDIOS
          </div>
        </motion.div>
      </div>
    </footer>
  );
}




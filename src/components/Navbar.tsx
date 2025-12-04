"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const navLinks = [
  { name: "Work", href: "#portfolio" },
  { name: "Services", href: "#services" },
  { name: "Agency", href: "#about" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isVisible, setIsVisible] = useState(false);

  // Delay navbar appearance until after hero animation
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 2500); // Wait for logo-to-camera morph to complete

    return () => clearTimeout(timer);
  }, []);

  return (
    <motion.nav
      className="fixed top-0 z-50 w-full pt-8"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : -20 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      {/* Glassmorphism container */}
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="flex items-center justify-between rounded-full border border-white/10 bg-black/20 px-6 py-4 backdrop-blur-sm">
          
          {/* Left: Brand Name - Raleway Bold */}
          <a href="/" className="group">
            <span className="font-brand text-lg font-bold tracking-tight text-white mix-blend-difference transition-opacity hover:opacity-80">
              SOUL STUDIOS<span className="text-purple-500">.</span>
            </span>
          </a>

          {/* Center: Navigation Links - Inter (Hidden on mobile) */}
          <ul className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="font-body group relative text-sm uppercase tracking-widest text-white mix-blend-difference transition-opacity hover:opacity-70"
                >
                  {link.name}
                  {/* Underline on hover */}
                  <span className="absolute -bottom-1 left-0 h-[1px] w-0 bg-white transition-all duration-300 group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>

          {/* Right: CTA Button - Inter Bold */}
          <a
            href="#contact"
            className="font-body rounded-full bg-white px-6 py-2 text-sm font-bold uppercase tracking-wide text-black transition-all hover:bg-gray-100 hover:scale-105"
          >
            Let&apos;s Talk
          </a>

          {/* Mobile Menu Button (visible on small screens) */}
          <button
            className="flex h-8 w-8 flex-col items-center justify-center gap-1 md:hidden"
            aria-label="Menu"
          >
            <span className="h-[2px] w-5 bg-white mix-blend-difference" />
            <span className="h-[2px] w-5 bg-white mix-blend-difference" />
          </button>
        </div>
      </div>
    </motion.nav>
  );
}


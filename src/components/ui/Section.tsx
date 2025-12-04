"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  fullHeight?: boolean;
  noPadding?: boolean;
}

export default function Section({
  children,
  className,
  id,
  fullHeight = false,
  noPadding = false,
}: SectionProps) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={cn(
        "relative w-full",
        fullHeight && "min-h-screen",
        !noPadding && "px-6 md:px-12 lg:px-24",
        className
      )}
    >
      <div className={cn("mx-auto w-full", !noPadding && "max-w-[1800px]")}>
        {children}
      </div>
    </motion.section>
  );
}




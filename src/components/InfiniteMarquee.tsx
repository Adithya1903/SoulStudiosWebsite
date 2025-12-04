"use client";

import { motion } from "framer-motion";

interface InfiniteMarqueeProps {
  text?: string;
  speed?: number;
  className?: string;
}

export default function InfiniteMarquee({
  text = "TRUSTED BY VISIONARIES",
  speed = 20,
  className = "",
}: InfiniteMarqueeProps) {
  // Create the repeated text with bullet separators
  const repeatedText = `${text} • ${text} • ${text} • ${text} • `;

  return (
    <div className={`w-full overflow-hidden ${className}`}>
      <div className="relative flex">
        {/* First copy of text */}
        <motion.div
          className="flex shrink-0 items-center whitespace-nowrap"
          animate={{ x: "-50%" }}
          transition={{
            duration: speed,
            ease: "linear",
            repeat: Infinity,
          }}
        >
          <span
            className="font-brand text-[8rem] font-bold uppercase leading-none tracking-tight text-transparent opacity-20 md:text-[12rem] lg:text-[16rem]"
            style={{
              WebkitTextStroke: "1px rgba(255, 255, 255, 0.5)",
            }}
          >
            {repeatedText}
          </span>
          <span
            className="font-brand text-[8rem] font-bold uppercase leading-none tracking-tight text-transparent opacity-20 md:text-[12rem] lg:text-[16rem]"
            style={{
              WebkitTextStroke: "1px rgba(255, 255, 255, 0.5)",
            }}
          >
            {repeatedText}
          </span>
        </motion.div>
      </div>
    </div>
  );
}


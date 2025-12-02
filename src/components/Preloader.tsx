"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Preloader() {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += Math.random() * 20 + 5;
      if (currentProgress >= 100) {
        currentProgress = 100;
        setProgress(100);
        clearInterval(interval);
        setTimeout(() => setIsLoading(false), 500);
      } else {
        setProgress(Math.floor(currentProgress));
      }
    }, 150);

    return () => clearInterval(interval);
  }, []);

  // Don't render anything on the server
  if (!isMounted) {
    return (
      <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#050505]">
        <span className="text-4xl font-bold tracking-tighter text-[#F2F2F2] md:text-6xl">
          SOUL<span className="text-purple-500">.</span>
        </span>
      </div>
    );
  }

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#050505]"
          exit={{
            y: "-100%",
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
          }}
        >
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-4xl font-bold tracking-tighter text-[#F2F2F2] md:text-6xl">
              SOUL<span className="text-purple-500">.</span>
            </span>
          </motion.div>

          {/* Progress bar */}
          <div className="mt-12 w-48">
            <div className="h-[1px] w-full bg-white/10">
              <motion.div
                className="h-full bg-gradient-to-r from-purple-500 to-blue-500"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.2, ease: "easeOut" }}
              />
            </div>
            <div className="mt-4 text-center font-mono text-xs text-[#888888]">
              {progress}%
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

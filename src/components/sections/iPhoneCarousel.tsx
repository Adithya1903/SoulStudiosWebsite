"use client";

import { useState, useRef, useEffect } from "react";
import { motion, PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight, Volume2, VolumeX } from "lucide-react";

interface Reel {
  id: number;
  title: string;
  client: string;
  videoUrl: string;
  views: string;
}

const reels: Reel[] = [
  {
    id: 1,
    title: "Campaign Reel",
    client: "Soul Studios",
    videoUrl: "/videos/Video-204.mp4",
    views: "2.4M",
  },
  {
    id: 2,
    title: "Brand Story",
    client: "Soul Studios",
    videoUrl: "/videos/Video-204.mp4", // Add more videos here when available
    views: "5.1M",
  },
  {
    id: 3,
    title: "Motion Piece",
    client: "Soul Studios",
    videoUrl: "/videos/Video-204.mp4", // Add more videos here when available
    views: "3.8M",
  },
];

function IPhoneMockup({
  reel,
  isActive,
  position,
  isMuted,
  onToggleMute,
}: {
  reel: Reel;
  isActive: boolean;
  position: number;
  isMuted: boolean;
  onToggleMute: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (videoRef.current) {
      if (isActive) {
        videoRef.current.play().catch(() => {});
      } else {
        videoRef.current.pause();
        videoRef.current.currentTime = 0;
      }
    }
  }, [isActive]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const getTransform = () => {
    const baseRotateY = position * 35;
    const baseTranslateX = position * 120;
    const baseTranslateZ = isActive ? 100 : -50 * Math.abs(position);
    const scale = isActive ? 1 : 0.85 - Math.abs(position) * 0.05;
    const opacity = isActive ? 1 : 0.5 - Math.abs(position) * 0.1;

    return {
      rotateY: baseRotateY,
      x: baseTranslateX,
      z: baseTranslateZ,
      scale,
      opacity: Math.max(0.2, opacity),
    };
  };

  const transform = getTransform();

  return (
    <motion.div
      className="absolute left-1/2 top-1/2"
      style={{
        transformStyle: "preserve-3d",
        perspective: 1000,
      }}
      initial={false}
      animate={{
        x: transform.x,
        rotateY: transform.rotateY,
        scale: transform.scale,
        opacity: transform.opacity,
        translateX: "-50%",
        translateY: "-50%",
        z: transform.z,
      }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 30,
        mass: 1,
      }}
    >
      {/* iPhone Frame */}
      <div
        className="relative"
        style={{
          width: 280,
          height: 580,
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* iPhone outer shell */}
        <div
          className="absolute inset-0 rounded-[50px] bg-gradient-to-b from-[#1a1a1a] to-[#0a0a0a] p-[3px] transition-shadow duration-300"
          style={{
            boxShadow: isActive
              ? isHovered
                ? "0 0 80px rgba(168, 85, 247, 0.5), 0 25px 50px rgba(0,0,0,0.5)"
                : "0 0 60px rgba(168, 85, 247, 0.3), 0 25px 50px rgba(0,0,0,0.5)"
              : "0 15px 35px rgba(0,0,0,0.4)",
          }}
        >
          {/* iPhone inner bezel */}
          <div className="relative h-full w-full overflow-hidden rounded-[47px] bg-black">
            {/* Dynamic Island */}
            <div className="absolute left-1/2 top-3 z-20 h-8 w-28 -translate-x-1/2 rounded-full bg-black" />

            {/* Video container */}
            <div className="absolute inset-0 overflow-hidden rounded-[47px]">
              <video
                ref={videoRef}
                src={reel.videoUrl}
                className="h-full w-full object-cover"
                loop
                muted={isMuted}
                playsInline
                preload="metadata"
              />

              {/* Video overlay gradient */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

              {/* Mute button - only on active */}
              {isActive && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleMute();
                  }}
                  className="absolute right-4 top-14 z-30 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 backdrop-blur-sm transition-all hover:bg-black/70 hover:scale-110"
                >
                  {isMuted ? (
                    <VolumeX className="h-5 w-5 text-white" />
                  ) : (
                    <Volume2 className="h-5 w-5 text-white" />
                  )}
                </button>
              )}

              {/* Video info overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 pt-20">
                <p className="font-mono text-xs uppercase tracking-wider text-white/60">
                  {reel.client}
                </p>
                <h3 className="mt-1 text-lg font-semibold text-white">
                  {reel.title}
                </h3>
                <div className="mt-2 flex items-center gap-3">
                  <span className="rounded-full bg-white/20 px-2 py-0.5 text-xs text-white backdrop-blur-sm">
                    {reel.views} views
                  </span>
                  {isActive && isMuted && (
                    <span className="text-xs text-white/50">
                      Tap 🔊 for sound
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Home indicator */}
            <div className="absolute bottom-2 left-1/2 z-20 h-1 w-32 -translate-x-1/2 rounded-full bg-white/30" />
          </div>
        </div>

        {/* Reflection */}
        {isActive && (
          <div
            className="absolute -bottom-40 left-0 right-0 h-40 opacity-30"
            style={{
              background: "linear-gradient(to bottom, rgba(168, 85, 247, 0.2), transparent)",
              transform: "scaleY(-1) translateY(-100%)",
              filter: "blur(20px)",
              maskImage: "linear-gradient(to bottom, black, transparent)",
              WebkitMaskImage: "linear-gradient(to bottom, black, transparent)",
            }}
          />
        )}
      </div>
    </motion.div>
  );
}

export default function IPhoneCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const threshold = 50;
    if (info.offset.x > threshold && activeIndex > 0) {
      setActiveIndex(activeIndex - 1);
    } else if (info.offset.x < -threshold && activeIndex < reels.length - 1) {
      setActiveIndex(activeIndex + 1);
    }
  };

  const goToPrevious = () => {
    if (activeIndex > 0) {
      setActiveIndex(activeIndex - 1);
    }
  };

  const goToNext = () => {
    if (activeIndex < reels.length - 1) {
      setActiveIndex(activeIndex + 1);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft" && activeIndex > 0) {
        setActiveIndex(prev => prev - 1);
      }
      if (e.key === "ArrowRight" && activeIndex < reels.length - 1) {
        setActiveIndex(prev => prev + 1);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex]);

  const getVisibleReels = () => {
    const visible: { reel: Reel; position: number }[] = [];
    for (let i = -2; i <= 2; i++) {
      const index = activeIndex + i;
      if (index >= 0 && index < reels.length) {
        visible.push({ reel: reels[index], position: i });
      }
    }
    return visible;
  };

  return (
    <section className="relative py-24 md:py-32">
      {/* Section header */}
      <div className="mb-16 px-6 text-center md:px-12">
        <motion.span
          className="font-mono text-xs uppercase tracking-[0.3em] text-[#888888]"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Featured Reels
        </motion.span>
        <motion.h2
          className="mt-4 text-4xl font-bold tracking-tight text-[#F2F2F2] md:text-6xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          Viral moments,
          <br />
          <span className="bg-gradient-to-r from-[#F2F2F2] to-[#888888] bg-clip-text text-transparent">
            crafted by us.
          </span>
        </motion.h2>
      </div>

      {/* Carousel container */}
      <div
        ref={containerRef}
        className="relative mx-auto h-[700px] max-w-7xl overflow-hidden"
        style={{ perspective: 1200 }}
      >
        {/* Gradient fades on sides */}
        <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-32 bg-gradient-to-r from-[#050505] to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-32 bg-gradient-to-l from-[#050505] to-transparent" />

        {/* Draggable area */}
        <motion.div
          className="relative h-full w-full cursor-grab active:cursor-grabbing"
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.1}
          onDragEnd={handleDragEnd}
          style={{ transformStyle: "preserve-3d" }}
        >
          {getVisibleReels().map(({ reel, position }) => (
            <IPhoneMockup
              key={reel.id}
              reel={reel}
              isActive={position === 0}
              position={position}
              isMuted={isMuted}
              onToggleMute={() => setIsMuted(!isMuted)}
            />
          ))}
        </motion.div>

        {/* Floor reflection gradient */}
        <div
          className="pointer-events-none absolute bottom-0 left-0 right-0 h-40"
          style={{
            background: "radial-gradient(ellipse 50% 100% at 50% 100%, rgba(168, 85, 247, 0.1) 0%, transparent 70%)",
          }}
        />

        {/* Navigation arrows */}
        <button
          onClick={goToPrevious}
          disabled={activeIndex === 0}
          className="absolute left-6 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-black/50 backdrop-blur-sm transition-all hover:border-white/30 hover:bg-black/70 disabled:opacity-30 md:left-12"
        >
          <ChevronLeft className="h-6 w-6 text-white" />
        </button>
        <button
          onClick={goToNext}
          disabled={activeIndex === reels.length - 1}
          className="absolute right-6 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-black/50 backdrop-blur-sm transition-all hover:border-white/30 hover:bg-black/70 disabled:opacity-30 md:right-12"
        >
          <ChevronRight className="h-6 w-6 text-white" />
        </button>
      </div>

      {/* Pagination dots */}
      <div className="mt-8 flex justify-center gap-2">
        {reels.map((_, index) => (
          <button
            key={index}
            onClick={() => setActiveIndex(index)}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === activeIndex
                ? "w-8 bg-purple-500"
                : "w-2 bg-white/20 hover:bg-white/40"
            }`}
          />
        ))}
      </div>

      {/* Instructions */}
      <motion.p
        className="mt-6 text-center font-mono text-xs uppercase tracking-wider text-[#888888]"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 }}
      >
        Swipe or use arrows to navigate
      </motion.p>
    </section>
  );
}

"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Section from "@/components/ui/Section";

interface VideoCard {
  id: number;
  title: string;
  client: string;
  views: string;
  gradient: string;
}

const portfolioItems: VideoCard[] = [
  {
    id: 1,
    title: "Viral Launch",
    client: "TechFlow",
    views: "12.4M",
    gradient: "from-purple-600/20 to-pink-600/20",
  },
  {
    id: 2,
    title: "Brand Story",
    client: "Nexus",
    views: "8.2M",
    gradient: "from-blue-600/20 to-cyan-600/20",
  },
  {
    id: 3,
    title: "Product Drop",
    client: "Lumina",
    views: "15.7M",
    gradient: "from-orange-600/20 to-red-600/20",
  },
  {
    id: 4,
    title: "Campaign",
    client: "Orbit",
    views: "6.3M",
    gradient: "from-green-600/20 to-teal-600/20",
  },
  {
    id: 5,
    title: "Motion Piece",
    client: "Stellar",
    views: "9.8M",
    gradient: "from-violet-600/20 to-purple-600/20",
  },
  {
    id: 6,
    title: "VFX Reel",
    client: "Fusion",
    views: "11.1M",
    gradient: "from-pink-600/20 to-rose-600/20",
  },
];

function VideoCardComponent({
  item,
  index,
  hoveredId,
  setHoveredId,
}: {
  item: VideoCard;
  index: number;
  hoveredId: number | null;
  setHoveredId: (id: number | null) => void;
}) {
  const isHovered = hoveredId === item.id;
  const isDimmed = hoveredId !== null && hoveredId !== item.id;

  return (
    <motion.div
      className="group relative cursor-pointer"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onMouseEnter={() => setHoveredId(item.id)}
      onMouseLeave={() => setHoveredId(null)}
    >
      <motion.div
        className="relative overflow-hidden rounded-2xl"
        animate={{
          scale: isHovered ? 1.02 : 1,
          opacity: isDimmed ? 0.4 : 1,
        }}
        transition={{ duration: 0.4 }}
      >
        {/* Video placeholder - aspect ratio for vertical video */}
        <div className="relative aspect-[9/16] w-full">
          {/* Gradient background */}
          <div
            className={`absolute inset-0 bg-gradient-to-br ${item.gradient} bg-[#0a0a0a]`}
          />

          {/* Animated pattern */}
          <div className="absolute inset-0 opacity-30">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `radial-gradient(circle at 50% 50%, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                backgroundSize: "20px 20px",
              }}
            />
          </div>

          {/* Glow border on hover */}
          <motion.div
            className="absolute inset-0 rounded-2xl"
            animate={{
              boxShadow: isHovered
                ? "inset 0 0 0 1px rgba(168, 85, 247, 0.5), 0 0 40px rgba(168, 85, 247, 0.2)"
                : "inset 0 0 0 1px rgba(255, 255, 255, 0.05), 0 0 0 rgba(168, 85, 247, 0)",
            }}
            transition={{ duration: 0.3 }}
          />

          {/* Play icon */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            initial={{ opacity: 0.5 }}
            animate={{ opacity: isHovered ? 1 : 0.5 }}
          >
            <motion.div
              className="flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur-sm"
              animate={{ scale: isHovered ? 1.1 : 1 }}
            >
              <svg
                className="ml-1 h-6 w-6 text-white"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </motion.div>
          </motion.div>

          {/* Views badge */}
          <div className="absolute right-3 top-3">
            <div className="font-mono-tech rounded-full bg-black/50 px-3 py-1 text-xs text-white/80 backdrop-blur-sm">
              {item.views} views
            </div>
          </div>
        </div>

        {/* Card info */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 pt-16"
          animate={{ opacity: isHovered ? 1 : 0.8 }}
        >
          <h3 className="text-lg font-semibold text-white">{item.title}</h3>
          <p className="font-mono-tech mt-1 text-xs uppercase tracking-wider text-white/60">
            {item.client}
          </p>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export default function Portfolio() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Different scroll speeds for each column
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -50]);

  // Split items into columns
  const col1 = [portfolioItems[0], portfolioItems[3]];
  const col2 = [portfolioItems[1], portfolioItems[4]];
  const col3 = [portfolioItems[2], portfolioItems[5]];

  return (
    <Section id="portfolio" className="py-32">
      <div ref={containerRef}>
        {/* Section header */}
        <motion.div
          className="mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="font-mono-tech text-xs uppercase tracking-[0.3em] text-soul-muted">
            Selected Work
          </span>
          <h2 className="mt-4 text-display-md font-bold tracking-tight text-soul-light">
            Content that
            <br />
            <span className="text-gradient">breaks through.</span>
          </h2>
        </motion.div>

        {/* Parallax masonry grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Column 1 */}
          <motion.div className="flex flex-col gap-6" style={{ y: y1 }}>
            {col1.map((item, i) => (
              <VideoCardComponent
                key={item.id}
                item={item}
                index={i}
                hoveredId={hoveredId}
                setHoveredId={setHoveredId}
              />
            ))}
          </motion.div>

          {/* Column 2 - offset for masonry effect */}
          <motion.div className="mt-12 flex flex-col gap-6 md:mt-24" style={{ y: y2 }}>
            {col2.map((item, i) => (
              <VideoCardComponent
                key={item.id}
                item={item}
                index={i + 2}
                hoveredId={hoveredId}
                setHoveredId={setHoveredId}
              />
            ))}
          </motion.div>

          {/* Column 3 */}
          <motion.div className="mt-6 flex flex-col gap-6 md:mt-12" style={{ y: y3 }}>
            {col3.map((item, i) => (
              <VideoCardComponent
                key={item.id}
                item={item}
                index={i + 4}
                hoveredId={hoveredId}
                setHoveredId={setHoveredId}
              />
            ))}
          </motion.div>
        </div>

        {/* View all button */}
        <motion.div
          className="mt-20 flex justify-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <button className="group relative font-mono-tech text-sm uppercase tracking-widest text-soul-muted transition-colors hover:text-soul-light">
            <span>View All Projects</span>
            <span className="absolute -bottom-1 left-0 h-[1px] w-0 bg-soul-light transition-all duration-300 group-hover:w-full" />
          </button>
        </motion.div>
      </div>
    </Section>
  );
}




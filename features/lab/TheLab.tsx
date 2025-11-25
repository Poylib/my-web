"use client";

import { useRef, useState, useCallback } from "react";
import { motion, useScroll, useTransform, PanInfo } from "framer-motion";

interface LabProject {
  id: string;
  title: string;
  tags: string[];
  image: string;
  color: string;
}

const LAB_PROJECTS: LabProject[] = [
  {
    id: "01",
    title: "WebGL Particles",
    tags: ["Three.js", "GLSL"],
    image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=600&q=80",
    color: "#ff6b6b",
  },
  {
    id: "02",
    title: "Generative Art",
    tags: ["Canvas", "p5.js"],
    image: "https://images.unsplash.com/photo-1550859492-d5da9d8e45f3?w=600&q=80",
    color: "#4ecdc4",
  },
  {
    id: "03",
    title: "Liquid Motion",
    tags: ["SVG", "GSAP"],
    image: "https://images.unsplash.com/photo-1618172193622-ae2d025f4032?w=600&q=80",
    color: "#ccff00",
  },
  {
    id: "04",
    title: "3D Typography",
    tags: ["Three.js", "React"],
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&q=80",
    color: "#a855f7",
  },
  {
    id: "05",
    title: "Audio Visualizer",
    tags: ["Web Audio", "Canvas"],
    image: "https://images.unsplash.com/photo-1614149162883-504ce4d13909?w=600&q=80",
    color: "#f59e0b",
  },
  {
    id: "06",
    title: "Physics Engine",
    tags: ["Matter.js", "React"],
    image: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=600&q=80",
    color: "#06b6d4",
  },
];

export function TheLab() {
  const containerRef = useRef<HTMLElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState(0);
  const [scrollStart, setScrollStart] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);

  const handleDragStart = useCallback(
    (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
      setIsDragging(true);
      setDragStart(info.point.x);
      setScrollStart(scrollRef.current?.scrollLeft || 0);
    },
    []
  );

  const handleDrag = useCallback(
    (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
      if (!scrollRef.current) return;
      const delta = dragStart - info.point.x;
      scrollRef.current.scrollLeft = scrollStart + delta;
    },
    [dragStart, scrollStart]
  );

  const handleDragEnd = useCallback(() => {
    setIsDragging(false);
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative py-32 overflow-hidden"
      id="lab"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-canvas via-surface to-canvas pointer-events-none" />

      {/* Section Header */}
      <div className="relative z-10 container-responsive mb-12">
        <motion.span
          className="caption text-accent block mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          [ 04 / THE LAB ]
        </motion.span>
        <div className="flex items-end justify-between gap-8">
          <motion.h2
            className="heading-lg text-text-primary"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            Experiments
          </motion.h2>
          <motion.p
            className="hidden md:block text-text-muted max-w-sm text-right"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            A playground for creative coding, WebGL experiments, and UI prototypes.
          </motion.p>
        </div>
      </div>

      {/* Horizontal Scroll Gallery */}
      <motion.div
        ref={scrollRef}
        className="relative flex gap-6 padding-responsive-left overflow-x-auto scrollbar-hide pb-8 pr-8"
        style={{ x }}
        data-cursor="drag"
        onPanStart={handleDragStart}
        onPan={handleDrag}
        onPanEnd={handleDragEnd}
      >
        {LAB_PROJECTS.map((project, index) => (
          <LabCard
            key={project.id}
            project={project}
            index={index}
            isDragging={isDragging}
          />
        ))}
      </motion.div>

      {/* Drag Hint */}
      <motion.div
        className="flex justify-center mt-8"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        viewport={{ once: true }}
      >
        <div className="flex items-center gap-3 text-text-muted">
          <motion.svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            animate={{ x: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <path
              d="M5 12H19M19 12L12 5M19 12L12 19"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </motion.svg>
          <span className="caption">Drag to explore</span>
          <motion.svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            animate={{ x: [0, -10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <path
              d="M19 12H5M5 12L12 19M5 12L12 5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </motion.svg>
        </div>
      </motion.div>
    </section>
  );
}

interface LabCardProps {
  project: LabProject;
  index: number;
  isDragging: boolean;
}

function LabCard({ project, index, isDragging }: LabCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.article
      className="relative shrink-0 w-[300px] md:w-[400px] group"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
      viewport={{ once: true }}
      onHoverStart={() => !isDragging && setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      style={{ pointerEvents: isDragging ? "none" : "auto" }}
    >
      {/* Image Container */}
      <div className="relative aspect-square rounded-2xl overflow-hidden mb-4">
        <motion.img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover"
          animate={{
            scale: isHovered ? 1.1 : 1,
          }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        />

        {/* Overlay */}
        <motion.div
          className="absolute inset-0"
          style={{ backgroundColor: project.color }}
          initial={{ opacity: 0.2 }}
          animate={{ opacity: isHovered ? 0.4 : 0.2 }}
          transition={{ duration: 0.3 }}
        />

        {/* Project Number */}
        <div className="absolute top-4 left-4">
          <span className="text-xs font-mono text-white/80 bg-black/30 px-2 py-1 rounded">
            {project.id}
          </span>
        </div>

        {/* View Button */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center">
            <span className="text-xs font-bold tracking-wider text-canvas uppercase">
              View
            </span>
          </div>
        </motion.div>
      </div>

      {/* Content */}
      <div>
        <h3 className="font-display font-semibold text-lg mb-2 group-hover:text-accent transition-colors">
          {project.title}
        </h3>
        <div className="flex gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs text-text-muted bg-surface-elevated px-2 py-1 rounded"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}


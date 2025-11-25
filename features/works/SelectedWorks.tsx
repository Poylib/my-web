"use client";

import { useRef, useState, useCallback } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import { TextScramble } from "@/ui/TextScramble";

interface Project {
  id: string;
  title: string;
  category: string;
  year: string;
  color: string;
  image: string;
}

const PROJECTS: Project[] = [
  {
    id: "01",
    title: "Quantum Finance",
    category: "Web Application",
    year: "2025",
    color: "#ccff00",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&q=80",
  },
  {
    id: "02",
    title: "Neural Canvas",
    category: "Creative Platform",
    year: "2024",
    color: "#ff6b6b",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80",
  },
  {
    id: "03",
    title: "Void Commerce",
    category: "E-Commerce",
    year: "2024",
    color: "#4ecdc4",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
  },
  {
    id: "04",
    title: "Prismatic UI",
    category: "Design System",
    year: "2024",
    color: "#a855f7",
    image: "https://images.unsplash.com/photo-1618172193622-ae2d025f4032?w=800&q=80",
  },
  {
    id: "05",
    title: "Meridian Studio",
    category: "Brand Identity",
    year: "2023",
    color: "#f59e0b",
    image: "https://images.unsplash.com/photo-1634017839464-5c339bbe3c35?w=800&q=80",
  },
];

export function SelectedWorks() {
  const containerRef = useRef<HTMLElement>(null);
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [isHovering, setIsHovering] = useState(false);

  // Cursor position for floating thumbnail
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 200 };
  const thumbnailX = useSpring(cursorX, springConfig);
  const thumbnailY = useSpring(cursorY, springConfig);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    },
    [cursorX, cursorY]
  );

  const handleProjectHover = useCallback((project: Project | null) => {
    setActiveProject(project);
    setIsHovering(!!project);
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative py-32 w-full"
      onMouseMove={handleMouseMove}
      id="works"
    >
      {/* Section Header */}
      <div className="container-responsive mb-16">
        <motion.span
          className="caption text-accent block mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          [ 02 / SELECTED WORKS ]
        </motion.span>
        <motion.h2
          className="heading-lg text-text-primary"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
        >
          Featured Projects
        </motion.h2>
      </div>

      {/* Project List */}
      <div className="container-responsive">
        {PROJECTS.map((project, index) => (
          <ProjectItem
            key={project.id}
            project={project}
            index={index}
            onHover={handleProjectHover}
            isActive={activeProject?.id === project.id}
          />
        ))}
      </div>

      {/* Floating Thumbnail */}
      <AnimatePresence>
        {isHovering && activeProject && (
          <motion.div
            className="fixed pointer-events-none z-50"
            style={{
              x: thumbnailX,
              y: thumbnailY,
              translateX: "-50%",
              translateY: "-50%",
            }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="relative w-[400px] h-[280px] overflow-hidden rounded-lg">
              <img
                src={activeProject.image}
                alt={activeProject.title}
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0 opacity-20"
                style={{ backgroundColor: activeProject.color }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

interface ProjectItemProps {
  project: Project;
  index: number;
  onHover: (project: Project | null) => void;
  isActive: boolean;
}

function ProjectItem({ project, index, onHover, isActive }: ProjectItemProps) {
  return (
    <motion.article
      className="group relative border-t border-border py-8 md:py-12 cursor-pointer"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      onMouseEnter={() => onHover(project)}
      onMouseLeave={() => onHover(null)}
      data-cursor="view"
    >
      <div className="flex items-center justify-between gap-8">
        {/* Project Number */}
        <span className="text-text-dimmed font-mono text-sm w-12 shrink-0">
          {project.id}
        </span>

        {/* Project Title */}
        <div className="flex-1">
          <motion.h3
            className="heading-md transition-all duration-500"
            style={{
              color: isActive ? project.color : "inherit",
              fontStyle: isActive ? "italic" : "normal",
            }}
          >
            <TextScramble text={project.title} isActive={isActive} />
          </motion.h3>
        </div>

        {/* Category */}
        <span className="hidden md:block text-text-muted text-sm w-40">
          {project.category}
        </span>

        {/* Year */}
        <span className="text-text-muted font-mono text-sm w-16 text-right">
          {project.year}
        </span>

        {/* Arrow */}
        <motion.div
          className="w-8 h-8 flex items-center justify-center"
          animate={{
            x: isActive ? 10 : 0,
            opacity: isActive ? 1 : 0.3,
          }}
          transition={{ duration: 0.3 }}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M4 10H16M16 10L10 4M16 10L10 16"
              stroke={isActive ? project.color : "currentColor"}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.div>
      </div>

      {/* Hover Line */}
      <motion.div
        className="absolute bottom-0 left-0 h-px origin-left"
        style={{ backgroundColor: project.color }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: isActive ? 1 : 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      />
    </motion.article>
  );
}


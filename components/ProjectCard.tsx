'use client';

import { useState, useRef, MouseEvent } from 'react';
import { motion } from 'framer-motion';

interface ProjectCardProps {
  title: string;
  description: string;
  category: string;
  span?: {
    row?: number;
    col?: number;
  };
  index: number;
}

export function ProjectCard({ title, description, category, span, index }: ProjectCardProps) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handleMouseLeave = () => {
    setMousePosition({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={cardRef}
      className="group relative bg-surface border border-white/5 rounded-2xl p-8 overflow-hidden cursor-pointer"
      style={{
        gridRow: span?.row ? `span ${span.row}` : 'span 1',
        gridColumn: span?.col ? `span ${span.col}` : 'span 1',
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
    >
      {/* Spotlight Effect */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(circle 300px at ${mousePosition.x}px ${mousePosition.y}px, rgba(255, 255, 255, 0.1), transparent 70%)`,
        }}
      />

      {/* Glassmorphism Background */}
      <div className="absolute inset-0 bg-white/5 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Content */}
      <div className="relative z-10 flex flex-col h-full">
        <span className="text-xs text-zinc-500 uppercase tracking-wider mb-4">{category}</span>
        <h3 className="text-2xl md:text-3xl font-bold text-zinc-100 mb-3 tracking-tight">
          {title}
        </h3>
        <p className="text-zinc-500 text-sm md:text-base leading-relaxed flex-1">
          {description}
        </p>
        <div className="mt-6 text-zinc-400 text-sm group-hover:text-zinc-300 transition-colors">
          View Project →
        </div>
      </div>
    </motion.div>
  );
}


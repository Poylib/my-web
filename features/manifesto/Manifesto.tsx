"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const MANIFESTO_TEXT = `I craft digital experiences that blur the line between art and technology. Every pixel is intentional, every interaction tells a story. I believe in the power of motion to evoke emotion, in the precision of code to create magic, and in the beauty of simplicity to communicate complexity. This is not just development—this is digital craftsmanship.`;

export function Manifesto() {
  const containerRef = useRef<HTMLElement>(null);
  const words = MANIFESTO_TEXT.split(" ");

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.8", "end 0.2"],
  });

  return (
    <section
      ref={containerRef}
      className="relative min-h-[150vh] flex items-center justify-center py-32 w-full padding-responsive"
      id="manifesto"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[600px] bg-accent/5 rounded-full blur-[150px]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Section Label */}
        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span className="caption text-accent">[ 01 / MANIFESTO ]</span>
        </motion.div>

        {/* Scroll-Synced Text */}
        <p className="body-lg text-center leading-relaxed">
          {words.map((word, index) => {
            const start = index / words.length;
            const end = (index + 1) / words.length;

            return (
              <Word
                key={index}
                word={word}
                progress={scrollYProgress}
                range={[start, end]}
              />
            );
          })}
        </p>

        {/* Decorative Quote Marks */}
        <div className="absolute -top-8 -left-8 text-[8rem] font-display text-text-dimmed/20 leading-none select-none">
          "
        </div>
        <div className="absolute -bottom-8 -right-8 text-[8rem] font-display text-text-dimmed/20 leading-none select-none rotate-180">
          "
        </div>
      </div>
    </section>
  );
}

interface WordProps {
  word: string;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  range: [number, number];
}

function Word({ word, progress, range }: WordProps) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  const color = useTransform(
    progress,
    range,
    ["rgb(68, 68, 68)", "rgb(255, 255, 255)"]
  );

  return (
    <motion.span
      className="inline-block mr-[0.25em] transition-colors duration-200"
      style={{ opacity, color }}
    >
      {word}
    </motion.span>
  );
}


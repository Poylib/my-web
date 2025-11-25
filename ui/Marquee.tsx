"use client";

import { motion } from "framer-motion";

interface MarqueeProps {
  text: string;
  speed?: number;
  direction?: "left" | "right";
  className?: string;
}

export function Marquee({
  text,
  speed = 20,
  direction = "left",
  className = "",
}: MarqueeProps) {
  const items = Array(4).fill(text);
  
  return (
    <div className={`overflow-hidden whitespace-nowrap py-6 ${className}`}>
      <motion.div
        className="inline-flex"
        animate={{
          x: direction === "left" ? [0, "-50%"] : ["-50%", 0],
        }}
        transition={{
          x: {
            duration: speed,
            repeat: Infinity,
            ease: "linear",
          },
        }}
      >
        {items.map((item, index) => (
          <span
            key={index}
            className="inline-flex items-center mx-8"
          >
            <span className="font-display text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-text-dimmed/30 uppercase">
              {item}
            </span>
            <span className="mx-8 w-3 h-3 bg-accent/50 rounded-full" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}


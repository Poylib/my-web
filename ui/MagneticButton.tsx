"use client";

import { useRef, type ReactNode, type MouseEvent } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { clsx } from "clsx";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  magneticStrength?: number;
}

export function MagneticButton({
  children,
  className,
  onClick,
  variant = "primary",
  size = "md",
  magneticStrength = 0.4,
}: MagneticButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 15, stiffness: 150, mass: 0.1 };
  const xSpring = useSpring(x, springConfig);
  const ySpring = useSpring(y, springConfig);

  // Text moves slightly more for a layered effect
  const textX = useTransform(xSpring, (val) => val * 1.5);
  const textY = useTransform(ySpring, (val) => val * 1.5);

  const handleMouseMove = (e: MouseEvent<HTMLButtonElement>) => {
    if (!buttonRef.current) return;
    
    const rect = buttonRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const deltaX = (e.clientX - centerX) * magneticStrength;
    const deltaY = (e.clientY - centerY) * magneticStrength;
    
    x.set(deltaX);
    y.set(deltaY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const variants = {
    primary: "bg-accent text-canvas hover:bg-white",
    secondary: "bg-transparent border-2 border-accent text-accent hover:bg-accent hover:text-canvas",
    ghost: "bg-transparent text-text-primary hover:text-accent",
  };

  const sizes = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };

  return (
    <motion.button
      ref={buttonRef}
      className={clsx(
        "relative inline-flex items-center justify-center",
        "font-display font-semibold tracking-[0.1em] uppercase",
        "rounded overflow-hidden transition-colors duration-300",
        variants[variant],
        sizes[size],
        className
      )}
      style={{
        x: xSpring,
        y: ySpring,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      whileTap={{ scale: 0.95 }}
      data-cursor="view"
    >
      <motion.span
        className="relative z-10"
        style={{
          x: textX,
          y: textY,
        }}
      >
        {children}
      </motion.span>
      
      {/* Glow effect for primary variant */}
      {variant === "primary" && (
        <motion.div
          className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            boxShadow: "0 0 40px rgba(204, 255, 0, 0.5), 0 0 80px rgba(204, 255, 0, 0.3)",
          }}
        />
      )}
    </motion.button>
  );
}


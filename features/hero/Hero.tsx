"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { MagneticButton } from "@/ui/MagneticButton";

export function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0.5, y: 0.5 });
  
  // Scroll progress for parallax effects
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Parallax transforms
  const y1 = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.9]);

  // Mouse position for liquid distortion effect
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const springConfig = { damping: 50, stiffness: 100 };
  const mouseXSpring = useSpring(mouseX, springConfig);
  const mouseYSpring = useSpring(mouseY, springConfig);

  // Transform values for skew effect
  const skewX = useTransform(mouseXSpring, [0, 1], [-3, 3]);
  const skewY = useTransform(mouseYSpring, [0, 1], [-2, 2]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      mouseX.set(e.clientX / innerWidth);
      mouseY.set(e.clientY / innerHeight);
      setMousePosition({
        x: e.clientX / innerWidth,
        y: e.clientY / innerHeight,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  const scrollToSection = () => {
    const manifestoSection = document.getElementById("manifesto");
    if (manifestoSection) {
      manifestoSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      id="hero"
    >
      {/* Background Gradient */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at ${mousePosition.x * 100}% ${mousePosition.y * 100}%, rgba(204, 255, 0, 0.08) 0%, transparent 50%)`,
        }}
      />

      {/* Main Content */}
      <motion.div
        className="relative z-10 container-responsive"
        style={{ opacity, scale }}
      >
        {/* Top Left Text - CREATIVE */}
        <motion.div
          className="relative"
          style={{ y: y1, skewX, skewY }}
        >
          <motion.h1
            className="heading-massive text-text-primary leading-[0.85] select-none"
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1.2,
              ease: [0.16, 1, 0.3, 1],
              delay: 0.2,
            }}
          >
            <span className="block text-left">CREATIVE</span>
          </motion.h1>
        </motion.div>

        {/* Center CTA Button */}
        <motion.div
          className="flex justify-center my-8 md:my-12"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 0.8,
            ease: [0.16, 1, 0.3, 1],
            delay: 0.6,
          }}
        >
          <MagneticButton
            variant="primary"
            size="lg"
            onClick={scrollToSection}
            className="glow-accent"
          >
            Explore Work
          </MagneticButton>
        </motion.div>

        {/* Bottom Right Text - DEVELOPER */}
        <motion.div
          className="relative"
          style={{ y: y2, skewX, skewY }}
        >
          <motion.h1
            className="heading-massive text-text-primary leading-[0.85] select-none"
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1.2,
              ease: [0.16, 1, 0.3, 1],
              delay: 0.4,
            }}
          >
            <span className="block text-right">DEVELOPER</span>
          </motion.h1>
        </motion.div>
      </motion.div>

      {/* Decorative Elements */}
      <motion.div
        className="absolute top-8 md:top-12"
        style={{ left: 'var(--padding-x)' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
      >
        <span className="caption block">Based in Seoul</span>
        <span className="caption block text-accent">Available 2025</span>
      </motion.div>

      <motion.div
        className="absolute top-8 md:top-12"
        style={{ right: 'var(--padding-x)' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.5 }}
      >
        <span className="caption block text-right">Frontend Dev</span>
        <span className="caption block text-right text-text-muted">& UI Designer</span>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.5 }}
      >
        <motion.div
          className="flex flex-col items-center gap-3"
          animate={{ y: [0, 8, 0] }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <span className="caption text-text-muted">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-accent to-transparent" />
        </motion.div>
      </motion.div>

      {/* SVG Filter for Liquid Effect */}
      <svg className="absolute w-0 h-0" aria-hidden="true">
        <defs>
          <filter id="liquid">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.01"
              numOctaves="3"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="10"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>
    </section>
  );
}


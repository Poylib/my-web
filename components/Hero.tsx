'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

interface HeroProps {
  headline: string;
  subtext?: string;
}

export function Hero({ headline, subtext }: HeroProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.9]);
  const y = useTransform(scrollYProgress, [0, 0.5], [0, -50]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    const x = clientX / innerWidth;
    const y = clientY / innerHeight;
    setMousePosition({ x, y });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.2,
      },
    },
  };

  const letterVariants = {
    hidden: {
      opacity: 0,
      y: 100,
      rotateX: -90,
      filter: 'blur(10px)',
    },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      filter: 'blur(0px)',
      transition: {
        type: 'spring',
        damping: 12,
        stiffness: 100,
      },
    },
  };

  return (
    <motion.div
      ref={ref}
      className="relative flex flex-col items-center justify-center min-h-screen px-4 overflow-hidden perspective-1000"
      style={{ opacity, scale, y }}
      onMouseMove={handleMouseMove}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Interactive Background Spotlight */}
      <div 
        className="absolute inset-0 pointer-events-none -z-10 transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle 800px at ${mousePosition.x * 100}% ${mousePosition.y * 100}%, rgba(255, 255, 255, 0.03), transparent 40%)`,
        }}
      />

      <h1 className="text-7xl md:text-8xl lg:text-9xl font-bold tracking-tighter text-zinc-100 text-center mb-6 relative z-10 perspective-1000">
        {headline.split(' ').map((word, wordIndex) => (
          <span key={wordIndex} className="inline-block mx-2 md:mx-4 whitespace-nowrap">
            {word.split('').map((char, charIndex) => (
              <motion.span
                key={`${wordIndex}-${charIndex}`}
                variants={letterVariants}
                className="inline-block transform-style-3d cursor-default"
                whileHover={{
                  scale: 1.2,
                  rotate: Math.random() * 20 - 10,
                  y: -10,
                  color: '#fff',
                  transition: { type: 'spring', stiffness: 300 }
                }}
              >
                {char}
              </motion.span>
            ))}
          </span>
        ))}
      </h1>

      {subtext && (
        <motion.p
          className="text-lg md:text-xl text-zinc-500 text-center max-w-2xl relative z-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          {subtext}
        </motion.p>
      )}

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <span className="text-xs text-zinc-500 uppercase tracking-wider">Scroll</span>
        <motion.div
          className="w-px h-12 bg-gradient-to-b from-zinc-500 to-transparent"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </motion.div>
  );
}

"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";

const SOCIAL_LINKS = [
  { name: "GitHub", href: "https://github.com" },
  { name: "LinkedIn", href: "https://linkedin.com" },
  { name: "Twitter", href: "https://twitter.com" },
  { name: "Dribbble", href: "https://dribbble.com" },
];

export function Footer() {
  const containerRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  // Use Ref for animation state to avoid re-renders
  const ripplesRef = useRef<Array<{ x: number; y: number; timestamp: number }>>([]);

  // Handle mouse move for ripple effect
  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });

    // Add ripple directly to ref
    ripplesRef.current = [
      ...ripplesRef.current.slice(-10),
      { x: e.clientX - rect.left, y: e.clientY - rect.top, timestamp: Date.now() },
    ];
  }, []);

  // Animate ripples
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resizeCanvas = () => {
      const container = containerRef.current;
      if (!container) return;
      canvas.width = container.offsetWidth;
      canvas.height = container.offsetHeight;
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    let animationId: number;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const now = Date.now();

      ripplesRef.current.forEach((ripple) => {
        const age = now - ripple.timestamp;
        const maxAge = 1500;
        
        if (age < maxAge) {
          const progress = age / maxAge;
          const radius = progress * 150;
          const opacity = (1 - progress) * 0.3;

          ctx.beginPath();
          ctx.arc(ripple.x, ripple.y, radius, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(204, 255, 0, ${opacity})`;
          ctx.lineWidth = 2;
          ctx.stroke();
        }
      });

      // Clean up old ripples without triggering re-render
      ripplesRef.current = ripplesRef.current.filter((r) => Date.now() - r.timestamp < 1500);

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationId);
    };
  }, []); // No dependency on ripples

  return (
    <footer
      ref={containerRef}
      className="relative min-h-screen flex flex-col justify-between py-12 w-full padding-responsive overflow-hidden"
      onMouseMove={handleMouseMove}
      id="contact"
    >
      {/* Ripple Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none z-0"
      />

      {/* Background Gradient */}
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background: `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(204, 255, 0, 0.1) 0%, transparent 40%)`,
        }}
      />

      {/* Section Label */}
      <motion.div
        className="relative z-10"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <span className="caption text-accent">[ 05 / CONTACT ]</span>
      </motion.div>

      {/* Main CTA Text */}
      <div className="relative z-10 flex-1 flex items-center justify-center overflow-hidden">
        <motion.div
          className="relative whitespace-nowrap"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <h2 className="font-display font-bold text-[18vw] md:text-[15vw] leading-none tracking-tighter text-text-primary select-none hover:text-accent transition-colors duration-500 cursor-pointer">
            LET&apos;S TALK
          </h2>
          
          {/* Underline Effect */}
          <motion.div
            className="absolute bottom-[10%] left-0 right-0 h-[2vw] bg-accent origin-left"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
          />
        </motion.div>
      </div>

      {/* Contact Info & Links */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-12 pt-12 border-t border-border">
        {/* Email */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span className="caption block mb-4">Email</span>
          <a
            href="mailto:hello@nexus.dev"
            className="text-lg md:text-xl font-display hover:text-accent transition-colors"
            data-cursor="view"
          >
            hello@nexus.dev
          </a>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
        >
          <span className="caption block mb-4">Socials</span>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {SOCIAL_LINKS.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-muted hover:text-accent transition-colors text-sm"
                  data-cursor="view"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Location & Copyright */}
        <motion.div
          className="md:text-right"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <span className="caption block mb-4">Location</span>
          <p className="text-text-muted text-sm mb-4">Seoul, South Korea</p>
          <p className="text-text-dimmed text-xs">
            © {new Date().getFullYear()} NEXUS. All rights reserved.
          </p>
        </motion.div>
      </div>

      {/* Back to Top */}
      <motion.button
        className="absolute bottom-12 w-12 h-12 rounded-full border border-border flex items-center justify-center hover:border-accent hover:bg-accent/10 transition-all"
        style={{ right: 'var(--padding-x)' }}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        whileHover={{ y: -4 }}
        whileTap={{ scale: 0.95 }}
        data-cursor="view"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M10 16V4M10 4L4 10M10 4L16 10"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </motion.button>
    </footer>
  );
}

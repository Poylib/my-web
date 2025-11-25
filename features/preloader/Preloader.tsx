"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface PreloaderProps {
  onComplete?: () => void;
  duration?: number;
}

export function Preloader({ onComplete, duration = 2500 }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  const handleComplete = useCallback(() => {
    setIsExiting(true);
    setTimeout(() => {
      setIsComplete(true);
      onComplete?.();
    }, 1000); // Curtain animation duration
  }, [onComplete]);

  useEffect(() => {
    const startTime = Date.now();
    const endTime = startTime + duration;

    const updateProgress = () => {
      const now = Date.now();
      const elapsed = now - startTime;
      const newProgress = Math.min(Math.round((elapsed / duration) * 100), 100);
      
      setProgress(newProgress);

      if (now < endTime) {
        requestAnimationFrame(updateProgress);
      } else {
        handleComplete();
      }
    };

    requestAnimationFrame(updateProgress);
  }, [duration, handleComplete]);

  if (isComplete) return null;

  return (
    <AnimatePresence>
      {!isComplete && (
        <>
          {/* Top Curtain */}
          <motion.div
            className="fixed top-0 left-0 right-0 h-1/2 bg-canvas z-[10000] flex items-end justify-center pb-4"
            initial={{ y: 0 }}
            animate={{ y: isExiting ? "-100%" : 0 }}
            transition={{
              duration: 0.8,
              ease: [0.76, 0, 0.24, 1],
            }}
          >
            <motion.div
              className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: isExiting ? 1 : progress / 100, opacity: 1 }}
              transition={{ duration: 0.3 }}
            />
          </motion.div>

          {/* Bottom Curtain */}
          <motion.div
            className="fixed bottom-0 left-0 right-0 h-1/2 bg-canvas z-[10000]"
            initial={{ y: 0 }}
            animate={{ y: isExiting ? "100%" : 0 }}
            transition={{
              duration: 0.8,
              ease: [0.76, 0, 0.24, 1],
            }}
          >
            {/* Progress Counter */}
            <motion.div
              className="absolute top-8 right-8 md:top-12 md:right-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: isExiting ? 0 : 1 }}
              transition={{ duration: 0.3 }}
            >
              <div className="font-display text-[15vw] md:text-[10vw] font-bold leading-none tracking-tighter text-text-primary">
                {progress.toString().padStart(3, "0")}
                <span className="text-accent">%</span>
              </div>
            </motion.div>

            {/* Loading Text */}
            <motion.div
              className="absolute bottom-8 left-8 md:bottom-12 md:left-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: isExiting ? 0 : 1, y: isExiting ? -20 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <p className="caption text-text-muted mb-2">Loading Experience</p>
              <div className="flex items-center gap-2">
                <motion.div
                  className="w-2 h-2 bg-accent rounded-full"
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [1, 0.5, 1],
                  }}
                  transition={{
                    duration: 1,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                <span className="text-sm text-text-muted font-mono">
                  Initializing...
                </span>
              </div>
            </motion.div>

            {/* Brand Mark */}
            <motion.div
              className="absolute top-8 left-8 md:top-12 md:left-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: isExiting ? 0 : 0.5 }}
              transition={{ duration: 0.5 }}
            >
              <span className="font-display text-lg tracking-[0.3em] text-text-muted uppercase">
                NEXUS
              </span>
            </motion.div>
          </motion.div>

          {/* Center Divider Line */}
          <motion.div
            className="fixed top-1/2 left-0 right-0 h-px z-[10001] overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: isExiting ? 0 : 1 }}
            style={{ transform: "translateY(-50%)" }}
          >
            <motion.div
              className="h-full bg-accent"
              initial={{ x: "-100%" }}
              animate={{ x: isExiting ? "100%" : `${progress - 100}%` }}
              transition={{ duration: 0.1 }}
            />
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}


"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";

interface CursorState {
  isHovering: boolean;
  isPointer: boolean;
  isDragging: boolean;
  label: string | null;
}

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [cursorState, setCursorState] = useState<CursorState>({
    isHovering: false,
    isPointer: false,
    isDragging: false,
    label: null,
  });
  const [isVisible, setIsVisible] = useState(false);

  // Motion values for smooth cursor movement
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Spring physics for the main cursor
  const springConfig = { damping: 25, stiffness: 400, mass: 0.5 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  // Slower spring for the trailing ring
  const trailSpringConfig = { damping: 30, stiffness: 200, mass: 0.8 };
  const trailXSpring = useSpring(cursorX, trailSpringConfig);
  const trailYSpring = useSpring(cursorY, trailSpringConfig);

  useEffect(() => {
    // Check if device has fine pointer (mouse)
    const hasFinPointer = window.matchMedia("(pointer: fine)").matches;
    if (!hasFinPointer) return;

    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseEnter = () => setIsVisible(true);
    const handleMouseLeave = () => setIsVisible(false);

    // Handle hover states for interactive elements
    const handleElementHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const interactiveEl = target.closest(
        "a, button, [data-cursor], [role='button'], input, textarea, select"
      );

      if (interactiveEl) {
        const cursorData = interactiveEl.getAttribute("data-cursor");
        setCursorState({
          isHovering: true,
          isPointer: true,
          isDragging: cursorData === "drag",
          label: cursorData || null,
        });
      } else {
        setCursorState({
          isHovering: false,
          isPointer: false,
          isDragging: false,
          label: null,
        });
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseover", handleElementHover);
    document.addEventListener("mouseenter", handleMouseEnter);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleElementHover);
      document.removeEventListener("mouseenter", handleMouseEnter);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [cursorX, cursorY, isVisible]);

  // Don't render on mobile
  if (typeof window !== "undefined" && !window.matchMedia("(pointer: fine)").matches) {
    return null;
  }

  return (
    <>
      {/* Main Cursor Dot */}
      <motion.div
        ref={cursorRef}
        className="fixed top-0 left-0 pointer-events-none z-[10000] mix-blend-difference"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: "-50%",
          translateY: "-50%",
        }}
      >
        <motion.div
          className="bg-white rounded-full"
          animate={{
            width: cursorState.isHovering ? 60 : 12,
            height: cursorState.isHovering ? 60 : 12,
            opacity: isVisible ? 1 : 0,
          }}
          transition={{
            type: "spring",
            damping: 20,
            stiffness: 300,
          }}
        />
      </motion.div>

      {/* Trailing Ring */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999]"
        style={{
          x: trailXSpring,
          y: trailYSpring,
          translateX: "-50%",
          translateY: "-50%",
        }}
      >
        <motion.div
          className="border border-white/30 rounded-full"
          animate={{
            width: cursorState.isHovering ? 80 : 40,
            height: cursorState.isHovering ? 80 : 40,
            opacity: isVisible ? 1 : 0,
            borderColor: cursorState.isHovering
              ? "rgba(204, 255, 0, 0.5)"
              : "rgba(255, 255, 255, 0.3)",
          }}
          transition={{
            type: "spring",
            damping: 25,
            stiffness: 200,
          }}
        />
      </motion.div>

      {/* Cursor Label */}
      <AnimatePresence>
        {cursorState.label && (
          <motion.div
            className="fixed top-0 left-0 pointer-events-none z-[10001]"
            style={{
              x: trailXSpring,
              y: trailYSpring,
              translateX: "-50%",
              translateY: "-50%",
            }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.2 }}
          >
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-canvas">
              {cursorState.label}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}


"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Lenis from "lenis";

interface ProvidersProps {
  children: ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // Initialize Lenis with heavy, fluid physics
    const lenis = new Lenis({
      duration: 1.8, // Heavy, inertia-based feel
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Expo easing
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 0.8, // Slower, more controlled
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;

    // RAF loop
    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Expose Lenis to window for access in other components
    (window as Window & { lenis?: Lenis }).lenis = lenis;

    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return <>{children}</>;
}

// Custom hook to access Lenis
export function useLenis() {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    lenisRef.current = (window as Window & { lenis?: Lenis }).lenis || null;
  }, []);

  return lenisRef.current;
}


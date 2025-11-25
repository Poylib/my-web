"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { CustomCursor, NoiseOverlay } from "@/ui";
import {
  Hero,
  Manifesto,
  SelectedWorks,
  CapabilityGrid,
  TheLab,
  Footer,
} from "@/features";

export default function Home() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return null;
  }

  return (
    <>
      {/* Custom Cursor */}
      <CustomCursor />

      {/* Noise Overlay */}
      <NoiseOverlay opacity={0.03} />

      {/* Main Content */}
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Hero Section */}
        <Hero />

        {/* Manifesto - Scrollytelling */}
        <Manifesto />

        {/* Selected Works - Editorial List */}
        <SelectedWorks />

        {/* Capability Grid - Bento Box */}
        <CapabilityGrid />

        {/* The Lab - Horizontal Gallery */}
        <TheLab />

        {/* Footer - Grand Finale */}
        <Footer />
      </motion.main>
    </>
  );
}

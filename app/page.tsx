"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { CustomCursor, NoiseOverlay, Marquee } from "@/ui";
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

        {/* Marquee Band 1 */}
        <Marquee 
          text="Frontend Developer" 
          direction="left" 
          speed={25}
          className="border-y border-border py-10 my-24 bg-canvas/80 backdrop-blur-md relative z-0"
        />

        {/* Selected Works - Editorial List */}
        <SelectedWorks />

        {/* Marquee Band 2 - Between Works and Capabilities */}
        <Marquee 
          text="Pixel Perfect" 
          direction="right" 
          speed={20}
          className="border-y border-border py-10 my-24 bg-canvas/80 backdrop-blur-md relative z-0"
        />

        {/* Capability Grid - Bento Box */}
        <CapabilityGrid />

        {/* Marquee Band 3 */}
        <Marquee 
          text="Creative Technologist" 
          direction="left" 
          speed={30}
          className="border-y border-border py-10 my-24 bg-canvas/80 backdrop-blur-md relative z-0"
        />

        {/* The Lab - Horizontal Gallery */}
        <TheLab />

        {/* Footer - Grand Finale */}
        <Footer />
      </motion.main>
    </>
  );
}

"use client";

import { memo } from "react";

interface NoiseOverlayProps {
  opacity?: number;
}

export const NoiseOverlay = memo(function NoiseOverlay({ 
  opacity = 0.03 
}: NoiseOverlayProps) {
  return (
    <div
      className="fixed inset-0 pointer-events-none z-[9998]"
      style={{ opacity }}
      aria-hidden="true"
    >
      <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id="noise" x="0%" y="0%" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.8"
              numOctaves="4"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
        </defs>
        <rect width="100%" height="100%" filter="url(#noise)" />
      </svg>
    </div>
  );
});


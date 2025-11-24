'use client';

import { useEffect, useRef } from 'react';
import { useScroll, useTransform, motion } from 'framer-motion';
import { Github, Mail, Twitter, Linkedin } from 'lucide-react';

export function Footer() {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start end', 'end end']
  });
  
  // A simpler approach for parallax footer: 
  // The content is fixed at bottom, and revealed by the previous section scrolling up.
  // However, that requires structural changes to the main layout.
  // Instead, we'll use a simpler clip-path or y-translate effect here that mimics it within normal flow
  // or use the fixed position technique if we wrap the main content.
  
  // Let's go with the standard "Fixed Footer" technique where this component is fixed
  // and we add a spacer in the parent or just use this component as a spacer + fixed content.
  
  return (
    <div ref={container} className="relative h-[800px]" style={{clipPath: "polygon(0% 0, 100% 0%, 100% 100%, 0 100%)"}}>
      <div className="fixed bottom-0 h-[800px] w-full">
        <div className="bg-zinc-900 h-full flex flex-col justify-between py-20 px-12">
            
            <div className="flex flex-col gap-10">
                <h2 className="text-[15vw] leading-[0.8] font-bold tracking-tighter text-zinc-800 uppercase">
                    Let's Talk
                </h2>
            </div>

            <div className="flex justify-between items-end border-t border-zinc-800 pt-10">
                <div className="flex gap-8">
                    <a href="#" className="text-zinc-400 hover:text-white transition-colors text-lg">Twitter</a>
                    <a href="#" className="text-zinc-400 hover:text-white transition-colors text-lg">Github</a>
                    <a href="#" className="text-zinc-400 hover:text-white transition-colors text-lg">LinkedIn</a>
                    <a href="#" className="text-zinc-400 hover:text-white transition-colors text-lg">Instagram</a>
                </div>
                <div className="flex flex-col items-end">
                    <p className="text-zinc-500 uppercase text-sm mb-2">Version</p>
                    <p className="text-zinc-300">2024 © Edition</p>
                </div>
            </div>
        </div>
      </div>
    </div>
  )
}

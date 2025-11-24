'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const steps = [
  {
    title: "Discover",
    description: "Understanding the core problem and user needs through deep research and analysis.",
    color: "bg-blue-500"
  },
  {
    title: "Design",
    description: "Crafting intuitive interfaces and seamless user experiences with attention to detail.",
    color: "bg-purple-500"
  },
  {
    title: "Develop",
    description: "Building robust, scalable, and performant applications using modern technologies.",
    color: "bg-orange-500"
  },
  {
    title: "Deploy",
    description: "Ensuring smooth delivery and continuous integration for reliable production environments.",
    color: "bg-green-500"
  }
];

function Card({ i, title, description, color, progress, range, targetScale }: any) {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start end', 'start start']
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [2, 1]);
  const scale = useTransform(progress, range, [1, targetScale]);

  return (
    <div ref={container} className="h-screen flex items-center justify-center sticky top-0">
      <motion.div 
        style={{ scale, top: `calc(-5vh + ${i * 25}px)` }} 
        className={`flex flex-col relative -top-[25%] h-[400px] w-[80vw] md:w-[800px] rounded-xl p-10 origin-top border border-white/10 bg-zinc-900/90 backdrop-blur-md shadow-2xl`}
      >
        <h2 className="text-4xl font-bold text-center mb-8">{title}</h2>
        <div className="flex h-full gap-10">
          <div className="w-full md:w-[40%] relative overflow-hidden rounded-lg border border-white/5 bg-black/20">
             <motion.div style={{scale: imageScale}} className="w-full h-full flex items-center justify-center">
                 <div className={`w-20 h-20 rounded-full ${color} opacity-50 blur-2xl`}></div>
             </motion.div>
          </div>
          <div className="w-full md:w-[60%] flex items-center">
             <p className="text-xl leading-relaxed text-zinc-400">{description}</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export function ProcessSection() {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end end']
  });

  return (
    <section ref={container} className="relative mb-[50vh]">
        <div className="h-[20vh] flex items-center justify-center sticky top-0 z-10 mb-20">
             <h2 className="text-5xl md:text-7xl font-bold tracking-tighter">My Process</h2>
        </div>
      {
        steps.map((project, i) => {
          const targetScale = 1 - ( (steps.length - i) * 0.05);
          return <Card key={i} i={i} {...project} progress={scrollYProgress} range={[i * .25, 1]} targetScale={targetScale}/>
        })
      }
    </section>
  );
}


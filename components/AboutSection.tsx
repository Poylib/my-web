'use client';

import { motion } from 'framer-motion';
import { useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export function AboutSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [50, 0, 0, -50]);

  const skills = [
    'React',
    'Next.js',
    'TypeScript',
    'Framer Motion',
    'Tailwind CSS',
    'Node.js',
  ];

  return (
    <motion.section
      ref={ref}
      id="about"
      className="py-32 px-4 md:px-8 lg:px-16 min-h-screen flex items-center"
      style={{ opacity, y }}
    >
      <div className="max-w-4xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-zinc-100 tracking-tighter mb-8">
            About
          </h2>
          <p className="text-zinc-500 text-lg md:text-xl leading-relaxed mb-12">
            I'm a creative developer passionate about building beautiful, functional, and
            user-centered digital experiences. With a focus on modern web technologies and
            attention to detail, I bring ideas to life through code and design.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {skills.map((skill, index) => (
              <motion.div
                key={skill}
                className="px-6 py-4 bg-surface border border-white/5 rounded-xl text-center"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, borderColor: 'rgba(255, 255, 255, 0.1)' }}
              >
                <span className="text-zinc-300 text-sm font-medium">{skill}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}


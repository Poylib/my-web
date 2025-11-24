'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

interface Skill {
  name: string;
  level: number;
  icon?: string;
}

const skills: Skill[] = [
  { name: 'React', level: 95, icon: '⚛️' },
  { name: 'Next.js', level: 90, icon: '▲' },
  { name: 'TypeScript', level: 92, icon: '📘' },
  { name: 'Framer Motion', level: 88, icon: '🎬' },
  { name: 'Tailwind CSS', level: 93, icon: '🎨' },
  { name: 'Node.js', level: 85, icon: '🟢' },
];

function SkillBar({ skill, index }: { skill: Skill; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {skill.icon && <span className="text-xl">{skill.icon}</span>}
          <span className="text-zinc-300 font-medium">{skill.name}</span>
        </div>
        <span className="text-zinc-500 text-sm">{skill.level}%</span>
      </div>
      <div className="h-2 bg-zinc-900/50 rounded-full overflow-hidden border border-white/10">
        <motion.div
          className="h-full bg-gradient-to-r from-zinc-600 to-zinc-400 rounded-full"
          initial={{ width: 0 }}
          animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
          transition={{ duration: 1, delay: index * 0.1, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}

export function SkillsVisualization() {
  return (
    <section className="py-32 px-4 md:px-8 lg:px-16">
      <div className="max-w-4xl mx-auto">
        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-zinc-100 tracking-tighter mb-4">
            Skills & Expertise
          </h2>
          <p className="text-zinc-500 text-lg">
            Technologies I work with daily
          </p>
        </motion.div>

        <div className="space-y-6 p-8 bg-zinc-900/50 backdrop-blur-sm border border-white/10 rounded-lg">
          {skills.map((skill, index) => (
            <SkillBar key={skill.name} skill={skill} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}


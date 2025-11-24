'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

interface Stat {
  value: string;
  label: string;
  suffix?: string;
}

const stats: Stat[] = [
  { value: '50+', label: 'Projects Delivered' },
  { value: '10', label: 'Years Experience', suffix: 'yrs' },
  { value: '100%', label: 'Client Satisfaction' },
  { value: '24/7', label: 'Available' },
];

function AnimatedNumber({ value, suffix }: { value: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  return (
    <span ref={ref} className="text-5xl md:text-6xl lg:text-7xl font-bold text-zinc-100">
      {isInView && (
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {value}
        </motion.span>
      )}
      {!isInView && value}
      {suffix && <span className="text-3xl md:text-4xl">{suffix}</span>}
    </span>
  );
}

export function StatsSection() {
  return (
    <section className="py-32 px-4 md:px-8 lg:px-16 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-zinc-100 tracking-tighter mb-4">
            By The Numbers
          </h2>
          <p className="text-zinc-500 text-lg">
            A decade of crafting exceptional digital experiences
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="text-center p-8 bg-zinc-900/50 backdrop-blur-sm border border-white/10 rounded-lg"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, borderColor: 'rgba(255, 255, 255, 0.2)' }}
            >
              <AnimatedNumber value={stat.value} suffix={stat.suffix} />
              <p className="text-zinc-500 text-sm mt-4 uppercase tracking-wider">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}


'use client';

import { BentoCard } from './BentoCard';
import { motion } from 'framer-motion';

// Featured Work Card
function FeaturedWorkCard() {
  return (
    <div className="h-full flex flex-col p-6 md:p-8 group/card">
      <div className="flex items-center justify-between mb-4">
        <span className="text-xs text-zinc-500 uppercase tracking-wider">Featured Work</span>
        <motion.div
          className="w-2 h-2 rounded-full bg-green-500"
          animate={{ scale: [1, 1.2, 1], opacity: [1, 0.7, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </div>
      <div className="flex-1 relative rounded-lg overflow-hidden bg-zinc-800/50 border border-white/5">
        {/* Animated Gradient Background */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-zinc-800 via-zinc-900 to-zinc-800"
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
        />
        {/* Content Overlay */}
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 z-10">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-xl font-bold text-zinc-100 mb-2">Latest Project</h3>
            <p className="text-sm text-zinc-400">Interactive Dashboard</p>
          </motion.div>
        </div>
        {/* Hover Effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-500"
        />
      </div>
    </div>
  );
}

// Stack Card
function StackCard() {
  const techIcons = [
    { name: 'React', emoji: '⚛️', color: 'from-cyan-500/20 to-blue-500/20' },
    { name: 'TypeScript', emoji: '📘', color: 'from-blue-500/20 to-indigo-500/20' },
    { name: 'Next.js', emoji: '▲', color: 'from-zinc-500/20 to-zinc-600/20' },
  ];

  return (
    <div className="h-full flex flex-col p-6 md:p-8">
      <span className="text-xs text-zinc-500 uppercase tracking-wider mb-6">Stack</span>
      <div className="flex flex-col gap-4 w-full">
        {techIcons.map((tech, index) => (
          <motion.div
            key={tech.name}
            className={`relative flex items-center gap-4 p-4 rounded-lg bg-gradient-to-r ${tech.color} border border-white/10 overflow-hidden group/tech`}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.4 }}
            whileHover={{ scale: 1.05, borderColor: 'rgba(255, 255, 255, 0.2)' }}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/5 to-white/0 translate-x-[-100%] group-hover/tech:translate-x-[100%] transition-transform duration-1000"
            />
            <span className="text-2xl relative z-10">{tech.emoji}</span>
            <span className="text-zinc-300 text-sm font-medium relative z-10">{tech.name}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// About Card
function AboutCard() {
  return (
    <div className="h-full flex flex-col p-6 md:p-8">
      <span className="text-xs text-zinc-500 uppercase tracking-wider mb-6">About</span>
      <div className="flex-1 flex flex-col gap-6">
        {/* Profile Image with Animation */}
        <motion.div
          className="relative w-24 h-24 rounded-full overflow-hidden border-2 border-white/10"
          whileHover={{ scale: 1.05, borderColor: 'rgba(255, 255, 255, 0.3)' }}
        >
          <div className="w-full h-full bg-gradient-to-br from-zinc-700 via-zinc-800 to-zinc-900 flex items-center justify-center text-zinc-500 text-2xl">
            👤
          </div>
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-white/0 to-white/10"
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          />
        </motion.div>
        <div className="space-y-3">
          <motion.p
            className="text-zinc-300 text-sm leading-relaxed"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Creative developer passionate about building beautiful, functional digital experiences.
          </motion.p>
          <motion.p
            className="text-zinc-500 text-sm leading-relaxed"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            Focused on modern web technologies and attention to detail.
          </motion.p>
        </div>
        {/* Status Indicator */}
        <div className="flex items-center gap-2 pt-4 border-t border-white/10">
          <motion.div
            className="w-2 h-2 rounded-full bg-green-500"
            animate={{ scale: [1, 1.2, 1], opacity: [1, 0.7, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <span className="text-xs text-zinc-500">Available for work</span>
        </div>
      </div>
    </div>
  );
}

// Writing Card
function WritingCard() {
  const posts = [
    {
      title: 'Building Modern Web Apps with Next.js 15',
      date: '2024-01-15',
    },
    {
      title: 'The Art of Micro-interactions',
      date: '2024-01-10',
    },
  ];

  return (
    <div className="h-full flex flex-col p-6 md:p-8">
      <span className="text-xs text-zinc-500 uppercase tracking-wider mb-6">Writing</span>
      <div className="flex-1 flex flex-col gap-6">
        {posts.map((post, index) => (
          <motion.a
            key={index}
            href="#"
            className="group block p-4 rounded-lg bg-zinc-800/30 hover:bg-zinc-800/50 transition-colors"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.4 }}
            whileHover={{ x: 4 }}
          >
            <h3 className="text-zinc-300 text-base font-medium mb-2 group-hover:text-zinc-100 transition-colors">
              {post.title}
            </h3>
            <span className="text-zinc-500 text-xs">{post.date}</span>
          </motion.a>
        ))}
      </div>
    </div>
  );
}

export function BentoGrid() {
  return (
    <section className="py-32 px-4 md:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-fr">
          {/* Card 1: Featured Work - 2 cols, 2 rows */}
          <BentoCard span={{ col: 2, row: 2 }} index={0}>
            <FeaturedWorkCard />
          </BentoCard>

          {/* Card 2: Stack - 1 col */}
          <BentoCard span={{ col: 1, row: 1 }} index={1}>
            <StackCard />
          </BentoCard>

          {/* Card 3: About - 1 col, 2 rows */}
          <BentoCard span={{ col: 1, row: 2 }} index={2}>
            <AboutCard />
          </BentoCard>

          {/* Card 4: Writing - 2 cols */}
          <BentoCard span={{ col: 2, row: 1 }} index={3}>
            <WritingCard />
          </BentoCard>
        </div>
      </div>
    </section>
  );
}


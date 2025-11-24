'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import { useState } from 'react';

interface Project {
  title: string;
  description: string;
  tags: string[];
  image: string;
  link?: string;
  github?: string;
}

const projects: Project[] = [
  {
    title: 'E-Commerce Platform',
    description: 'Modern e-commerce solution with real-time inventory and seamless checkout.',
    tags: ['Next.js', 'TypeScript', 'Stripe'],
    image: '/api/placeholder/800/600',
    link: '#',
    github: '#',
  },
  {
    title: 'Design System',
    description: 'Comprehensive design system for scalability and consistency.',
    tags: ['React', 'Storybook', 'Figma'],
    image: '/api/placeholder/800/600',
    link: '#',
    github: '#',
  },
  {
    title: 'Analytics Dashboard',
    description: 'Real-time data visualization with interactive charts.',
    tags: ['Next.js', 'D3.js', 'PostgreSQL'],
    image: '/api/placeholder/800/600',
    link: '#',
    github: '#',
  },
];

export function FeaturedProjects() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="py-32 px-4 md:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-zinc-100 tracking-tighter mb-4">
            Featured Projects
          </h2>
          <p className="text-zinc-500 text-lg">
            Selected works showcasing creativity and technical excellence
          </p>
        </motion.div>

        <div className="space-y-24">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="group relative"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
            >
              <div className="grid md:grid-cols-2 gap-8 items-center">
                {/* Image */}
                <motion.div
                  className="relative aspect-video rounded-lg overflow-hidden bg-zinc-900 border border-white/10"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.4 }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-zinc-800 to-zinc-900 flex items-center justify-center">
                    <span className="text-zinc-600 text-sm">Project Image</span>
                  </div>
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: hoveredIndex === index ? 1 : 0 }}
                  />
                </motion.div>

                {/* Content */}
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-2xl md:text-3xl font-bold text-zinc-100 mb-2">
                        {project.title}
                      </h3>
                      <p className="text-zinc-500 leading-relaxed">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-xs bg-zinc-900/50 border border-white/10 rounded-full text-zinc-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-4 pt-4">
                    {project.link && (
                      <motion.a
                        href={project.link}
                        className="flex items-center gap-2 px-4 py-2 bg-zinc-900/50 border border-white/10 rounded-lg text-zinc-400 hover:text-zinc-100 transition-colors"
                        whileHover={{ scale: 1.05, borderColor: 'rgba(255, 255, 255, 0.2)' }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span className="text-sm">View Project</span>
                      </motion.a>
                    )}
                    {project.github && (
                      <motion.a
                        href={project.github}
                        className="flex items-center gap-2 px-4 py-2 bg-zinc-900/50 border border-white/10 rounded-lg text-zinc-400 hover:text-zinc-100 transition-colors"
                        whileHover={{ scale: 1.05, borderColor: 'rgba(255, 255, 255, 0.2)' }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Github className="w-4 h-4" />
                        <span className="text-sm">Code</span>
                      </motion.a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}


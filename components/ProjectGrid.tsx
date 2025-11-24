'use client';

import { motion } from 'framer-motion';
import { ProjectCard } from './ProjectCard';

interface Project {
  title: string;
  description: string;
  category: string;
  span?: {
    row?: number;
    col?: number;
  };
}

const projects: Project[] = [
  {
    title: 'E-Commerce Platform',
    description: 'A modern e-commerce solution with real-time inventory management and seamless checkout experience.',
    category: 'Web App',
    span: { row: 2, col: 1 },
  },
  {
    title: 'Design System',
    description: 'Comprehensive design system built for scalability and consistency across products.',
    category: 'Design',
    span: { row: 1, col: 2 },
  },
  {
    title: 'Mobile Banking',
    description: 'Secure and intuitive mobile banking application with biometric authentication.',
    category: 'Mobile',
    span: { row: 1, col: 1 },
  },
  {
    title: 'Analytics Dashboard',
    description: 'Real-time data visualization platform with interactive charts and custom reports.',
    category: 'Web App',
    span: { row: 1, col: 1 },
  },
  {
    title: 'Brand Identity',
    description: 'Complete brand identity design including logo, typography, and visual guidelines.',
    category: 'Branding',
    span: { row: 1, col: 2 },
  },
  {
    title: 'AI Assistant',
    description: 'Intelligent virtual assistant powered by machine learning for personalized user interactions.',
    category: 'AI/ML',
    span: { row: 2, col: 1 },
  },
];

export function ProjectGrid() {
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
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-zinc-100 tracking-tighter mb-4">
            Selected Work
          </h2>
          <p className="text-zinc-500 text-lg md:text-xl">
            A collection of projects that showcase creativity and technical excellence
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-fr">
          {projects.map((project, index) => (
            <ProjectCard
              key={index}
              title={project.title}
              description={project.description}
              category={project.category}
              span={project.span}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}


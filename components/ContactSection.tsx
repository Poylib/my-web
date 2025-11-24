'use client';

import { motion } from 'framer-motion';
import { useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Mail, Github, Linkedin, Twitter } from 'lucide-react';

interface SocialLink {
  name: string;
  icon: React.ReactNode;
  href: string;
}

const socialLinks: SocialLink[] = [
  { name: 'Email', icon: <Mail className="w-5 h-5" />, href: 'mailto:hello@example.com' },
  { name: 'GitHub', icon: <Github className="w-5 h-5" />, href: 'https://github.com' },
  { name: 'LinkedIn', icon: <Linkedin className="w-5 h-5" />, href: 'https://linkedin.com' },
  { name: 'Twitter', icon: <Twitter className="w-5 h-5" />, href: 'https://twitter.com' },
];

export function ContactSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [50, 0, 0, -50]);

  return (
    <motion.section
      ref={ref}
      id="contact"
      className="py-32 px-4 md:px-8 lg:px-16 min-h-screen flex items-center"
      style={{ opacity, y }}
    >
      <div className="max-w-4xl mx-auto w-full text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-zinc-100 tracking-tighter mb-8">
            Let's Connect
          </h2>
          <p className="text-zinc-500 text-lg md:text-xl mb-12 max-w-2xl mx-auto">
            Interested in working together? Feel free to reach out. I'm always open to
            discussing new projects, creative ideas, or opportunities.
          </p>

          <div className="flex flex-wrap justify-center gap-6">
            {socialLinks.map((link, index) => (
              <motion.a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 px-6 py-4 bg-surface border border-white/5 rounded-xl text-zinc-400 hover:text-zinc-100 transition-colors"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, borderColor: 'rgba(255, 255, 255, 0.1)' }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="group-hover:scale-110 transition-transform">{link.icon}</span>
                <span className="text-sm font-medium">{link.name}</span>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}


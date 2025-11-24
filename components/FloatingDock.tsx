'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, Briefcase, User, Mail } from 'lucide-react';

interface DockItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  href: string;
}

const dockItems: DockItem[] = [
  { id: 'home', label: 'Home', icon: <Home className="w-5 h-5" />, href: '#home' },
  { id: 'work', label: 'Work', icon: <Briefcase className="w-5 h-5" />, href: '#work' },
  { id: 'about', label: 'About', icon: <User className="w-5 h-5" />, href: '#about' },
  { id: 'contact', label: 'Contact', icon: <Mail className="w-5 h-5" />, href: '#contact' },
];

export function FloatingDock() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const lenis = (window as any).lenis;
      if (lenis) {
        lenis.scrollTo(element, { offset: -80, duration: 1.5 });
      } else {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <motion.nav
      className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.5 }}
    >
      <div className="flex items-center gap-2 px-4 py-3 bg-surface/80 backdrop-blur-xl border border-white/5 rounded-full shadow-2xl">
        {dockItems.map((item) => (
          <motion.a
            key={item.id}
            href={item.href}
            onClick={(e) => handleClick(e, item.href)}
            className="relative flex items-center justify-center w-12 h-12 rounded-full text-zinc-400 hover:text-zinc-100 transition-colors"
            onHoverStart={() => setHoveredId(item.id)}
            onHoverEnd={() => setHoveredId(null)}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.95 }}
          >
            {/* Magnification Effect */}
            <AnimatePresence>
              {hoveredId === item.id && (
                <motion.div
                  className="absolute inset-0 bg-white/10 rounded-full"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1.2, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                />
              )}
            </AnimatePresence>

            {/* Icon */}
            <span className="relative z-10">{item.icon}</span>

            {/* Tooltip */}
            <AnimatePresence>
              {hoveredId === item.id && (
                <motion.div
                  className="absolute bottom-full mb-2 px-3 py-1 bg-surface border border-white/5 rounded-lg text-xs text-zinc-100 whitespace-nowrap"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  {item.label}
                  <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-white/5" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.a>
        ))}
      </div>
    </motion.nav>
  );
}


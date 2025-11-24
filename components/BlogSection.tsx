'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import { blogPosts, type BlogPost } from '@/lib/blogPosts';

function BlogCard({ post, index }: { post: BlogPost; index: number }) {
  const formattedDate = new Date(post.date).toISOString();
  const displayDate = new Date(post.date).toLocaleDateString('ko-KR', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  return (
    <motion.article
      className="flex-shrink-0 w-[400px] md:w-[500px] lg:w-[600px] h-full"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      itemScope
      itemType="https://schema.org/BlogPosting"
    >
      <motion.a
        href={`/blog/${post.slug}`}
        className="group block h-full bg-zinc-900/50 backdrop-blur-sm border border-white/10 rounded-lg overflow-hidden hover:border-white/20 transition-colors"
        whileHover={{ y: -8 }}
        transition={{ duration: 0.3 }}
        aria-label={`${post.title} 읽기`}
        itemProp="url"
      >
        {/* Image Placeholder */}
        <div className="relative h-64 bg-gradient-to-br from-zinc-800 via-zinc-900 to-zinc-800 overflow-hidden" itemProp="image">
          {post.image ? (
            <img 
              src={post.image} 
              alt={`${post.title} 썸네일 이미지`}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-zinc-600 text-sm">Blog Image</span>
            </div>
          )}
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          
          {/* Category Badge */}
          <div className="absolute top-4 left-4">
            <span 
              className="px-3 py-1 text-xs bg-zinc-900/80 backdrop-blur-sm border border-white/10 rounded-full text-zinc-300"
              itemProp="articleSection"
            >
              {post.category}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 md:p-8 space-y-4">
          <h3 
            className="text-2xl md:text-3xl font-bold text-zinc-100 group-hover:text-white transition-colors line-clamp-2"
            itemProp="headline"
          >
            {post.title}
          </h3>
          
          <p 
            className="text-zinc-400 leading-relaxed line-clamp-3"
            itemProp="description"
          >
            {post.excerpt}
          </p>

          {/* Meta Info */}
          <div className="flex items-center gap-6 pt-4 border-t border-white/10">
            <time 
              className="flex items-center gap-2 text-zinc-500 text-sm"
              dateTime={formattedDate}
              itemProp="datePublished"
            >
              <Calendar className="w-4 h-4" aria-hidden="true" />
              <span>{displayDate}</span>
            </time>
            <div className="flex items-center gap-2 text-zinc-500 text-sm" itemProp="timeRequired">
              <Clock className="w-4 h-4" aria-hidden="true" />
              <span>{post.readTime} read</span>
            </div>
          </div>

          {/* Author Info (for schema) */}
          <div itemProp="author" itemScope itemType="https://schema.org/Person" className="hidden">
            <span itemProp="name">Creative Developer</span>
          </div>

          {/* Read More */}
          <div className="flex items-center gap-2 text-zinc-400 group-hover:text-zinc-100 transition-colors pt-2">
            <span className="text-sm font-medium">Read Article</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
          </div>
        </div>
      </motion.a>
    </motion.article>
  );
}

export function BlogSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // Calculate the total width needed for horizontal scroll
  // Each card is ~500px + gap (24px) = ~524px
  // We want to scroll from first card to last card
  const cardWidth = 500; // base width
  const gap = 24;
  const totalWidth = (cardWidth + gap) * (blogPosts.length - 1);

  // Sticky positioning - section sticks when entering viewport
  const sticky = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [100, 0, 0, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0, 1, 1, 0]);

  // Horizontal scroll - starts when section becomes sticky
  const x = useTransform(
    scrollYProgress,
    [0.15, 0.85],
    ['0%', `-${totalWidth}px`]
  );

  return (
    <section 
      ref={containerRef} 
      className="relative py-32 overflow-hidden"
      aria-labelledby="blog-section-title"
    >
      {/* Sticky Container */}
      <motion.div
        className="sticky top-0 h-screen flex flex-col justify-center"
        style={{ y: sticky, opacity }}
      >
        <div className="px-4 md:px-8 lg:px-16 mb-8">
          <div className="max-w-7xl mx-auto">
            <motion.header
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 
                id="blog-section-title"
                className="text-4xl md:text-5xl lg:text-6xl font-bold text-zinc-100 tracking-tighter mb-4"
              >
                The Deep Dive
              </h2>
              <p className="text-zinc-500 text-lg">
                Insights, tutorials, and thoughts on modern web development
              </p>
            </motion.header>
          </div>
        </div>

        {/* Horizontal Scroll Container */}
        <div className="overflow-hidden" role="list">
          <motion.div
            className="flex gap-6 px-4 md:px-8 lg:px-16 will-change-transform"
            style={{ x }}
          >
            {blogPosts.map((post, index) => (
              <BlogCard key={post.id} post={post} index={index} />
            ))}
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <span className="text-xs text-zinc-500 uppercase tracking-wider">Scroll horizontally</span>
          <motion.div
            className="flex gap-2"
            animate={{ x: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <div className="w-1.5 h-1.5 rounded-full bg-zinc-500" />
            <div className="w-1.5 h-1.5 rounded-full bg-zinc-500" />
            <div className="w-1.5 h-1.5 rounded-full bg-zinc-500" />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Spacer for scroll */}
      <div className="h-[300vh]" />
    </section>
  );
}


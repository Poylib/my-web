export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  image?: string;
  slug: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Building Modern Web Apps with Next.js 15',
    excerpt: 'Exploring the latest features and best practices for building scalable applications with Next.js 15 App Router.',
    date: '2024-01-15',
    readTime: '8 min',
    category: 'Development',
    slug: 'nextjs-15-modern-web-apps',
  },
  {
    id: '2',
    title: 'The Art of Micro-interactions',
    excerpt: 'How subtle animations and interactions can transform user experience and create memorable digital products.',
    date: '2024-01-10',
    readTime: '6 min',
    category: 'Design',
    slug: 'art-of-micro-interactions',
  },
  {
    id: '3',
    title: 'TypeScript Best Practices for 2024',
    excerpt: 'Advanced TypeScript patterns and techniques to write more maintainable and type-safe code.',
    date: '2024-01-05',
    readTime: '10 min',
    category: 'Development',
    slug: 'typescript-best-practices-2024',
  },
  {
    id: '4',
    title: 'Framer Motion: Beyond the Basics',
    excerpt: 'Deep dive into advanced Framer Motion techniques for creating stunning scroll-driven animations.',
    date: '2023-12-28',
    readTime: '12 min',
    category: 'Animation',
    slug: 'framer-motion-advanced',
  },
  {
    id: '5',
    title: 'Design Systems in Practice',
    excerpt: 'Building and maintaining design systems that scale across teams and products.',
    date: '2023-12-20',
    readTime: '9 min',
    category: 'Design',
    slug: 'design-systems-practice',
  },
  {
    id: '6',
    title: 'Performance Optimization Strategies',
    excerpt: 'Comprehensive guide to optimizing web performance from Core Web Vitals to advanced techniques.',
    date: '2023-12-15',
    readTime: '15 min',
    category: 'Development',
    slug: 'performance-optimization',
  },
];


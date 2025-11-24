import Script from 'next/script';
import type { BlogPost } from '@/lib/blogPosts';

interface StructuredDataProps {
  blogPosts?: BlogPost[];
}

export function StructuredData({ blogPosts = [] }: StructuredDataProps) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://yourdomain.com';

  // WebSite Schema
  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Creative Developer Portfolio',
    description: 'Next.js와 React를 활용한 모던 웹 개발 포트폴리오',
    url: siteUrl,
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${siteUrl}/search?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };

  // Person Schema (Author)
  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Creative Developer',
    jobTitle: 'Frontend Developer',
    description: 'Creative developer passionate about building beautiful, functional digital experiences.',
    url: siteUrl,
    sameAs: [
      // 소셜 미디어 링크 추가 가능
      // 'https://github.com/yourusername',
      // 'https://twitter.com/yourusername',
    ],
  };

  // Blog Schema
  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'Creative Developer Blog',
    description: 'Insights, tutorials, and thoughts on modern web development',
    url: `${siteUrl}/blog`,
    author: {
      '@type': 'Person',
      name: 'Creative Developer',
    },
    blogPost: Array.isArray(blogPosts) && blogPosts.length > 0
      ? blogPosts.map((post) => ({
          '@type': 'BlogPosting',
          headline: post.title,
          description: post.excerpt,
          datePublished: new Date(post.date).toISOString(),
          author: {
            '@type': 'Person',
            name: 'Creative Developer',
          },
          url: `${siteUrl}/blog/${post.slug}`,
          articleSection: post.category,
          timeRequired: post.readTime,
        }))
      : [],
  };

  // BreadcrumbList Schema
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: siteUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Blog',
        item: `${siteUrl}/blog`,
      },
    ],
  };

  return (
    <>
      <Script
        id="website-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <Script
        id="person-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <Script
        id="blog-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />
      <Script
        id="breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
    </>
  );
}


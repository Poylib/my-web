import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://yourdomain.com';

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
    },
    // 개별 블로그 포스트는 동적으로 생성 가능
    // {
    //   url: `${baseUrl}/blog/${post.slug}`,
    //   lastModified: new Date(post.date),
    //   changeFrequency: 'monthly',
    //   priority: 0.8,
    // },
  ];
}


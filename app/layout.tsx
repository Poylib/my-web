import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { SmoothScroll } from '@/components/SmoothScroll';
import { NoiseOverlay } from '@/components/NoiseOverlay';
import { StructuredData } from '@/components/StructuredData';
import { blogPosts } from '@/lib/blogPosts';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Creative Developer Portfolio | 프론트엔드 개발자',
    template: '%s | Creative Developer Portfolio',
  },
  description: 'Next.js와 React를 활용한 모던 웹 개발 포트폴리오. 프론트엔드 개발, 웹 애니메이션, UI/UX 디자인에 대한 인사이트와 프로젝트를 공유합니다.',
  keywords: [
    '프론트엔드 개발자',
    'Next.js',
    'React',
    'TypeScript',
    '웹 개발',
    '포트폴리오',
    '블로그',
    'Framer Motion',
    '웹 디자인',
    'UI/UX',
  ],
  authors: [{ name: 'Creative Developer' }],
  creator: 'Creative Developer',
  publisher: 'Creative Developer',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://yourdomain.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'ko_KR',
    url: '/',
    title: 'Creative Developer Portfolio | 프론트엔드 개발자',
    description: 'Next.js와 React를 활용한 모던 웹 개발 포트폴리오. 프론트엔드 개발, 웹 애니메이션, UI/UX 디자인에 대한 인사이트와 프로젝트를 공유합니다.',
    siteName: 'Creative Developer Portfolio',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Creative Developer Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Creative Developer Portfolio | 프론트엔드 개발자',
    description: 'Next.js와 React를 활용한 모던 웹 개발 포트폴리오',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    // Google Search Console verification code (if needed)
    // google: 'your-google-verification-code',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="scroll-smooth">
      <body className={`${inter.variable} antialiased`}>
        <StructuredData blogPosts={blogPosts} />
        <SmoothScroll />
        <NoiseOverlay />
        {children}
      </body>
    </html>
  );
}


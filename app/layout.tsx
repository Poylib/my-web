import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

// Font Setup - Using Google Fonts for reliability
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

// Space Grotesk as a similar alternative to Clash Display
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "NEXUS | Creative Frontend Developer",
  description:
    "A high-fidelity, digital brutalist portfolio featuring kinetic typography, smooth scrolling, and interactive WebGL-style effects.",
  keywords: [
    "Frontend Developer",
    "Creative Developer",
    "React",
    "Next.js",
    "Portfolio",
    "Web Design",
    "UI/UX",
  ],
  authors: [{ name: "NEXUS" }],
  creator: "NEXUS",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://nexus.dev",
    title: "NEXUS | Creative Frontend Developer",
    description:
      "A high-fidelity, digital brutalist portfolio featuring kinetic typography and interactive effects.",
    siteName: "NEXUS Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "NEXUS | Creative Frontend Developer",
    description: "Digital Brutalism meets Kinetic Elegance",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="bg-canvas text-text-primary antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

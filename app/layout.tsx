import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Muhammad Muzammil Tahir - Dynamic Developer & CS Graduate',
  description: 'Computer Science graduate (CGPA 3.94) and Dynamic Developer at WeSolvd. Expertise across any stack and platform — React, Python, AI agents, Shopify, WordPress, and modern web technologies.',
  keywords: 'Muhammad Muzammil Tahir, Dynamic Developer, Full-Stack Developer, Computer Science, React, Python, Next.js, AI Agents, Shopify, WordPress, Portfolio, CV',
  authors: [{ name: 'Muhammad Muzammil Tahir' }],
  creator: 'Muhammad Muzammil Tahir',
  openGraph: {
    title: 'Muhammad Muzammil Tahir - Dynamic Developer & CS Graduate',
    description: 'Computer Science graduate and Dynamic Developer at WeSolvd. Building across any stack and platform.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Muhammad Muzammil Tahir - Dynamic Developer & CS Graduate',
    description: 'Computer Science graduate and Dynamic Developer at WeSolvd. Building across any stack and platform.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className} suppressHydrationWarning>{children}</body>
    </html>
  );
}
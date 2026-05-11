import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'HookGenAI — First 2 Seconds. Generated.',
  description: 'AI-powered hook generator for YouTube Shorts and TikTok. Get 20 scroll-stopping hook options scored for watch-through rate.',
  keywords: 'YouTube Shorts, TikTok, hook generator, video hooks, short form video, AI tools, content creation',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
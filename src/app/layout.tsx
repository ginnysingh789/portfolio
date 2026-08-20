import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { ViewTransitions } from 'next-view-transitions';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Gurpreet Singh | Software Development Engineer',
  description:
    'Portfolio of Gurpreet Singh - Computer Science graduate and SDE Intern specializing in backend architecture, DevOps orchestration, and cloud infrastructure optimization.',
  keywords: [
    'Gurpreet Singh',
    'Software Engineer',
    'SDE Intern',
    'DevOps',
    'Backend Engineer',
    'Cloud Infrastructure',
    'Bengaluru',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ViewTransitions>
      <html lang="en" className="bg-white dark:bg-zinc-900">
        <body className={inter.className}>
          <main className="bg-white dark:border-zinc-800 border-zinc-200 border-2 dark:bg-zinc-900 min-h-screen max-w-2xl mx-auto my-1 px-4 py-6">
            {children}
            <SpeedInsights />
            <Analytics />
          </main>
        </body>
      </html>
    </ViewTransitions>
  );
}

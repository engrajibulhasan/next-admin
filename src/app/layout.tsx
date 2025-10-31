import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { RootLayoutContent } from '@/components/layout';

import '../assets/styles/globals.css';

export const metadata: Metadata = {
  title: 'Fabign Dashboard',
  description: 'Admin dashboard for Fabign application',
};

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        suppressHydrationWarning={true}
      >
        <RootLayoutContent children={children} />
      </body>
    </html>
  );
}

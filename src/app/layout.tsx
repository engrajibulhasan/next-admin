import { RootLayoutContent } from '@/components/layout';
import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';

import '../assets/styles/globals.css';

export const metadata: Metadata = {
  title: 'RMS Admin ',
  description: 'RMS Admin Panel',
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

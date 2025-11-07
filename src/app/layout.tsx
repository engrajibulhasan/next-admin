import { RootLayoutContent } from '@/components/layout';
import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';

import { ThemeDebug } from '@/components/theme-debug';
import { ThemeProvider } from '@/components/theme-provider';
import { ThemeSync } from '@/components/theme-sync';
import '../assets/styles/globals.css';

export const metadata: Metadata = {
  title: 'yaana Dashboard',
  description: 'Admin dashboard for yaana application',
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
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        suppressHydrationWarning={true}
      >
        <ThemeProvider>
          <ThemeSync />
          <RootLayoutContent children={children} />
          <ThemeDebug />
        </ThemeProvider>
      </body>
    </html>
  );
}

// components/theme-provider.tsx
'use client';

import { ThemeProvider as NextThemesProvider } from 'next-themes';
import * as React from 'react';

export type Theme =
  | 'light'
  | 'dark'
  | 'system'
  | 'light-blue'
  | 'dark-blue'
  | 'light-green'
  | 'dark-green'
  | 'light-purple'
  | 'dark-purple'
  | 'light-orange'
  | 'dark-orange'
  | 'light-rose'
  | 'dark-rose'
  | 'light-slate'
  | 'dark-slate';

export function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false} // Disable system for now to simplify
      disableTransitionOnChange={false}
      storageKey="dashboard-theme"
      themes={[
        'light',
        'dark',
        'light-blue',
        'dark-blue',
        'light-green',
        'dark-green',
        'light-purple',
        'dark-purple',
        'light-orange',
        'dark-orange',
        'light-rose',
        'dark-rose',
        'light-slate',
        'dark-slate',
      ]}
      {...props}
    >
      {children}
    </NextThemesProvider>
  );
}

// components/theme-sync.tsx
'use client';

import { useTheme } from 'next-themes';
import { useEffect } from 'react';

export function ThemeSync() {
  const { theme, resolvedTheme } = useTheme();

  useEffect(() => {
    if (theme && typeof window !== 'undefined') {
      const html = document.documentElement;

      // Remove all theme classes
      html.classList.remove(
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
        'dark-slate'
      );

      // Add the current theme class
      if (theme === 'system') {
        html.classList.add(resolvedTheme || 'dark');
      } else {
        html.classList.add(theme);
      }

      console.log('🔄 ThemeSync:', { theme, resolvedTheme, htmlClass: html.className });
    }
  }, [theme, resolvedTheme]);

  return null;
}

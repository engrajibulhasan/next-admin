// components/theme-debug.tsx
'use client';

import { useThemeConfig } from '@/hooks/use-theme-config';
import { useEffect } from 'react';

export function ThemeDebug() {
  const { theme, resolvedTheme, mounted } = useThemeConfig();

  useEffect(() => {
    if (mounted) {
      console.log('🌙 Theme Debug:', {
        theme,
        resolvedTheme,
        htmlClass: document.documentElement.className,
        mounted,
      });
    }
  }, [theme, resolvedTheme, mounted]);

  if (!mounted) {
    return null;
  }

  if (process.env.NODE_ENV === 'development') {
    return (
      <div className="fixed bottom-4 right-4 bg-background border p-2 text-xs z-50">
        <div>Theme: {theme}</div>
        <div>Resolved: {resolvedTheme}</div>
        <div>HTML Classes: {document.documentElement.className}</div>
      </div>
    );
  }

  return null;
}

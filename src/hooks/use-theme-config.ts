// hooks/use-theme-config.ts
'use client';

import { Theme } from '@/components/theme-provider';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

export interface ThemeConfig {
  name: Theme;
  label: string;
  icon: string;
  mode: 'light' | 'dark' | 'system';
  color?: 'blue' | 'green' | 'purple' | 'orange' | 'rose' | 'slate';
}

export const themeConfigs: ThemeConfig[] = [
  // Basic themes
  { name: 'light', label: 'Light', icon: '☀️', mode: 'light' },
  { name: 'dark', label: 'Dark', icon: '🌙', mode: 'dark' },
  { name: 'system', label: 'System', icon: '💻', mode: 'system' },

  // Color themes - Light
  { name: 'light-blue', label: 'Light Blue', icon: '🔵', mode: 'light', color: 'blue' },
  { name: 'light-green', label: 'Light Green', icon: '🟢', mode: 'light', color: 'green' },
  { name: 'light-purple', label: 'Light Purple', icon: '🟣', mode: 'light', color: 'purple' },
  { name: 'light-orange', label: 'Light Orange', icon: '🟠', mode: 'light', color: 'orange' },
  { name: 'light-rose', label: 'Light Rose', icon: '🔴', mode: 'light', color: 'rose' },
  { name: 'light-slate', label: 'Light Slate', icon: '⚫', mode: 'light', color: 'slate' },

  // Color themes - Dark
  { name: 'dark-blue', label: 'Dark Blue', icon: '🔵', mode: 'dark', color: 'blue' },
  { name: 'dark-green', label: 'Dark Green', icon: '🟢', mode: 'dark', color: 'green' },
  { name: 'dark-purple', label: 'Dark Purple', icon: '🟣', mode: 'dark', color: 'purple' },
  { name: 'dark-orange', label: 'Dark Orange', icon: '🟠', mode: 'dark', color: 'orange' },
  { name: 'dark-rose', label: 'Dark Rose', icon: '🔴', mode: 'dark', color: 'rose' },
  { name: 'dark-slate', label: 'Dark Slate', icon: '⚫', mode: 'dark', color: 'slate' },
];

export function useThemeConfig() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const currentTheme = theme as Theme;
  const currentConfig = themeConfigs.find((t) => t.name === currentTheme) || themeConfigs[1]; // Default to dark

  // Set a specific theme directly
  const setThemeDirectly = (themeName: Theme) => {
    if (!mounted) return;
    setTheme(themeName);
  };

  // Set color while preserving current mode
  const setColor = (color: string) => {
    if (!mounted) return;

    const currentMode = currentConfig.mode;
    if (currentMode === 'system') {
      // For system mode, use resolved theme
      const effectiveMode = resolvedTheme === 'dark' ? 'dark' : 'light';
      setTheme(`${effectiveMode}-${color}`);
    } else {
      setTheme(`${currentMode}-${color}`);
    }
  };

  // Set mode while preserving current color
  const setMode = (mode: 'light' | 'dark' | 'system') => {
    if (!mounted) return;

    const currentColor = currentConfig.color;
    if (currentColor) {
      setTheme(`${mode}-${currentColor}`);
    } else {
      setTheme(mode);
    }
  };

  return {
    theme: currentTheme,
    resolvedTheme: resolvedTheme as Theme,
    currentConfig,
    setTheme: setThemeDirectly,
    setColor,
    setMode,
    themes: themeConfigs,
    mounted,
  };
}

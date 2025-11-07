// components/theme-switcher.tsx
'use client';

import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useThemeConfig } from '@/hooks/use-theme-config';
import { Check, Palette } from 'lucide-react';

export function ThemeSwitcher() {
  const { theme, setTheme, themes, mounted } = useThemeConfig();

  if (!mounted) {
    return (
      <Button variant="outline" size="icon">
        <Palette className="h-[1.2rem] w-[1.2rem]" />
      </Button>
    );
  }

  // Group themes by type
  const basicThemes = themes.filter((t) => !t.color);
  const lightColorThemes = themes.filter((t) => t.mode === 'light' && t.color);
  const darkColorThemes = themes.filter((t) => t.mode === 'dark' && t.color);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon">
          <Palette className="h-[1.2rem] w-[1.2rem]" />
          <span className="sr-only">Theme settings</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        {/* Basic Themes */}
        <DropdownMenuLabel>Mode</DropdownMenuLabel>
        {basicThemes.map((themeItem) => (
          <DropdownMenuItem
            key={themeItem.name}
            onClick={() => setTheme(themeItem.name)}
            className="flex items-center justify-between"
          >
            <div className="flex items-center gap-2">
              <span>{themeItem.icon}</span>
              <span>{themeItem.label}</span>
            </div>
            {theme === themeItem.name && <Check className="h-4 w-4" />}
          </DropdownMenuItem>
        ))}

        <DropdownMenuSeparator />

        {/* Light Color Themes */}
        <DropdownMenuLabel>Light Colors</DropdownMenuLabel>
        {lightColorThemes.map((themeItem) => (
          <DropdownMenuItem
            key={themeItem.name}
            onClick={() => setTheme(themeItem.name)}
            className="flex items-center justify-between"
          >
            <div className="flex items-center gap-2">
              <span>{themeItem.icon}</span>
              <span className="capitalize">{themeItem.color}</span>
            </div>
            {theme === themeItem.name && <Check className="h-4 w-4" />}
          </DropdownMenuItem>
        ))}

        <DropdownMenuSeparator />

        {/* Dark Color Themes */}
        <DropdownMenuLabel>Dark Colors</DropdownMenuLabel>
        {darkColorThemes.map((themeItem) => (
          <DropdownMenuItem
            key={themeItem.name}
            onClick={() => setTheme(themeItem.name)}
            className="flex items-center justify-between"
          >
            <div className="flex items-center gap-2">
              <span>{themeItem.icon}</span>
              <span className="capitalize">{themeItem.color}</span>
            </div>
            {theme === themeItem.name && <Check className="h-4 w-4" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

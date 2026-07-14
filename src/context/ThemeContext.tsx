'use client';

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { clubThemes, defaultTheme, getThemeCSSVariables, type ClubTheme } from '@/lib/themes';

interface ThemeContextType {
  theme: ClubTheme;
  setTheme: (slug: string) => void;
  themeSlug: string;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: defaultTheme,
  setTheme: () => {},
  themeSlug: 'barcelona',
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [themeSlug, setThemeSlug] = useState('barcelona');
  const theme = clubThemes[themeSlug] || defaultTheme;

  const setTheme = useCallback((slug: string) => {
    if (clubThemes[slug]) {
      setThemeSlug(slug);
    }
  }, []);

  useEffect(() => {
    const vars = getThemeCSSVariables(theme);
    const root = document.documentElement;
    Object.entries(vars).forEach(([key, value]) => {
      root.style.setProperty(key, value);
    });
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, themeSlug }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}

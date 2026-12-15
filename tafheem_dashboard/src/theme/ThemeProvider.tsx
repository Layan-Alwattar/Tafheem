'use client';

import { createContext, useContext } from 'react';
import { DEFAULT_THEME, type Theme } from './config';

const ThemeContext = createContext<Theme>(DEFAULT_THEME);

export function ThemeProvider({ theme, children }: { theme: Theme; children: React.ReactNode }) {
  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
}

/** For Client Components: const theme = useTheme(); // 'light' | 'dark' */
export function useTheme(): Theme {
  return useContext(ThemeContext);
}

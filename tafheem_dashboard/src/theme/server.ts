import 'server-only';
import { cache } from 'react';
import { cookies } from 'next/headers';
import { DEFAULT_THEME, THEME_COOKIE, isTheme, type Theme } from './config';

export const getTheme = cache(async (): Promise<Theme> => {
  const value = (await cookies()).get(THEME_COOKIE)?.value;
  return isTheme(value) ? value : DEFAULT_THEME;
});

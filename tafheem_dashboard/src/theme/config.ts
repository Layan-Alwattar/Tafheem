export const themes = ['light', 'dark'] as const;
export type Theme = (typeof themes)[number];

export const DEFAULT_THEME: Theme = 'light';
export const THEME_COOKIE = 'theme';

export function isTheme(value: unknown): value is Theme {
  return typeof value === 'string' && (themes as readonly string[]).includes(value);
}
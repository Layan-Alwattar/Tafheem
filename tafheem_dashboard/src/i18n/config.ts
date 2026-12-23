export const locales = ['en', 'ar'] as const;
export type Locale = (typeof locales)[number];

export const DEFAULT_LOCALE: Locale = 'en';
export const LOCALE_COOKIE = 'locale';
/** Set by middleware on pages whose language is decided by the URL (the surah reader). */
export const LOCALE_HEADER = 'x-locale';

/**
 * Pages whose language comes from the URL, not the cookie:
 *   /quran-reader/2     -> English
 *   /ar/quran-reader/2  -> Arabic
 * Returns null for every other path (those keep following the cookie).
 */
export function urlLocale(pathname: string): Locale | null {
  if (/^\/ar\/quran-reader\/\d+(?:\/|$)/.test(pathname)) return 'ar';
  if (/^\/quran-reader\/\d+(?:\/|$)/.test(pathname)) return 'en';
  return null;
}

/** The same page in the other language, or null when this page isn't URL-localized. */
export function pathForLocale(pathname: string, target: Locale): string | null {
  const current = urlLocale(pathname);
  if (!current) return null;
  if (current === target) return pathname;
  return target === 'ar' ? `/ar${pathname}` : pathname.replace(/^\/ar/, '');
}

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (locales as readonly string[]).includes(value);
}

export function dirOf(locale: Locale): 'ltr' | 'rtl' {
  return locale === 'ar' ? 'rtl' : 'ltr';
}

/** "Assalamu alaikum, {name}" + { name: 'Zayd' } -> "Assalamu alaikum, Zayd" */
export function format(template: string, vars: Record<string, string | number> = {}): string {
  return template.replace(/\{(\w+)\}/g, (_, key) => String(vars[key] ?? `{${key}}`));
}

/** Arabic-Indic digits (٠ ١٢ ٣) in Arabic, Western digits in English. */
export function formatNumber(value: number, locale: Locale): string {
  return new Intl.NumberFormat(locale === 'ar' ? 'ar-EG' : 'en-US').format(value);
}
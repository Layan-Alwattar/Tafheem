'use client';

import { createContext, useContext, useMemo } from 'react';
import { dirOf, format, formatNumber, type Locale } from './config';
import type { Dictionary } from './dictionaries';

type I18nValue = {
  locale: Locale;
  dir: 'ltr' | 'rtl';
  t: Dictionary;
  format: typeof format;
  formatNumber: (value: number) => string;
};

const I18nContext = createContext<I18nValue | null>(null);

export function I18nProvider({
  locale,
  dictionary,
  children,
}: {
  locale: Locale;
  dictionary: Dictionary;
  children: React.ReactNode;
}) {
  const value = useMemo<I18nValue>(
    () => ({
      locale,
      dir: dirOf(locale),
      t: dictionary,
      format,
      formatNumber: (n) => formatNumber(n, locale),
    }),
    [locale, dictionary],
  );
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

/** For Client Components: const { t, locale } = useI18n(); */
export function useI18n(): I18nValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used inside <I18nProvider>');
  return ctx;
}

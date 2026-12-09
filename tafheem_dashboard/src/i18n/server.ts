import 'server-only';
import { cache } from 'react';
import { cookies } from 'next/headers';
import { DEFAULT_LOCALE, LOCALE_COOKIE, dirOf, isLocale, type Locale } from './config';
import { dictionaries } from './dictionaries';

export const getLocale = cache(async (): Promise<Locale> => {
  const value = (await cookies()).get(LOCALE_COOKIE)?.value;
  return isLocale(value) ? value : DEFAULT_LOCALE;
});

/** For Server Components: const { t, locale } = await getI18n(); */
export async function getI18n() {
  const locale = await getLocale();
  return { locale, dir: dirOf(locale), t: dictionaries[locale] };
}

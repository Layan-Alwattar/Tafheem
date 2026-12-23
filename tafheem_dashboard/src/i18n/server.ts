import 'server-only';
import { cache } from 'react';
import { cookies, headers } from 'next/headers';
import { DEFAULT_LOCALE, LOCALE_COOKIE, LOCALE_HEADER, dirOf, isLocale, type Locale } from './config';
import { dictionaries } from './dictionaries';

export const getLocale = cache(async (): Promise<Locale> => {
  // Pages whose language is in the URL (/ar/quran-reader/2): middleware passes it along in a header.
  const fromUrl = (await headers()).get(LOCALE_HEADER);
  if (isLocale(fromUrl)) return fromUrl;

  const value = (await cookies()).get(LOCALE_COOKIE)?.value;
  return isLocale(value) ? value : DEFAULT_LOCALE;
});

/** For Server Components: const { t, locale } = await getI18n(); */
export async function getI18n() {
  const locale = await getLocale();
  return { locale, dir: dirOf(locale), t: dictionaries[locale] };
}

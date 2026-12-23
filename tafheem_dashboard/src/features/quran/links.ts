import type { Locale } from '@/i18n/config';

/**
 * One place to change where "open in the reader" points.
 * Adjust these if your reader routes change.
 */
export const QURAN_HOME_HREF = '/quran-reader';

/** Arabic lives under /ar, English stays unprefixed: /quran-reader/2#ayah-255 vs /ar/quran-reader/2#ayah-255 */
export function readerHref(surah: number, ayah: number | undefined, locale: Locale): string {
  return `${locale === 'ar' ? '/ar' : ''}${QURAN_HOME_HREF}/${surah}${ayah ? `#ayah-${ayah}` : ''}`;
}

/** Where the reflection editor opens for a verse. Adjust to your editor route. */
export function reflectHref(verseKey: string): string {
  return `/reflect/new?verse=${encodeURIComponent(verseKey)}`;
}

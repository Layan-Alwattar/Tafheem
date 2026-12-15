/**
 * One place to change where "open in the reader" points.
 * Adjust this if your reader route is not /quran/[surah].
 */
export function readerHref(surah: number, ayah?: number): string {
  return `/quran-reader/${surah}${ayah ? `#ayah-${ayah}` : ''}`;
}

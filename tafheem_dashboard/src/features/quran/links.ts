/**
 * One place to change where "open in the reader" points.
 * Adjust these if your reader routes change.
 */
export const QURAN_HOME_HREF = '/quran-reader';

export function readerHref(surah: number, ayah?: number): string {
  return `${QURAN_HOME_HREF}/${surah}${ayah ? `#ayah-${ayah}` : ''}`;
}

import { isValidVerse } from '@/data/surahs';
import { JUZ_LIST, QURAN_SURAHS, type Juz, type QuranSurah } from '@/data/quran';
import type { Locale } from '@/i18n/config';
import { readerHref } from './links';

/** Lowercase, strip diacritics, apostrophes and hyphens: "Ṭā-Hā" -> "taha" */
export function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/['’‘ʿʾʻ-]/g, '');
}

export function filterSurahs(query: string): QuranSurah[] {
  const raw = query.trim();
  const q = normalize(raw);
  if (!q) return QURAN_SURAHS;
  return QURAN_SURAHS.filter(
    (s) =>
      String(s.number) === q ||
      normalize(s.name).includes(q) ||
      normalize(s.meaning).includes(q) ||
      s.arabic.includes(raw),
  );
}

export function filterJuz(query: string): Juz[] {
  const raw = query.trim();
  const q = normalize(raw);
  if (!q) return JUZ_LIST;
  const surahName = (n: number) => QURAN_SURAHS[n - 1];
  return JUZ_LIST.filter((j) => {
    const a = surahName(j.start.surah);
    const b = surahName(j.end.surah);
    return (
      String(j.number).includes(q) ||
      normalize(a.name).includes(q) ||
      normalize(b.name).includes(q) ||
      a.arabic.includes(raw) ||
      b.arabic.includes(raw) ||
      j.arabic.includes(raw)
    );
  });
}

/** "2:255" jumps to that verse; otherwise the first matching surah. Null when there is nothing to open. */
export function resolveJump(query: string, locale: Locale): string | null {
  if (!query.trim()) return null;
  const m = query.trim().match(/^(\d{1,3})\s*[:.]\s*(\d{1,3})$/);
  if (m) {
    const surah = Number(m[1]);
    const ayah = Number(m[2]);
    if (isValidVerse(surah, ayah)) return readerHref(surah, ayah, locale);
  }
  const first = filterSurahs(query)[0];
  return first ? readerHref(first.number, undefined, locale) : null;
}

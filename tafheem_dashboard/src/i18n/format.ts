import { getSurah } from '@/data/surahs';
import { formatDate } from '@/lib/format';
import { formatVerseRef } from '@/lib/verse';
import { format, formatNumber, type Locale } from './config';
import type { Dictionary } from './dictionaries';

// English keeps using your existing helpers so nothing changes there.

export function localizedDate(locale: Locale, iso: string): string {
  if (locale === 'en') return formatDate(iso);
  return new Intl.DateTimeFormat('ar-EG-u-ca-gregory', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(iso));
}

export function localizedVerseRef(locale: Locale, surah: number, ayah: number): string {
  if (locale === 'en') return formatVerseRef(surah, ayah);
  const name = getSurah(surah)?.arabic ?? String(surah);
  return `سورة ${name} · ${formatNumber(surah, 'ar')}:${formatNumber(ayah, 'ar')}`;
}

export function localizedSurahName(locale: Locale, surah: number): string {
  const s = getSurah(surah);
  if (!s) return String(surah);
  return locale === 'ar' ? s.arabic : s.name;
}

/** "7 Ayahs" / "٧ آيات" / "١١ آية": Arabic uses the plural form for 3-10 and the singular form from 11 up. */
export function localizedAyahCount(locale: Locale, t: Dictionary, count: number): string {
  const few = locale === 'ar' && count >= 3 && count <= 10;
  return format(few ? t.quran.ayahsCountFew : t.quran.ayahsCount, { count: formatNumber(count, locale) });
}

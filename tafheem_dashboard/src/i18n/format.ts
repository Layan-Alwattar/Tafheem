import { getSurah } from '@/data/surahs';
import { formatDate } from '@/lib/format';
import { formatVerseRef } from '@/lib/verse';
import { formatNumber, type Locale } from './config';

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

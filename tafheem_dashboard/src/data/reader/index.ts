import { JUZ_LIST } from '../quran';
import { QURAN_SURAHS } from '../quran';
import {
  COMPARED_ENTRIES,
  MOCK_VERSES,
  REFLECTIONS,
  TRANSLATIONS,
  WORD_ENTRIES,
  WORD_EXTRAS,
} from './mock';
import type { ReaderReflection, ReaderVerse, ReaderWordEntry, ReaderWordExtra } from './types';

export * from './types';
export { COMPARED_ENTRIES, RECITERS } from './mock';

export const DEFAULT_TRANSLATOR = 'Saheeh International';
export const TRANSLATORS = Object.keys(TRANSLATIONS);

/** Verses for a surah, or null when the mock data doesn't include it yet. */
export function getSurahVerses(surah: number): ReaderVerse[] | null {
  return MOCK_VERSES[surah] ?? null;
}

/** Translation for one verse. Only the default translator has text for the sample surahs beyond Al-Fātihah. */
export function getTranslation(verse: ReaderVerse, translator: string): string | undefined {
  return TRANSLATIONS[translator]?.[verse.key] ?? (translator === DEFAULT_TRANSLATOR ? verse.translation : undefined);
}

export function getWordEntry(id: string | undefined): ReaderWordEntry | undefined {
  return id ? WORD_ENTRIES[id] : undefined;
}

const stripTags = (s: string) => s.replace(/<[^>]+>/g, '');

/** Per-word extras, with the same fallbacks the prototype used for words that have no hand-written extras. */
export function getWordExtras(id: string, entry: ReaderWordEntry, verseKey: string): Required<ReaderWordExtra> & { rootClean: string } {
  const custom = WORD_EXTRAS[id] ?? {};
  const rootClean = entry.root.replace(/-/g, ' ').replace(/\s+/g, ' ').trim();
  return {
    gender: entry.gender ?? custom.gender ?? 'Masculine',
    volPage: custom.volPage ?? 'Classical Lexicon',
    quote: custom.quote ?? entry.etymology,
    derivedForms: custom.derivedForms ?? [
      [entry.arabic, entry.pos, entry.occCount.split(' ')[0] || '1×'],
      [entry.arabic, `Root: ${entry.root}`, 'Primary'],
    ],
    occurrences: custom.occurrences ?? [
      [verseKey, QURAN_SURAHS[Number(verseKey.split(':')[0]) - 1]?.name ?? '', entry.arabic],
    ],
    relatedTerms: custom.relatedTerms ?? [
      ['السياق · Context', entry.meaning],
      ['الاشتقاق · Etymology', stripTags(entry.etymology)],
    ],
    arabicLexSources: custom.arabicLexSources ?? {
      lisan: entry.arabicLex,
      maqayis: `مادة (${rootClean}): تدل في أصلها اللغوي على المعنى المحوري: ${entry.meaning}`,
      mufradat: `في المفردات (${rootClean}): ${stripTags(entry.etymology)}`,
    },
    rootClean,
  };
}

export function getReflections(verseKey: string): ReaderReflection[] {
  return REFLECTIONS[verseKey] ?? [];
}

export function getComparedEntries() {
  return Object.values(COMPARED_ENTRIES);
}

/** Juz that contains a verse. */
export function juzOf(surah: number, ayah: number): number {
  const after = (a: { surah: number; ayah: number }) =>
    surah > a.surah || (surah === a.surah && ayah >= a.ayah);
  const before = (a: { surah: number; ayah: number }) =>
    surah < a.surah || (surah === a.surah && ayah <= a.ayah);
  return JUZ_LIST.find((j) => after(j.start) && before(j.end))?.number ?? 1;
}

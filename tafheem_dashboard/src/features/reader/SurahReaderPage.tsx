import { notFound } from 'next/navigation';
import { QURAN_SURAHS } from '@/data/quran';
import { getSurahVerses } from '@/data/reader';
import ReaderWorkspace from './components/ReaderWorkspace';

/** Parses the [surah] segment: "2" -> 2, anything else (or out of range) -> undefined. */
export function parseSurah(segment: string) {
  if (!/^\d{1,3}$/.test(segment)) return undefined;
  return QURAN_SURAHS[Number(segment) - 1];
}

/**
 * Shared by /quran-reader/[surah] (English) and /ar/quran-reader/[surah] (Arabic).
 * The language comes from the URL via middleware, so this component does not need to know which route it is on.
 */
export default function SurahReaderPage({ segment }: { segment: string }) {
  const surah = parseSurah(segment);
  if (!surah) notFound();
  return <ReaderWorkspace surah={surah} verses={getSurahVerses(surah.number)} />;
}

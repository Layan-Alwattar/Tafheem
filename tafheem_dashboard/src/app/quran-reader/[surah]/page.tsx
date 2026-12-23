import type { Metadata } from 'next';
import SurahReaderPage, { parseSurah } from '@/features/reader/SurahReaderPage';

type Props = { params: Promise<{ surah: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const surah = parseSurah((await params).surah);
  return { title: surah ? `Surah ${surah.name} — Tafheem` : 'Tafheem' };
}

export default async function Page({ params }: Props) {
  return <SurahReaderPage segment={(await params).surah} />;
}

import type { Metadata } from 'next';
import SurahReaderPage, { parseSurah } from '@/features/reader/SurahReaderPage';

type Props = { params: Promise<{ surah: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const surah = parseSurah((await params).surah);
  return { title: surah ? `سورة ${surah.arabic} — تفهيم` : 'تفهيم' };
}

// Same screen as the English route; the middleware tells the server this URL is Arabic.
export default async function Page({ params }: Props) {
  return <SurahReaderPage segment={(await params).surah} />;
}

import type { QuranSurah } from '@/data/quran';

type Size = 'sm' | 'md' | 'lg';

const GLYPH: Record<Size, string> = { sm: 'text-[22px]', md: 'text-[26px]', lg: 'text-[38px]' };

interface SurahMarkProps {
  surah: QuranSurah;
  size?: Size;
  className?: string;
}

/**
 * The calligraphic surah-name glyph (the SurahNames font turns "001" into the name).
 * Used in both languages: it sits at the end of the card, so it ends up on the right in English and on the left in Arabic.
 */
export default function SurahMark({ surah, size = 'md', className = '' }: SurahMarkProps) {
  return (
    <span
      role="img"
      lang="ar"
      dir="ltr"
      aria-label={surah.arabic}
      className={`font-surah-name leading-none ${GLYPH[size]} ${className}`}
    >
      {String(surah.number).padStart(3, '0')}
    </span>
  );
}

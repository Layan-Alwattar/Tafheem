import Link from 'next/link';
import Icon from '@/components/Icon';
import { QURAN_SURAHS } from '@/data/quran';
import { readerHref } from '@/features/quran/links';
import { useI18n } from '@/i18n/I18nProvider';
import { localizedSurahName } from '@/i18n/format';

export default function SurahPager({ surah }: { surah: number }) {
  const { t, locale, format } = useI18n();
  const prev = surah > 1 ? QURAN_SURAHS[surah - 2] : null;
  const next = surah < QURAN_SURAHS.length ? QURAN_SURAHS[surah] : null;
  const name = (n: number) => localizedSurahName(locale, n);

  const LINK =
    'group flex flex-1 items-center gap-2 rounded-xl border border-outline-variant bg-brand-cream px-4 py-3 text-[13px] font-semibold text-on-surface transition-colors hover:border-brand-gold';

  return (
    <nav className="mt-10 flex flex-col gap-3 sm:flex-row">
      {prev ? (
        <Link href={readerHref(prev.number, undefined, locale)} className={LINK}>
          <Icon name="arrow_back" className="text-[18px] text-brand-heading rtl:-scale-x-100" />
          <span className="truncate">{format(t.reader.prevSurah, { name: name(prev.number) })}</span>
        </Link>
      ) : (
        <div className="flex-1" />
      )}
      {next ? (
        <Link href={readerHref(next.number, undefined, locale)} className={`${LINK} justify-end text-end`}>
          <span className="truncate">{format(t.reader.nextSurah, { name: name(next.number) })}</span>
          <Icon name="arrow_forward" className="text-[18px] text-brand-heading rtl:-scale-x-100" />
        </Link>
      ) : (
        <div className="flex flex-1 items-center justify-center rounded-xl border border-dashed border-outline-variant px-4 py-3 text-[13px] text-on-surface-variant">
          {format(t.reader.endOfSurah, { name: name(surah) })}
        </div>
      )}
    </nav>
  );
}

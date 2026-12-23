import Icon from '@/components/Icon';
import type { QuranSurah } from '@/data/quran';
import { RECITERS } from '@/data/reader';
import { useI18n } from '@/i18n/I18nProvider';
import { localizedSurahName } from '@/i18n/format';

interface SurahBannerProps {
  surah: QuranSurah;
  translator: string;
  onListen: () => void;
}

export default function SurahBanner({ surah, translator, onListen }: SurahBannerProps) {
  const { t, locale, format, formatNumber } = useI18n();
  const reciter = RECITERS[0];

  return (
    <header className="mb-2 rounded-2xl border border-brand-gold/40 bg-linear-to-b from-brand-cream to-brand-inset px-5 py-6 text-center sm:px-8">
      <span
        role="img"
        lang="ar"
        dir="ltr"
        aria-label={surah.arabic}
        className="font-surah-name block text-[46px] leading-none text-brand-heading sm:text-[54px]"
      >
        {String(surah.number).padStart(3, '0')}
      </span>
      <h1 className="font-headline-md mt-3 text-[22px] font-bold text-on-surface">
        {format(t.reader.bannerTitle, {
          n: formatNumber(surah.number),
          name: localizedSurahName(locale, surah.number),
        })}
      </h1>
      <p className="mx-auto mt-1.5 max-w-xl text-[12.5px] leading-relaxed text-on-surface-variant">
        {surah.meaning} · {format(t.reader.bannerMeta, { count: formatNumber(surah.ayahCount) })}
      </p>

      <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5 text-[12px]">
        <button
          type="button"
          onClick={onListen}
          className="inline-flex items-center gap-1.5 rounded-full bg-brand-maroon px-4 py-1.5 font-semibold text-white transition-colors cursor-pointer hover:bg-brand-maroon-hover"
        >
          <Icon name="play_arrow" className="text-[17px]" />
          {t.reader.listen}
        </button>
        <span className="rounded-full border border-outline-variant bg-brand-cream px-3 py-1.5 text-on-surface-variant">
          <span className="font-medium">{t.reader.reciter}</span>{' '}
          <span className="font-semibold text-on-surface">{reciter?.shortName}</span>
        </span>
        <span className="rounded-full border border-outline-variant bg-brand-cream px-3 py-1.5 text-on-surface-variant">
          <span className="font-medium">{t.reader.translation}</span>{' '}
          <span className="font-semibold text-on-surface">{translator}</span>
        </span>
      </div>
    </header>
  );
}

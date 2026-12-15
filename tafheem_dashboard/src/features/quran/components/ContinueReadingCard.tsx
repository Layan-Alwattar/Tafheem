import Link from 'next/link';
import Icon from '@/components/Icon';
import { CONTINUE_READING as cr, QURAN_SURAHS } from '@/data/quran';
import { format, formatNumber } from '@/i18n/config';
import { getI18n } from '@/i18n/server';
import { readerHref } from '../links';

export default async function ContinueReadingCard() {
  const { locale, t } = await getI18n();
  const surah = QURAN_SURAHS[cr.surah - 1];
  const isAr = locale === 'ar';

  return (
    <Link
      href={readerHref(cr.surah, cr.ayah)}
      className="group flex flex-col justify-between rounded-lg bg-linear-to-br from-brand-maroon/10 dark:from-brand-maroon/50 to-brand-cream border border-brand-gold/60 hover:border-brand-gold p-6 shadow-gold-md hover:shadow-gold-hover transition-all"
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-brand-gold-dark">
            <Icon name="auto_stories" className="text-[16px]" />
            {t.quran.continueReading}
          </span>
          <span className="text-[11.5px] font-medium text-on-surface-variant">
            {format(t.quran.surahVerse, {
              surah: isAr ? surah.arabic : surah.name,
              ayah: formatNumber(cr.ayah, locale),
            })}
          </span>
        </div>

        <div className="mt-4 flex items-center justify-between gap-3">
          <div>
            <h2
              className={`text-brand-heading font-bold group-hover:text-brand-gold-dark transition-colors ${
                isAr ? 'font-arabic-display text-[24px]' : 'font-headline-md text-[22px]'
              }`}
            >
              {isAr ? surah.arabic : surah.name}
            </h2>
            <p className="text-[13px] text-on-surface-variant">
              {isAr
                ? format(t.quran.ayahsCount, { count: formatNumber(surah.ayahCount, locale) })
                : `${surah.meaning} · ${format(t.quran.ayahsCount, { count: surah.ayahCount })}`}
            </p>
          </div>
          <span
            lang={isAr ? undefined : 'ar'}
            className={`text-brand-gold-dark leading-none ${
              isAr ? 'font-headline-md text-[20px]' : 'font-arabic-display text-[26px]'
            }`}
            dir={isAr ? 'ltr' : 'rtl'}
          >
            {isAr ? surah.name : surah.arabic}
          </span>
        </div>

        <p
          dir="rtl"
          lang="ar"
          className="mt-4 font-arabic-display text-[19px] text-brand-heading text-end leading-relaxed truncate"
        >
          {cr.arabic}
        </p>
      </div>

      <div className="mt-5 pt-3.5 border-t border-brand-gold/30 flex items-center justify-between gap-3">
        <div className="flex-1">
          <div className="h-1.5 w-full rounded-full bg-brand-inset overflow-hidden">
            <div
              className="h-full rounded-full bg-brand-gold"
              style={{ width: `${Math.round(cr.progress * 100)}%` }}
            />
          </div>
        </div>
        <span className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-brand-heading shrink-0">
          <span>{t.quran.resume}</span>
          <Icon name="arrow_forward" className="text-[16px] text-brand-gold rtl:-scale-x-100" />
        </span>
      </div>
    </Link>
  );
}

import Link from 'next/link';
import Icon from '@/components/Icon';
import { CONTINUE_READING as cr, QURAN_SURAHS } from '@/data/quran';
import { format, formatNumber } from '@/i18n/config';
import { localizedAyahCount } from '@/i18n/format';
import { getI18n } from '@/i18n/server';
import { readerHref } from '../links';
import SurahMark from './SurahMark';

export default async function ContinueReadingCard() {
  const { locale, t } = await getI18n();
  const surah = QURAN_SURAHS[cr.surah - 1];
  const isAr = locale === 'ar';
  const percent = Math.round((cr.ayah / surah.ayahCount) * 100);

  return (
    <Link
      href={readerHref(cr.surah, cr.ayah, locale)}
      className="group block rounded-2xl bg-brand-cream text-on-surface p-1.5 shadow-[0_18px_40px_rgba(25,8,15,0.36)] border border-brand-gold/70 hover:border-brand-gold transition-all"
    >
      <div className="rounded-xl border border-brand-gold/40 bg-linear-to-b from-brand-cream to-brand-inset p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-brand-maroon/10 text-[11px] font-bold uppercase tracking-[0.1em] rtl:tracking-normal text-brand-heading">
            <Icon name="auto_stories" className="text-[15px]" />
            {t.quran.continueReading}
          </span>
          <span className="text-[12px] font-semibold text-on-surface-variant">
            {format(t.quran.surahVerse, {
              surah: formatNumber(cr.surah, locale),
              ayah: formatNumber(cr.ayah, locale),
            })}
          </span>
        </div>

        <div className="mt-4 flex items-center justify-between gap-3">
          <div>
            <h2
              className={`font-bold text-on-surface group-hover:text-brand-heading transition-colors ${
                isAr ? 'font-arabic-display text-[24px]' : 'font-headline-md text-[22px]'
              }`}
            >
              {isAr ? format(t.quran.surahTitle, { name: surah.arabic }) : surah.name}
            </h2>
            <p className="text-[12.5px] text-on-surface-variant">
              {isAr ? (surah.place === 'madinah' ? t.quran.madinah : t.quran.makkah) : surah.meaning} ·{' '}
              {localizedAyahCount(locale, t, surah.ayahCount)}
            </p>
          </div>
          <SurahMark surah={surah} size="lg" className="text-brand-heading shrink-0" />
        </div>

        <div className="mt-4 rounded-xl bg-brand-inset border border-outline-variant px-4 py-3.5">
          <p
            dir="rtl"
            lang="ar"
            className="font-arabic-display text-[22px] text-on-surface text-start leading-[1.9]"
          >
            {cr.arabic}
          </p>
          <p
            dir={isAr ? 'rtl' : 'ltr'}
            lang={locale}
            className="mt-1 text-[12.5px] text-on-surface-variant italic text-start"
          >
            {isAr ? `«${cr.translation.ar}»` : `“${cr.translation.en}”`}
          </p>
        </div>

        <div className="mt-4 pt-3 border-t border-outline-variant flex items-center justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center justify-between text-[11px] font-medium text-on-surface-variant mb-1.5">
              <span>{t.quran.readingProgress}</span>
              <span>
                {format(t.quran.versesProgress, {
                  current: formatNumber(cr.ayah, locale),
                  total: formatNumber(surah.ayahCount, locale),
                })}
              </span>
            </div>
            <div
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={surah.ayahCount}
              aria-valuenow={cr.ayah}
              className="h-1.5 w-full rounded-full bg-outline-variant overflow-hidden"
            >
              <div
                className="h-full rounded-full bg-brand-maroon dark:bg-brand-gold"
                style={{ width: `${percent}%` }}
              />
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-brand-maroon group-hover:bg-brand-maroon-hover text-white text-[12.5px] font-semibold shadow-gold-sm transition-colors shrink-0">
            <span>{t.quran.resume}</span>
            <Icon name="arrow_forward" className="text-[16px] rtl:-scale-x-100" />
          </span>
        </div>
      </div>
    </Link>
  );
}

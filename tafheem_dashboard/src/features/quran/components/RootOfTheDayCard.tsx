import Link from 'next/link';
import Icon from '@/components/Icon';
import { ROOT_OF_THE_DAY as root } from '@/data/quran';
import { format, formatNumber } from '@/i18n/config';
import { localizedVerseRef } from '@/i18n/format';
import { getI18n } from '@/i18n/server';
import { readerHref } from '../links';

export default async function RootOfTheDayCard() {
  const { locale, t } = await getI18n();
  const { surah, ayah } = root.firstAppears;

  return (
    <Link
      href={readerHref(surah, ayah, locale)}
      className="group flex flex-col justify-between rounded-lg bg-brand-cream border border-brand-gold/50 hover:border-brand-gold p-5 shadow-gold-sm hover:shadow-gold-hover transition-all"
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-brand-gold-dark">
            <Icon name="translate" className="text-[16px]" />
            {t.quran.rootOfDay}
          </span>
          <span className="px-2.5 py-0.5 rounded-full bg-brand-inset border border-brand-gold/40 text-[11px] font-semibold text-on-surface-variant">
            {format(t.quran.occurrences, { count: formatNumber(root.occurrences, locale) })}
          </span>
        </div>

        <div className="mt-3 flex items-center justify-between gap-3">
          <div>
            <h2 className="font-headline-md text-[19px] font-bold text-brand-heading group-hover:text-brand-gold-dark transition-colors">
              {t.quran.rootTitle}
            </h2>
            <p className="text-[12.5px] text-on-surface-variant mt-0.5">{t.quran.rootWords}</p>
          </div>
          <div
            lang="ar"
            dir="rtl"
            className="px-3.5 py-1.5 rounded-lg bg-brand-inset border border-brand-gold/50 font-arabic-display text-[20px] font-bold text-brand-heading shrink-0"
          >
            {root.letters}
          </div>
        </div>

        <p className="mt-3 font-serif-text text-[13px] text-on-surface-variant leading-relaxed">
          {t.quran.rootHint}
        </p>
      </div>

      <div className="mt-4 pt-3 border-t border-brand-gold/30 flex items-center justify-between">
        <span className="text-[12px] font-medium text-on-surface-variant">
          {format(t.quran.firstAppears, { ref: localizedVerseRef(locale, surah, ayah) })}
        </span>
        <span className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-brand-heading">
          <span>{t.quran.exploreWord}</span>
          <Icon name="arrow_forward" className="text-[16px] text-brand-gold rtl:-scale-x-100" />
        </span>
      </div>
    </Link>
  );
}

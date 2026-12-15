'use client';

import Link from 'next/link';
import { useState } from 'react';
import Icon from '@/components/Icon';
import { format } from '@/i18n/config';
import { localizedSurahName } from '@/i18n/format';
import { useI18n } from '@/i18n/I18nProvider';
import { QURAN_SURAHS, type Juz, type QuranSurah } from '@/data/quran';
import { readerHref } from '../links';
import { filterJuz, filterSurahs } from '../search';
import { useQuranSearch } from './QuranSearchProvider';

type Tab = 'surah' | 'juz' | 'revelation';

const CARD_CLASS =
  'group flex items-center justify-between gap-2.5 p-3.5 rounded-lg bg-brand-cream border border-brand-gold/50 hover:border-brand-gold shadow-gold-sm hover:shadow-gold-hover transition-all';
const BADGE_CLASS =
  'w-9 h-9 rounded-full bg-brand-inset border border-brand-gold/50 flex items-center justify-center text-[12px] font-bold text-brand-gold-dark transition-colors shrink-0 group-hover:bg-brand-gold group-hover:border-brand-gold group-hover:text-brand-on-gold';

export default function SurahDirectory() {
  const { t, locale, formatNumber } = useI18n();
  const { query } = useQuranSearch();
  const [tab, setTab] = useState<Tab>('surah');
  const [asc, setAsc] = useState(true);
  const isAr = locale === 'ar';

  const tabs: { key: Tab; label: string }[] = [
    { key: 'surah', label: t.quran.tabSurah },
    { key: 'juz', label: t.quran.tabJuz },
    { key: 'revelation', label: t.quran.tabRevelation },
  ];

  let surahs: QuranSurah[] = [];
  let juz: Juz[] = [];
  let countText = '';

  if (tab === 'juz') {
    juz = [...filterJuz(query)];
    if (!asc) juz.reverse();
    countText = format(t.quran.showingJuz, { count: formatNumber(juz.length) });
  } else {
    const key = tab === 'revelation' ? 'revelationOrder' : 'number';
    surahs = [...filterSurahs(query)].sort((a, b) => (asc ? a[key] - b[key] : b[key] - a[key]));
    countText = format(
      tab === 'revelation' ? t.quran.showingSurahsRevelation : t.quran.showingSurahs,
      { count: formatNumber(surahs.length) },
    );
  }

  const empty = tab === 'juz' ? juz.length === 0 : surahs.length === 0;
  const place = (s: QuranSurah) => (s.place === 'madinah' ? t.quran.madinah : t.quran.makkah);
  const ref = (surah: number, ayah: number) =>
    `${localizedSurahName(locale, surah)} ${formatNumber(surah)}:${formatNumber(ayah)}`;

  return (
    <section>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-brand-gold/30">
        <div className="inline-flex items-center gap-1 p-1 rounded-full bg-brand-cream border border-brand-gold/50 shadow-sm self-start" role="tablist">
          {tabs.map((tb) => {
            const active = tb.key === tab;
            return (
              <button
                key={tb.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(tb.key)}
                className={`px-4 py-1.5 rounded-full text-[13px] transition-all cursor-pointer ${
                  active
                    ? 'font-semibold bg-brand-maroon text-white shadow-sm'
                    : 'font-medium text-on-surface-variant hover:text-brand-heading hover:bg-brand-gold/15'
                }`}
              >
                {tb.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setAsc((v) => !v)}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-brand-cream border border-brand-gold/60 hover:border-brand-gold text-[12.5px] font-semibold text-brand-heading transition-colors cursor-pointer self-start sm:self-auto"
        >
          <span className="text-brand-gold-dark font-medium">{t.quran.sort}</span>
          <span>{asc ? t.quran.ascending : t.quran.descending}</span>
          <Icon name={asc ? 'arrow_upward' : 'arrow_downward'} className="text-[16px] text-brand-gold" />
        </button>
      </div>

      <div className="mt-4 mb-4 flex items-center justify-between gap-3 text-[12.5px] text-on-surface-variant">
        <span>{countText}</span>
        <span className="hidden sm:inline">{t.quran.clickToOpen}</span>
      </div>

      {empty ? (
        <div className="py-12 text-center rounded-lg border border-dashed border-brand-gold/60 bg-brand-cream font-headline-sm text-brand-heading font-bold">
          {t.quran.noResults}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {tab === 'juz'
            ? juz.map((j) => (
                <Link key={j.number} href={readerHref(j.start.surah, j.start.ayah)} className={CARD_CLASS}>
                  <div className="flex items-center gap-3 min-w-0">
                    <div className={BADGE_CLASS}>{formatNumber(j.number)}</div>
                    <div className="min-w-0">
                      <p className="text-[14px] font-bold text-brand-heading truncate">
                        {format(t.quran.juz, { n: formatNumber(j.number) })}
                      </p>
                      <p className="text-[11.5px] text-on-surface-variant truncate">
                        {ref(j.start.surah, j.start.ayah)} – {ref(j.end.surah, j.end.ayah)}
                      </p>
                    </div>
                  </div>
                  <p
                    lang="ar"
                    dir="rtl"
                    className="font-arabic-display text-[17px] text-brand-heading leading-none shrink-0 transition-colors group-hover:text-brand-gold-dark"
                  >
                    {j.arabic}
                  </p>
                </Link>
              ))
            : surahs.map((s) => {
                const badge = tab === 'revelation' ? s.revelationOrder : s.number;
                const title = isAr ? s.arabic : s.name;
                const subtitle = isAr
                  ? place(s)
                  : tab === 'revelation'
                    ? `${s.meaning} · ${place(s)}`
                    : s.meaning;
                return (
                  <Link key={s.number} href={readerHref(s.number)} className={CARD_CLASS}>
                    <div className="flex items-center gap-3 min-w-0">
                      <div className={BADGE_CLASS}>{formatNumber(badge)}</div>
                      <div className="min-w-0">
                        <p
                          className={`font-bold text-brand-heading truncate ${
                            isAr ? 'font-arabic-display text-[16px]' : 'text-[14px]'
                          }`}
                        >
                          {tab === 'revelation' ? `${formatNumber(s.number)}. ` : ''}
                          {title}
                        </p>
                        <p className="text-[11.5px] text-on-surface-variant truncate">{subtitle}</p>
                      </div>
                    </div>
                    <div className="text-end shrink-0">
                      {isAr ? (
                        <p dir="ltr" className="font-headline-sm text-[13px] text-brand-heading leading-none transition-colors group-hover:text-brand-gold-dark">
                          {s.name}
                        </p>
                      ) : (
                        <p lang="ar" dir="rtl" className="font-arabic-display text-[18px] text-brand-heading leading-none transition-colors group-hover:text-brand-gold-dark">
                          {s.arabic}
                        </p>
                      )}
                      <p className="text-[11px] font-medium text-on-surface-variant mt-1">
                        {format(t.quran.ayahsCount, { count: formatNumber(s.ayahCount) })}
                      </p>
                    </div>
                  </Link>
                );
              })}
        </div>
      )}
    </section>
  );
}

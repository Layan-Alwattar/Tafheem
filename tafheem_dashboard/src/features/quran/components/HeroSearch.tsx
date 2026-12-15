'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Icon from '@/components/Icon';
import { useI18n } from '@/i18n/I18nProvider';
import { localizedSurahName } from '@/i18n/format';
import { readerHref } from '../links';
import { resolveJump } from '../search';
import { useQuranSearch } from './QuranSearchProvider';

const POPULAR_SURAHS = [1, 18, 36, 55, 67];

const CHIP_CLASS =
  'px-3 py-1 rounded-full bg-brand-cream border border-brand-gold/50 hover:border-brand-gold hover:text-brand-heading text-[12px] font-medium text-on-surface transition-colors';

export default function HeroSearch() {
  const { t, locale, formatNumber } = useI18n();
  const { query, setQuery } = useQuranSearch();
  const router = useRouter();

  const open = () => {
    const href = resolveJump(query);
    if (href) router.push(href);
  };

  return (
    <div className="mt-6 max-w-2xl">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          open();
        }}
        role="search"
        className="relative flex items-center bg-brand-cream border border-brand-gold/60 rounded-full shadow-gold-md focus-within:border-brand-gold focus-within:ring-2 focus-within:ring-brand-gold/20 transition-all"
      >
        <Icon name="search" className="text-[20px] text-brand-gold ps-5 pe-2 shrink-0" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label={t.quran.searchAria}
          placeholder={t.quran.searchPlaceholder}
          className="w-full py-3.5 pe-4 bg-transparent border-0 text-[14.5px] text-on-surface placeholder:text-outline focus:outline-none focus:ring-0"
        />
        <div className="pe-2 shrink-0">
          <button
            type="submit"
            className="px-4 py-2 rounded-full bg-brand-maroon hover:bg-brand-maroon-dark text-white border border-brand-gold/80 text-[13px] font-bold transition-colors cursor-pointer"
          >
            {t.quran.open}
          </button>
        </div>
      </form>

      <div className="mt-3.5 flex flex-wrap items-center gap-2">
        <span className="text-[11.5px] font-semibold text-on-surface-variant me-1">
          {t.quran.popular}
        </span>
        {POPULAR_SURAHS.map((n) => (
          <Link key={n} href={readerHref(n)} className={CHIP_CLASS}>
            {formatNumber(n)}. {localizedSurahName(locale, n)}
          </Link>
        ))}
        <Link href={readerHref(2, 255)} className={CHIP_CLASS}>
          {t.quran.ayatAlKursi}
        </Link>
      </div>
    </div>
  );
}

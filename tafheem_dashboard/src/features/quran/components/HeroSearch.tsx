'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useId, useRef, useState } from 'react';
import Icon from '@/components/Icon';
import { QURAN_SURAHS } from '@/data/quran';
import { format } from '@/i18n/config';
import { useI18n } from '@/i18n/I18nProvider';
import { localizedSurahName } from '@/i18n/format';
import { readerHref } from '../links';
import { resolveJump } from '../search';
import SurahMark from './SurahMark';
import { useQuranSearch } from './QuranSearchProvider';

const POPULAR_SURAHS = [1, 18, 36, 55, 67];

const ROW_CLASS =
  'flex items-center justify-between gap-3 px-3 py-2 rounded-xl border border-transparent hover:bg-brand-inset hover:border-outline-variant transition-colors';

export default function HeroSearch() {
  const { t, locale, formatNumber } = useI18n();
  const { query, setQuery } = useQuranSearch();
  const router = useRouter();

  const wrapperRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listId = useId();
  const [focused, setFocused] = useState(false);

  // Popular suggestions show on focus, and step aside as soon as the person types.
  const showPopular = focused && !query.trim();

  useEffect(() => {
    if (!focused) return;
    const onPointerDown = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) setFocused(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFocused(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [focused]);

  const open = () => {
    const href = resolveJump(query, locale);
    if (href) {
      router.push(href);
    } else {
      // nothing typed (or nothing matches): bring the suggestions back
      inputRef.current?.focus();
      setFocused(true);
    }
  };

  return (
    <div className="mt-6 max-w-2xl relative" ref={wrapperRef}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          open();
        }}
        role="search"
        className="relative flex items-center bg-brand-cream border-2 border-brand-gold/80 rounded-full shadow-[0_10px_30px_rgba(32,12,20,0.32)] focus-within:border-brand-gold focus-within:ring-2 focus-within:ring-brand-gold/40 transition-all"
      >
        <Icon name="search" className="text-[20px] text-brand-heading ps-5 pe-2 shrink-0" />
        <input
          ref={inputRef}
          type="text"
          role="combobox"
          aria-expanded={showPopular}
          aria-controls={listId}
          aria-label={t.quran.searchAria}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setFocused(true)}
          placeholder={t.quran.searchPlaceholder}
          autoComplete="off"
          className="w-full py-3.5 pe-4 bg-transparent border-0 text-[14.5px] text-on-surface placeholder:text-on-surface-variant/75 focus:outline-none focus:ring-0"
        />
        <div className="pe-2 flex items-center shrink-0">
          <button
            type="submit"
            className="inline-flex items-center px-5 py-2 rounded-full bg-brand-maroon hover:bg-brand-maroon-hover text-white text-[13px] font-semibold transition-colors cursor-pointer"
          >
            {t.quran.open}
          </button>
        </div>
      </form>

      {showPopular && (
        <div
          id={listId}
          className="absolute inset-x-0 top-full mt-2.5 rounded-2xl bg-brand-cream text-on-surface border border-brand-gold/70 shadow-[0_18px_40px_rgba(32,12,20,0.28)] p-4 z-40 text-start"
        >
          <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-outline-variant">
            <span className="text-[11px] font-bold uppercase tracking-wider rtl:tracking-normal text-brand-heading">
              {t.quran.popularTitle}
            </span>
            <button
              type="button"
              aria-label={t.quran.close}
              onClick={() => setFocused(false)}
              className="text-on-surface-variant hover:text-brand-heading p-0.5 rounded cursor-pointer"
            >
              <Icon name="close" className="text-[16px]" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            {POPULAR_SURAHS.map((n) => {
              const surah = QURAN_SURAHS[n - 1];
              return (
                <Link key={n} href={readerHref(n, undefined, locale)} className={ROW_CLASS}>
                  <span className="text-[13px] font-semibold text-on-surface">
                    {formatNumber(n)}. {format(t.quran.surahTitle, { name: localizedSurahName(locale, n) })}
                  </span>
                  <SurahMark surah={surah} size="sm" className="text-brand-heading" />
                </Link>
              );
            })}
            <Link href={readerHref(2, 255, locale)} className={ROW_CLASS}>
              <span className="text-[13px] font-semibold text-on-surface">{t.quran.ayatAlKursi}</span>
              <span lang="ar" dir="rtl" className="font-arabic-display text-[16px] text-brand-heading">
                آية الكرسي
              </span>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

import Link from 'next/link';
import { useState } from 'react';
import Icon from '@/components/Icon';
import { QURAN_SURAHS } from '@/data/quran';
import { readerHref } from '@/features/quran/links';
import { filterJuz, filterSurahs, resolveJump } from '@/features/quran/search';
import { useI18n } from '@/i18n/I18nProvider';
import { localizedSurahName } from '@/i18n/format';

type NavTab = 'surah' | 'verse' | 'juz';

interface NavDrawerProps {
  open: boolean;
  currentSurah: number;
  onClose: () => void;
  onJump: (ayah: number) => void;
}

const ROW =
  'flex w-full items-center gap-3 rounded-lg border border-transparent px-2.5 py-2 text-start transition-colors cursor-pointer hover:border-outline-variant hover:bg-brand-inset';

export default function NavDrawer({ open, currentSurah, onClose, onJump }: NavDrawerProps) {
  const { t, locale, format, formatNumber } = useI18n();
  const [tab, setTab] = useState<NavTab>('surah');
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState<number>(currentSurah);

  if (!open) return null;

  const name = (n: number) => localizedSurahName(locale, n);
  const surahs = filterSurahs(query);
  const juz = filterJuz(query);
  const jumpHref = tab === 'verse' ? resolveJump(query, locale) : null;

  const badge = (n: number) => (
    <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-outline-variant bg-brand-inset text-[12px] font-bold text-brand-heading">
      {formatNumber(n)}
    </span>
  );

  return (
    <>
      <button
        type="button"
        aria-label={t.reader.closeNav}
        onClick={onClose}
        className="absolute inset-0 z-30 cursor-default bg-black/20"
      />
      <aside className="absolute inset-y-0 start-0 z-40 flex w-[318px] max-w-[88vw] flex-col border-e border-brand-gold/40 bg-brand-cream shadow-2xl">
        <div className="flex items-center justify-between px-4 pt-3">
          <div className="inline-flex rounded-full border border-outline-variant bg-brand-cream p-0.5" role="tablist">
            {(
              [
                ['surah', t.reader.tabSurah],
                ['verse', t.reader.tabVerse],
                ['juz', t.reader.tabJuz],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={tab === id}
                onClick={() => setTab(id)}
                className={`rounded-full px-3 py-1 text-[12px] transition-all cursor-pointer ${
                  tab === id ? 'bg-brand-maroon font-semibold text-white' : 'font-medium text-on-surface-variant hover:text-brand-heading'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.reader.closeNav}
            className="flex size-8 items-center justify-center rounded-full text-on-surface-variant transition-colors cursor-pointer hover:bg-brand-gold/15 hover:text-brand-heading"
          >
            <Icon name="close" className="text-[19px]" />
          </button>
        </div>

        <div className="px-4 py-3">
          <div className="flex items-center gap-2 rounded-full border border-outline-variant bg-brand-cream px-3 focus-within:border-brand-gold">
            <Icon name="search" className="text-[18px] text-brand-heading" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.reader.navSearch}
              className="w-full bg-transparent py-2 text-[13px] text-on-surface placeholder:text-on-surface-variant/75 focus:outline-none"
            />
          </div>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-2 pb-4">
          {tab === 'verse' && jumpHref && (
            <Link
              href={jumpHref}
              onClick={onClose}
              className="mx-2 mb-2 flex items-center gap-2 rounded-lg bg-brand-maroon px-3 py-2 text-[13px] font-semibold text-white"
            >
              <Icon name="arrow_forward" className="text-[17px] rtl:-scale-x-100" />
              {query.trim()}
            </Link>
          )}

          {tab === 'juz' &&
            juz.map((j) => {
              const same = j.start.surah === currentSurah;
              const inner = (
                <>
                  {badge(j.number)}
                  <span className="min-w-0 flex-1">
                    <span className="block text-[13px] font-semibold text-on-surface">
                      {format(t.reader.juz, { n: formatNumber(j.number) })}
                    </span>
                    <span className="block truncate text-[11.5px] text-on-surface-variant">
                      {name(j.start.surah)} {formatNumber(j.start.surah)}:{formatNumber(j.start.ayah)}
                    </span>
                  </span>
                  <span lang="ar" className="font-arabic-display text-[16px] text-brand-heading">{j.arabic}</span>
                </>
              );
              return same ? (
                <button key={j.number} type="button" className={ROW} onClick={() => { onJump(j.start.ayah); onClose(); }}>
                  {inner}
                </button>
              ) : (
                <Link key={j.number} href={readerHref(j.start.surah, j.start.ayah, locale)} onClick={onClose} className={ROW}>
                  {inner}
                </Link>
              );
            })}

          {tab === 'surah' &&
            surahs.map((s) => {
              const current = s.number === currentSurah;
              const inner = (
                <>
                  {badge(s.number)}
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[13px] font-semibold text-on-surface">{name(s.number)}</span>
                    <span className="block truncate text-[11.5px] text-on-surface-variant">
                      {s.meaning} · {format(t.reader.versesCount, { count: formatNumber(s.ayahCount) })}
                    </span>
                  </span>
                </>
              );
              const cls = `${ROW} ${current ? 'border-brand-gold/50 bg-brand-inset' : ''}`;
              return current ? (
                <button key={s.number} type="button" className={cls} onClick={onClose}>
                  {inner}
                </button>
              ) : (
                <Link key={s.number} href={readerHref(s.number, undefined, locale)} onClick={onClose} className={cls}>
                  {inner}
                </Link>
              );
            })}

          {tab === 'verse' &&
            surahs.map((s) => {
              const isOpen = expanded === s.number;
              return (
                <div key={s.number}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setExpanded(isOpen ? 0 : s.number)}
                    className={ROW}
                  >
                    {badge(s.number)}
                    <span className="min-w-0 flex-1 truncate text-[13px] font-semibold text-on-surface">{name(s.number)}</span>
                    <Icon name={isOpen ? 'expand_less' : 'expand_more'} className="text-[18px] text-on-surface-variant" />
                  </button>
                  {isOpen && (
                    <div className="px-2.5 pb-2 pt-1">
                      <p className="mb-1.5 text-[11px] font-medium text-on-surface-variant">
                        {format(t.reader.versesOf, { name: name(s.number) })}
                      </p>
                      <div className="grid grid-cols-6 gap-1">
                        {Array.from({ length: QURAN_SURAHS[s.number - 1].ayahCount }, (_, i) => i + 1).map((a) => {
                          const cls =
                            'flex h-8 items-center justify-center rounded-md border border-outline-variant bg-brand-cream text-[12px] font-semibold text-on-surface transition-colors cursor-pointer hover:border-brand-gold hover:text-brand-heading';
                          return s.number === currentSurah ? (
                            <button key={a} type="button" className={cls} onClick={() => { onJump(a); onClose(); }}>
                              {formatNumber(a)}
                            </button>
                          ) : (
                            <Link key={a} href={readerHref(s.number, a, locale)} onClick={onClose} className={cls}>
                              {formatNumber(a)}
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

          {((tab === 'juz' && juz.length === 0) || (tab !== 'juz' && surahs.length === 0 && !jumpHref)) && (
            <p className="px-4 py-8 text-center text-[13px] text-on-surface-variant">{t.reader.noMatches}</p>
          )}
        </div>
      </aside>
    </>
  );
}

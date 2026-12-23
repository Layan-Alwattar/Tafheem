import Link from 'next/link';
import { useState } from 'react';
import Icon from '@/components/Icon';
import { getComparedEntries, getWordEntry, getWordExtras, type ReaderWord } from '@/data/reader';
import { readerHref } from '@/features/quran/links';
import { useI18n } from '@/i18n/I18nProvider';

export type ToolId = 'root' | 'occurrences' | 'lexicon' | 'arabicLex' | 'grammar';
export const ALL_TOOLS: ToolId[] = ['root', 'occurrences', 'lexicon', 'arabicLex', 'grammar'];

/** The mock data marks emphasis with <em>…</em>; render it without injecting HTML. */
function Emphasis({ text }: { text: string }) {
  return (
    <>
      {text.split(/(<em>.*?<\/em>)/g).map((part, i) =>
        part.startsWith('<em>') ? (
          <em key={i} className="text-on-surface">
            {part.slice(4, -5)}
          </em>
        ) : (
          part.replace(/<[^>]+>/g, '')
        ),
      )}
    </>
  );
}

const CARD = 'rounded-xl border border-outline-variant bg-brand-cream p-4';
const H4 = 'mb-2 text-[11px] font-bold uppercase tracking-wider rtl:tracking-normal text-brand-gold-dark';

interface WordExplorerProps {
  word: ReaderWord;
  verseKey: string;
  tool: ToolId;
  /** Jump inside the page when the target verse is in the surah that is open. */
  currentSurah: number;
  onJump: (ayah: number) => void;
}

export default function WordExplorer({ word, verseKey, tool, currentSurah, onJump }: WordExplorerProps) {
  const { t, locale, format, formatNumber } = useI18n();
  const entry = getWordEntry(word.id);
  const [comparedId, setComparedId] = useState<string | null>(null);
  const [lexSource, setLexSource] = useState<'lisan' | 'maqayis' | 'mufradat'>('lisan');

  if (!entry) {
    return (
      <div className="p-4">
        <div className={CARD}>
          <p lang="ar" className="font-arabic-display text-2xl text-brand-heading">{word.ar}</p>
          <p className="mt-1 text-[13px] text-on-surface-variant">{word.gloss}</p>
        </div>
      </div>
    );
  }

  const extras = getWordExtras(word.id, entry, verseKey);
  const compared = getComparedEntries();
  const shownCompared = compared.find((c) => c.id === comparedId);

  const SOURCES: { id: 'lisan' | 'maqayis' | 'mufradat'; label: string }[] = [
    { id: 'lisan', label: 'لسان العرب' },
    { id: 'maqayis', label: 'مقاييس اللغة' },
    { id: 'mufradat', label: 'المفردات' },
  ];

  return (
    <div className="space-y-4 p-4">
      {tool === 'root' && (
        <>
          <div className={CARD}>
            <p className={H4}>{t.reader.root}</p>
            <p lang="ar" dir="rtl" className="font-arabic-display text-[28px] leading-tight text-brand-heading">
              {entry.root}
            </p>
            <p className="mt-1 text-[12.5px] text-on-surface-variant">
              {entry.translit} · {format(t.reader.appearsTimes, { count: entry.occCount.split(' ')[0] })}
            </p>
          </div>
          <div>
            <p className={H4}>{t.reader.derivedForms}</p>
            <ul className="space-y-1.5">
              {extras.derivedForms.map(([ar, meaning, count], i) => (
                <li key={i} className="flex items-center justify-between gap-3 rounded-lg border border-outline-variant bg-brand-cream px-3 py-2">
                  <span lang="ar" dir="rtl" className="font-arabic-display text-[18px] text-on-surface">{ar}</span>
                  <span className="min-w-0 flex-1 truncate text-[12px] text-on-surface-variant">{meaning}</span>
                  <span className="shrink-0 text-[11.5px] font-semibold text-brand-heading">{count}</span>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}

      {tool === 'occurrences' && (
        <div>
          <div className="mb-2 flex items-center justify-between">
            <p className={`${H4} mb-0`}>{t.reader.occurrencesTitle}</p>
            <span className="text-[11.5px] font-semibold text-brand-heading">
              {format(t.reader.occurrencesTotal, { count: formatNumber(extras.occurrences.length) })}
            </span>
          </div>
          <ul className="space-y-1.5">
            {extras.occurrences.map(([ref, surahName, arabic], i) => {
              const [s, a] = ref.split(':').map(Number);
              const row = (
                <>
                  <span className="min-w-0 flex-1 truncate text-[12.5px] font-semibold text-on-surface">
                    {surahName} {ref}
                  </span>
                  <span lang="ar" className="font-arabic-display text-[17px] text-brand-heading">{arabic}</span>
                  <Icon name="open_in_new" className="text-[15px] text-on-surface-variant rtl:-scale-x-100" />
                </>
              );
              const cls =
                'flex w-full items-center gap-3 rounded-lg border border-outline-variant bg-brand-cream px-3 py-2 text-start transition-colors hover:border-brand-gold cursor-pointer';
              return (
                <li key={i}>
                  {s === currentSurah ? (
                    <button type="button" onClick={() => onJump(a)} className={cls}>
                      {row}
                    </button>
                  ) : (
                    <Link href={readerHref(s, a, locale)} className={cls}>
                      {row}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {tool === 'lexicon' && (
        <>
          <div className={CARD}>
            <div className="flex items-center justify-between gap-2">
              <p lang="ar" className="font-arabic-display text-2xl text-brand-heading">{entry.arabic}</p>
              <span className="rounded-full bg-brand-gold/15 px-2 py-0.5 text-[10.5px] font-semibold text-brand-gold-dark">
                {entry.pos}
              </span>
            </div>
            <p className={`${H4} mt-3`}>{t.reader.lexiconMeaning}</p>
            <p className="text-[13px] leading-relaxed text-on-surface">{entry.meaning}</p>
            <p className={`${H4} mt-3`}>{t.reader.lexiconEtymology}</p>
            <p className="text-[12.5px] leading-relaxed text-on-surface-variant"><Emphasis text={entry.etymology} /></p>
            <p className={`${H4} mt-3`}>{t.reader.lexiconSource}</p>
            <p className="text-[12.5px] leading-relaxed text-on-surface-variant"><Emphasis text={entry.lexicon} /></p>
            <p className="mt-2 text-[11px] font-medium text-brand-gold-dark">{extras.volPage}</p>
          </div>

          <div>
            <p className={H4}>{t.reader.sameTranslation}</p>
            <div className="flex flex-wrap gap-2">
              {compared.map((c) => {
                const active = c.id === comparedId;
                return (
                  <button
                    key={c.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setComparedId(active ? null : c.id)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[12px] transition-colors cursor-pointer ${
                      active
                        ? 'border-brand-maroon bg-brand-maroon text-white'
                        : 'border-outline-variant bg-brand-cream text-on-surface hover:border-brand-gold'
                    }`}
                  >
                    <span lang="ar" className="font-arabic-display text-[15px]">{c.arabicWord}</span>
                    <span>{c.transliteration}</span>
                  </button>
                );
              })}
            </div>
            {shownCompared && (
              <div className={`${CARD} mt-3`}>
                <div className="mb-2 flex items-center justify-between">
                  <p className={`${H4} mb-0`}>{t.reader.comparedEntry}</p>
                  <button
                    type="button"
                    aria-label={t.reader.closeEntry}
                    onClick={() => setComparedId(null)}
                    className="text-on-surface-variant hover:text-brand-heading cursor-pointer"
                  >
                    <Icon name="close" className="text-[16px]" />
                  </button>
                </div>
                <p lang="ar" className="font-arabic-display text-xl text-brand-heading">
                  {shownCompared.arabicWord} <span className="text-[13px] text-on-surface-variant">· {shownCompared.root}</span>
                </p>
                <p className="mt-2 text-[13px] leading-relaxed text-on-surface">{shownCompared.englishDefinition}</p>
                <p lang="ar" dir="rtl" className="mt-3 font-arabic-display text-[17px] leading-loose text-on-surface">
                  {shownCompared.classicalArabicText}
                </p>
                <p className="text-[12px] italic leading-relaxed text-on-surface-variant">
                  {shownCompared.englishTranslationOfClassical}
                </p>
                <p className="mt-2 text-[11.5px] font-medium text-brand-gold-dark">{shownCompared.quote}</p>
              </div>
            )}
          </div>
        </>
      )}

      {tool === 'arabicLex' && (
        <>
          <div className="inline-flex rounded-full border border-outline-variant bg-brand-cream p-0.5" role="tablist">
            {SOURCES.map((s) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={lexSource === s.id}
                onClick={() => setLexSource(s.id)}
                lang="ar"
                className={`rounded-full px-3 py-1 font-arabic-display text-[14px] transition-colors cursor-pointer ${
                  lexSource === s.id ? 'bg-brand-maroon text-white' : 'text-on-surface-variant hover:text-brand-heading'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
          <div className={CARD}>
            <p lang="ar" dir="rtl" className="mb-2 font-arabic-display text-[15px] font-bold text-brand-heading">
              مادة: {extras.rootClean}
            </p>
            <p lang="ar" dir="rtl" className="font-arabic-display text-[18px] leading-loose text-on-surface">
              {extras.arabicLexSources[lexSource]}
            </p>
          </div>
        </>
      )}

      {tool === 'grammar' && (
        <dl className="grid grid-cols-2 gap-2.5">
          {[
            [t.reader.partOfSpeech, entry.pos],
            [t.reader.lemma, entry.arabic],
            [t.reader.definiteness, entry.def],
            [t.reader.grammarCase, entry.c],
            [t.reader.gender, extras.gender],
            [t.reader.number, entry.num],
          ].map(([label, value]) => (
            <div key={label} className="rounded-xl border border-outline-variant bg-brand-cream px-3 py-2.5">
              <dt className="text-[10.5px] font-bold uppercase tracking-wider rtl:tracking-normal text-brand-gold-dark">{label}</dt>
              <dd className="mt-0.5 text-[13px] font-semibold text-on-surface" lang={label === t.reader.lemma ? 'ar' : undefined}>
                {value}
              </dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}

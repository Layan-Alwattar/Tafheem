import { useState } from 'react';
import Icon from '@/components/Icon';
import { getWordEntry, type ReaderWord } from '@/data/reader';
import { reflectHref } from '@/features/quran/links';
import { useI18n } from '@/i18n/I18nProvider';
import ReflectionsList from './ReflectionsList';
import WordExplorer, { ALL_TOOLS, type ToolId } from './WordExplorer';

export type PanelMode = 'word' | 'reflections';

interface SidePanelProps {
  open: boolean;
  mode: PanelMode;
  onModeChange: (mode: PanelMode) => void;
  verseKey: string | null;
  word: ReaderWord | null;
  currentSurah: number;
  onJump: (ayah: number) => void;
  onClose: () => void;
}

export default function SidePanel({
  open,
  mode,
  onModeChange,
  verseKey,
  word,
  currentSurah,
  onJump,
  onClose,
}: SidePanelProps) {
  const { t } = useI18n();
  const [enabled, setEnabled] = useState<ToolId[]>(ALL_TOOLS);
  const [tool, setTool] = useState<ToolId>('root');
  const [toolsOpen, setToolsOpen] = useState(false);

  const labels: Record<ToolId, string> = {
    root: t.reader.root,
    occurrences: t.reader.occurrences,
    lexicon: t.reader.lexicon,
    arabicLex: t.reader.arabicLexicon,
    grammar: t.reader.grammar,
  };

  const toggleTool = (id: ToolId) => {
    const next = enabled.includes(id) ? enabled.filter((x) => x !== id) : ALL_TOOLS.filter((x) => x === id || enabled.includes(x));
    if (next.length === 0) return; // at least one tool stays on
    setEnabled(next);
    if (!next.includes(tool)) setTool(next[0]);
  };

  const entry = getWordEntry(word?.id);

  return (
    <aside
      aria-hidden={!open}
      className={`${
        open ? 'flex' : 'hidden'
      } absolute inset-y-0 end-0 z-30 w-[min(405px,100vw)] shrink-0 flex-col border-s border-brand-gold/40 bg-brand-cream shadow-2xl lg:static lg:z-auto lg:shadow-none`}
    >
      <div className="flex items-center justify-between gap-2 border-b border-outline-variant px-4 py-2.5">
        <div className="inline-flex rounded-full border border-outline-variant bg-brand-cream p-0.5" role="tablist">
          {(['reflections', 'word'] as const).map((m) => (
            <button
              key={m}
              type="button"
              role="tab"
              aria-selected={mode === m}
              onClick={() => onModeChange(m)}
              className={`rounded-full px-3 py-1 text-[12px] transition-all cursor-pointer ${
                mode === m ? 'bg-brand-maroon font-semibold text-white' : 'font-medium text-on-surface-variant hover:text-brand-heading'
              }`}
            >
              {m === 'word' ? t.reader.wordExplorer : t.reader.reflections}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1.5">
          {verseKey && (
            <span className="rounded-full bg-brand-inset px-2.5 py-0.5 text-[11.5px] font-semibold tabular-nums text-brand-heading">
              {verseKey}
            </span>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label={t.reader.closePanel}
            className="flex size-8 items-center justify-center rounded-full text-on-surface-variant transition-colors cursor-pointer hover:bg-brand-gold/15 hover:text-brand-heading"
          >
            <Icon name="close" className="text-[19px]" />
          </button>
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto">
        {mode === 'reflections' ? (
          verseKey ? <ReflectionsList verseKey={verseKey} /> : null
        ) : word && verseKey ? (
          <>
            <div className="border-b border-outline-variant px-4 py-3">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p lang="ar" className="font-arabic-display text-[30px] leading-tight text-brand-heading">
                    {word.ar}
                  </p>
                  <p className="text-[12.5px] text-on-surface-variant">
                    {word.translit} · {word.gloss}
                  </p>
                  {entry && (
                    <p className="mt-1 text-[12px] text-on-surface-variant">
                      {t.reader.rootLabel}{' '}
                      <span lang="ar" className="font-arabic-display text-[15px] font-bold text-brand-heading">
                        {entry.root}
                      </span>
                    </p>
                  )}
                </div>
                <a
                  href={reflectHref(verseKey)}
                  className="inline-flex shrink-0 items-center gap-1 rounded-full bg-brand-maroon px-3 py-1.5 text-[12px] font-semibold text-white transition-colors hover:bg-brand-maroon-hover"
                >
                  <Icon name="edit_note" className="text-[16px]" />
                  {t.reader.reflect}
                </a>
              </div>

              <div className="relative mt-3 flex items-center gap-1.5">
                <div className="flex min-w-0 flex-1 gap-1 overflow-x-auto" role="tablist">
                  {ALL_TOOLS.filter((id) => enabled.includes(id)).map((id) => (
                    <button
                      key={id}
                      type="button"
                      role="tab"
                      aria-selected={tool === id}
                      onClick={() => setTool(id)}
                      className={`shrink-0 rounded-full px-3 py-1 text-[12px] transition-colors cursor-pointer ${
                        tool === id
                          ? 'bg-brand-maroon/10 font-bold text-brand-heading'
                          : 'font-medium text-on-surface-variant hover:text-brand-heading'
                      }`}
                    >
                      {labels[id]}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setToolsOpen((v) => !v)}
                  aria-label={t.reader.tools}
                  title={t.reader.tools}
                  aria-expanded={toolsOpen}
                  className="flex size-8 shrink-0 items-center justify-center rounded-full text-on-surface-variant transition-colors cursor-pointer hover:bg-brand-gold/15 hover:text-brand-heading"
                >
                  <Icon name="tune" className="text-[18px]" />
                </button>
                {toolsOpen && (
                  <div className="absolute end-0 top-full z-10 mt-1.5 w-60 rounded-xl border border-brand-gold/60 bg-brand-cream p-3 shadow-xl">
                    <p className="mb-2 text-[11px] font-bold uppercase tracking-wider rtl:tracking-normal text-brand-gold-dark">
                      {t.reader.tools}
                    </p>
                    {ALL_TOOLS.map((id) => (
                      <label key={id} className="flex cursor-pointer items-center gap-2 py-1 text-[12.5px] text-on-surface">
                        <input
                          type="checkbox"
                          checked={enabled.includes(id)}
                          onChange={() => toggleTool(id)}
                          className="size-4 accent-brand-maroon"
                        />
                        {labels[id]}
                      </label>
                    ))}
                    <p className="mt-1.5 text-[11px] text-on-surface-variant">{t.reader.toolsHint}</p>
                  </div>
                )}
              </div>
            </div>

            <WordExplorer word={word} verseKey={verseKey} tool={tool} currentSurah={currentSurah} onJump={onJump} />
          </>
        ) : (
          <p className="p-6 text-center text-[13px] leading-relaxed text-on-surface-variant">{t.reader.pickWord}</p>
        )}
      </div>
    </aside>
  );
}

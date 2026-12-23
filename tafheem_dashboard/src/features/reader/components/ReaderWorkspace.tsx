'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import type { QuranSurah } from '@/data/quran';
import { getTranslation, juzOf, type ReaderVerse } from '@/data/reader';
import { readerHref } from '@/features/quran/links';
import { useI18n } from '@/i18n/I18nProvider';
import { localizedSurahName } from '@/i18n/format';
import { useReaderSettings } from '../useReaderSettings';
import NavDrawer from './NavDrawer';
import ReaderSubBar, { type ViewMode } from './ReaderSubBar';
import ReadingView from './ReadingView';
import SettingsDialog from './SettingsDialog';
import SidePanel, { type PanelMode } from './SidePanel';
import SurahBanner from './SurahBanner';
import SurahPager from './SurahPager';
import Toast, { useToast } from './Toast';
import VerseCard from './VerseCard';

interface ReaderWorkspaceProps {
  surah: QuranSurah;
  /** null when the mock data doesn't include this surah yet */
  verses: ReaderVerse[] | null;
}

export default function ReaderWorkspace({ surah, verses }: ReaderWorkspaceProps) {
  const { t, locale, format, formatNumber } = useI18n();
  const [settings, updateSettings] = useReaderSettings();
  const { message, show } = useToast();

  const [activeVerse, setActiveVerse] = useState<string | null>(verses?.[0]?.key ?? null);
  const [activeWord, setActiveWord] = useState<{ verse: string; id: string } | null>(null);
  const [panelOpen, setPanelOpen] = useState(false);
  const [panelMode, setPanelMode] = useState<PanelMode>('reflections');
  const [viewMode, setViewMode] = useState<ViewMode>('verse');
  const [navOpen, setNavOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [bookmarks, setBookmarks] = useState<Set<string>>(new Set());

  // The side panel starts open on wide screens only (on phones it covers the text).
  useEffect(() => {
    if (window.matchMedia('(min-width: 1024px)').matches) setPanelOpen(true);
  }, []);

  /** Select a verse of this surah and scroll it into view; keeps the URL hash in step. */
  const goToAyah = useCallback(
    (ayah: number, opts: { smooth?: boolean; updateHash?: boolean } = {}) => {
      const { smooth = true, updateHash = true } = opts;
      const verse = verses?.find((v) => v.ayah === ayah);
      if (!verse) return;
      setActiveVerse(verse.key);
      document.getElementById(`ayah-${ayah}`)?.scrollIntoView({ block: 'center', behavior: smooth ? 'smooth' : 'auto' });
      if (updateHash) history.replaceState(null, '', `#ayah-${ayah}`);
    },
    [verses],
  );

  // /quran-reader/2#ayah-255 (and the back button) land on that verse.
  useEffect(() => {
    const readHash = () => {
      const m = window.location.hash.match(/^#ayah-(\d+)$/);
      if (m) goToAyah(Number(m[1]), { smooth: false, updateHash: false });
    };
    readHash();
    window.addEventListener('hashchange', readHash);
    return () => window.removeEventListener('hashchange', readHash);
  }, [goToAyah]);

  const selectWord = (verseKey: string, wordId: string) => {
    setActiveVerse(verseKey);
    setActiveWord({ verse: verseKey, id: wordId });
    setPanelMode('word');
    setPanelOpen(true);
  };
  const openReflections = (verseKey: string) => {
    setActiveVerse(verseKey);
    setPanelMode('reflections');
    setPanelOpen(true);
  };

  const verseText = (v: ReaderVerse) => v.words.map((w) => w.ar).join(' ');
  const copyText = async (text: string, toast: string) => {
    try {
      await navigator.clipboard.writeText(text);
      show(toast);
    } catch {
      // clipboard blocked: nothing useful to do
    }
  };
  const copyVerse = (v: ReaderVerse) =>
    copyText(
      [verseText(v), getTranslation(v, settings.translator), `— ${localizedSurahName(locale, surah.number)} ${v.key}`]
        .filter(Boolean)
        .join('\n\n'),
      format(t.reader.copied, { ref: v.key }),
    );
  const shareVerse = (v: ReaderVerse) =>
    copyText(
      `${window.location.origin}${readerHref(surah.number, v.ayah, locale)}`,
      format(t.reader.linkCopied, { ref: v.key }),
    );
  const toggleBookmark = (key: string) =>
    setBookmarks((prev) => {
      const next = new Set(prev);
      if (!next.delete(key)) next.add(key);
      return next;
    });

  const current = useMemo(() => verses?.find((v) => v.key === activeVerse), [verses, activeVerse]);
  const currentWord = useMemo(
    () => (activeWord && verses?.find((v) => v.key === activeWord.verse)?.words.find((w) => w.id === activeWord.id)) || null,
    [verses, activeWord],
  );
  const activeAyah = current?.ayah ?? 1;
  const audioSoon = () => show(t.reader.audioSoon);

  return (
    <div className="fixed inset-x-0 bottom-0 top-[50px] flex flex-col bg-brand-cream text-on-surface">
      <ReaderSubBar
        surahLabel={`${formatNumber(surah.number)}. ${localizedSurahName(locale, surah.number)}`}
        juz={juzOf(surah.number, activeAyah)}
        viewMode={viewMode}
        panelOpen={panelOpen}
        onOpenNav={() => setNavOpen(true)}
        onChangeView={setViewMode}
        onOpenSettings={() => setSettingsOpen(true)}
        onTogglePanel={() => setPanelOpen((v) => !v)}
      />

      <div className="relative flex min-h-0 flex-1">
        <NavDrawer open={navOpen} currentSurah={surah.number} onClose={() => setNavOpen(false)} onJump={(a) => goToAyah(a)} />

        <div className="min-w-0 flex-1 overflow-y-auto">
          <div className="mx-auto w-full max-w-3xl px-3 pb-24 pt-5 sm:px-6">
            <SurahBanner surah={surah} translator={settings.translator} onListen={audioSoon} />

            {!verses ? (
              <p className="mt-6 rounded-xl border border-dashed border-brand-gold/60 bg-brand-inset px-5 py-8 text-center text-[13.5px] leading-relaxed text-on-surface-variant">
                {t.reader.noText}
              </p>
            ) : viewMode === 'reading' ? (
              <div className="mt-4">
                <ReadingView
                  verses={verses}
                  activeVerse={activeVerse}
                  activeWordId={activeWord?.id ?? null}
                  settings={settings}
                  onSelectVerse={(key) => openReflections(key)}
                  onSelectWord={selectWord}
                />
              </div>
            ) : (
              <div className="mt-2">
                {verses.map((v) => (
                  <VerseCard
                    key={v.key}
                    verse={v}
                    translation={getTranslation(v, settings.translator)}
                    selected={activeVerse === v.key}
                    activeWordId={activeWord?.verse === v.key ? activeWord.id : null}
                    bookmarked={bookmarks.has(v.key)}
                    settings={settings}
                    onSelect={() => setActiveVerse(v.key)}
                    onSelectWord={(id) => selectWord(v.key, id)}
                    onToggleBookmark={() => toggleBookmark(v.key)}
                    onPlay={audioSoon}
                    onCopy={() => copyVerse(v)}
                    onShare={() => shareVerse(v)}
                    onOpenReflections={() => openReflections(v.key)}
                  />
                ))}
              </div>
            )}

            <SurahPager surah={surah.number} />
          </div>
        </div>

        <SidePanel
          open={panelOpen}
          mode={panelMode}
          onModeChange={setPanelMode}
          verseKey={activeVerse}
          word={currentWord}
          currentSurah={surah.number}
          onJump={(a) => goToAyah(a)}
          onClose={() => setPanelOpen(false)}
        />
      </div>

      <SettingsDialog open={settingsOpen} settings={settings} onChange={updateSettings} onClose={() => setSettingsOpen(false)} />
      <Toast message={message} />
    </div>
  );
}

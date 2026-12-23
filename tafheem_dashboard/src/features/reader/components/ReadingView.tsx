import type { ReaderVerse } from '@/data/reader';
import { formatNumber } from '@/i18n/config';
import type { ReaderSettings } from '../useReaderSettings';
import WordButton from './WordButton';

interface ReadingViewProps {
  verses: ReaderVerse[];
  activeVerse: string | null;
  activeWordId: string | null;
  settings: ReaderSettings;
  onSelectVerse: (key: string) => void;
  onSelectWord: (verseKey: string, wordId: string) => void;
}

/** Continuous Arabic text, the way it reads in a mushaf. Words stay clickable; verse numbers sit in ornaments. */
export default function ReadingView({
  verses,
  activeVerse,
  activeWordId,
  settings,
  onSelectVerse,
  onSelectWord,
}: ReadingViewProps) {
  return (
    <div
      dir="rtl"
      lang="ar"
      style={{ fontSize: settings.arabicSize + 4 }}
      className="rounded-2xl border border-brand-gold/30 bg-brand-cream px-4 py-8 text-justify font-arabic-display leading-[2.9] text-on-surface sm:px-10"
    >
      {verses.map((v) => {
        const selected = activeVerse === v.key;
        return (
          <span
            key={v.key}
            id={`ayah-${v.ayah}`}
            className={`scroll-mt-4 rounded-lg transition-colors ${selected ? 'bg-brand-gold/20' : ''}`}
          >
            {v.words.map((w, i) => (
              <WordButton
                key={`${w.id}-${i}`}
                word={w}
                active={selected && activeWordId === w.id}
                showTranslit={settings.showTranslit}
                showGloss={settings.showWbwTranslation}
                subSize={settings.wbwSize}
                onSelect={() => onSelectWord(v.key, w.id)}
              />
            ))}{' '}
            <button
              type="button"
              onClick={() => onSelectVerse(v.key)}
              aria-label={v.key}
              className="mx-1 cursor-pointer select-none text-[0.8em] text-brand-gold-dark transition-colors hover:text-brand-heading"
            >
              ﴿{formatNumber(v.ayah, 'ar')}﴾
            </button>{' '}
          </span>
        );
      })}
    </div>
  );
}

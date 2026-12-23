import Icon from '@/components/Icon';
import type { ReaderVerse } from '@/data/reader';
import { formatNumber } from '@/i18n/config';
import { useI18n } from '@/i18n/I18nProvider';
import { reflectHref } from '@/features/quran/links';
import type { ReaderSettings } from '../useReaderSettings';
import WordButton from './WordButton';

interface VerseCardProps {
  verse: ReaderVerse;
  translation?: string;
  selected: boolean;
  activeWordId: string | null;
  bookmarked: boolean;
  settings: ReaderSettings;
  onSelect: () => void;
  onSelectWord: (wordId: string) => void;
  onToggleBookmark: () => void;
  onPlay: () => void;
  onCopy: () => void;
  onShare: () => void;
  onOpenReflections: () => void;
}

const ICON_BTN =
  'flex size-8 items-center justify-center rounded-full transition-colors cursor-pointer hover:bg-brand-gold/15 hover:text-brand-heading';

export default function VerseCard({
  verse,
  translation,
  selected,
  activeWordId,
  bookmarked,
  settings,
  onSelect,
  onSelectWord,
  onToggleBookmark,
  onPlay,
  onCopy,
  onShare,
  onOpenReflections,
}: VerseCardProps) {
  const { t, locale } = useI18n();

  return (
    <article
      id={`ayah-${verse.ayah}`}
      aria-current={selected ? 'true' : undefined}
      onClick={onSelect}
      className={`scroll-mt-4 cursor-pointer border-t border-s-4 border-t-brand-gold/25 px-2 py-7 transition-colors hover:bg-brand-inset/60 sm:px-4 ${
        selected ? 'border-s-brand-maroon bg-brand-inset/85 dark:border-s-brand-gold' : 'border-s-transparent'
      }`}
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 text-on-surface-variant">
          <span className="text-[13px] font-semibold tabular-nums text-brand-heading">{verse.key}</span>
          <button
            type="button"
            title={bookmarked ? t.reader.bookmarked : t.reader.bookmark}
            aria-label={bookmarked ? t.reader.bookmarked : t.reader.bookmark}
            aria-pressed={bookmarked}
            onClick={(e) => {
              e.stopPropagation();
              onToggleBookmark();
            }}
            className="flex size-7 items-center justify-center rounded-full transition-colors cursor-pointer hover:bg-brand-gold/15 hover:text-brand-heading"
          >
            <Icon name={bookmarked ? 'bookmark' : 'bookmark_border'} className="text-[17px]" />
          </button>
        </div>

        <div className="flex items-center gap-1 text-on-surface-variant">
          <button
            type="button"
            title={t.reader.playVerse}
            aria-label={t.reader.playVerse}
            onClick={(e) => {
              e.stopPropagation();
              onPlay();
            }}
            className={ICON_BTN}
          >
            <Icon name="play_circle" className="text-[18px]" />
          </button>
          <button
            type="button"
            title={t.reader.copyVerse}
            aria-label={t.reader.copyVerse}
            onClick={(e) => {
              e.stopPropagation();
              onCopy();
            }}
            className={ICON_BTN}
          >
            <Icon name="content_copy" className="text-[17px]" />
          </button>
          <button
            type="button"
            title={t.reader.shareVerse}
            aria-label={t.reader.shareVerse}
            onClick={(e) => {
              e.stopPropagation();
              onShare();
            }}
            className={ICON_BTN}
          >
            <Icon name="share" className="text-[17px]" />
          </button>
          <a
            href={reflectHref(verse.key)}
            title={t.reader.reflectOnVerse}
            aria-label={t.reader.reflectOnVerse}
            onClick={(e) => e.stopPropagation()}
            className={ICON_BTN}
          >
            <Icon name="edit_note" className="text-[18px]" />
          </a>
        </div>
      </div>

      <div
        dir="rtl"
        lang="ar"
        style={{ fontSize: settings.arabicSize }}
        className="mb-4 flex flex-row flex-wrap justify-start gap-x-3 gap-y-2 font-arabic-display leading-[2.35] text-on-surface"
      >
        {verse.words.map((w, i) => (
          <WordButton
            key={`${w.id}-${i}`}
            word={w}
            active={activeWordId === w.id}
            showTranslit={settings.showTranslit}
            showGloss={settings.showWbwTranslation}
            subSize={settings.wbwSize}
            onSelect={() => onSelectWord(w.id)}
          />
        ))}
        <span className="select-none self-center px-1 text-2xl text-brand-gold-dark">
          ﴿{formatNumber(verse.ayah, 'ar')}﴾
        </span>
      </div>

      {translation && (
        <p
          dir="ltr"
          lang="en"
          style={{ fontSize: settings.translationSize }}
          className="mb-4 text-start leading-relaxed text-on-surface"
        >
          {translation}
        </p>
      )}

      <div className="flex items-center gap-4 text-[12px] text-on-surface-variant">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onOpenReflections();
          }}
          className="inline-flex items-center gap-1.5 transition-colors cursor-pointer hover:text-brand-heading"
        >
          <Icon name="forum" className="text-[15px] text-brand-gold-dark" />
          <span>{t.reader.reflections}</span>
        </button>
        <span className="text-brand-gold" aria-hidden="true">|</span>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSelectWord(verse.words[0].id);
          }}
          className="inline-flex items-center gap-1.5 transition-colors cursor-pointer hover:text-brand-heading"
        >
          <Icon name="auto_stories" className="text-[15px] text-brand-gold-dark" />
          <span>{t.reader.wordExplorer}</span>
        </button>
      </div>
    </article>
  );
}

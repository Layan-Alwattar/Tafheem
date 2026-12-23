import type { ReaderWord } from '@/data/reader';

interface WordButtonProps {
  word: ReaderWord;
  active: boolean;
  showTranslit: boolean;
  showGloss: boolean;
  /** px size for the transliteration / gloss lines */
  subSize: number;
  onSelect: () => void;
}

/** One clickable Arabic word, with optional transliteration and meaning underneath. */
export default function WordButton({ word, active, showTranslit, showGloss, subSize, onSelect }: WordButtonProps) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
      className={`relative inline-flex flex-col items-center rounded-lg px-1.5 py-0.5 transition-colors cursor-pointer hover:bg-brand-gold/15 hover:text-brand-heading ${
        active
          ? 'bg-brand-maroon/10 font-bold text-brand-heading after:absolute after:-bottom-0.5 after:left-1/2 after:size-1.5 after:-translate-x-1/2 after:rounded-full after:bg-brand-gold'
          : ''
      }`}
    >
      <span lang="ar">{word.ar}</span>
      {showGloss && (
        <span
          dir="ltr"
          style={{ fontSize: subSize }}
          className={`mt-0.5 font-sans font-medium leading-tight ${active ? 'text-brand-heading' : 'text-on-surface'}`}
        >
          {word.gloss}
        </span>
      )}
      {showTranslit && (
        <span
          dir="ltr"
          style={{ fontSize: subSize }}
          className={`mt-0.5 font-sans font-medium leading-tight ${active ? 'text-brand-heading' : 'text-on-surface-variant'}`}
        >
          {word.translit}
        </span>
      )}
    </button>
  );
}

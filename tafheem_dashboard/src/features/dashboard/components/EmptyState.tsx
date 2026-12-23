"use client";

import Link from "next/link";
import Icon from "@/components/Icon";
import { VERSE_OF_THE_DAY as verse } from "@/data/content";
import { QURAN_HOME_HREF, readerHref } from "@/features/quran/links";
import { format } from "@/i18n/config";
import { useI18n } from "@/i18n/I18nProvider";

export type EmptyVariant =
  | "private"
  | "public"
  | "savedVerses"
  | "savedReflections";

interface EmptyStateProps {
  /** Which tab / list is empty. */
  variant: EmptyVariant;
  /** When filters are on, every variant shows the "no matches" box instead. */
  filtersActive: boolean;
  onClear: () => void;
  /** "View Saved Verses" button on the saved-reflections box. */
  onViewVerses?: () => void;
}

const PRIMARY =
  "inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-brand-maroon text-white hover:bg-brand-maroon-dark border border-brand-gold/80 hover:border-brand-gold rounded-xl text-[13px] font-semibold transition-all shadow-sm cursor-pointer";
const SECONDARY =
  "inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-brand-cream hover:bg-brand-gold/15 border border-brand-gold rounded-xl text-[13px] text-brand-heading font-semibold transition-all shadow-sm cursor-pointer";

function Box({
  title,
  body,
  children,
}: {
  title: string;
  body?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="w-full min-h-[340px] rounded-2xl bg-brand-cream border border-brand-gold/70 shadow-gold-md py-14 px-8 text-center flex flex-col items-center justify-center">
      <h2 className="font-headline-md text-2xl font-bold text-brand-heading tracking-tight mb-2.5 ">
        {title}
      </h2>
      {body && (
        <p className="font-serif-text text-[14px] text-on-surface-variant mx-auto leading-relaxed mb-6">
          {body}
        </p>
      )}
      {children && (
        <div className="flex flex-wrap items-center justify-center gap-3.5">
          {children}
        </div>
      )}
    </div>
  );
}

export default function EmptyState({
  variant,
  filtersActive,
  onClear,
  onViewVerses,
}: EmptyStateProps) {
  const { t, formatNumber, locale } = useI18n();
  const e = t.empty;

  /** "Explore Today's Verse (93:3)" — built from VERSE_OF_THE_DAY and linked to that verse. */
  const exploreVerse = (
    <Link href={readerHref(verse.surah, verse.ayah, locale)} className={SECONDARY}>
      <Icon name="explore" className="text-[17px] text-brand-gold" />
      <span>
        {format(e.exploreVerse, {
          ref: `${formatNumber(verse.surah)}:${formatNumber(verse.ayah)}`,
        })}
      </span>
    </Link>
  );

  if (filtersActive) {
    const verses = variant === "savedVerses";
    return (
      <Box
        title={verses ? e.filteredVersesTitle : e.filteredTitle}
        body={verses ? e.filteredVersesBody : e.filteredBody}
      >
        <button type="button" onClick={onClear} className={PRIMARY}>
          <span>{e.filteredClear}</span>
        </button>
      </Box>
    );
  }

  if (variant === "private") {
    return (
      <Box title={e.privateTitle} body={e.privateBody}>
        <button
          type="button"
          className={PRIMARY}
          onClick={() => {
            window.location.href = "/new-reflection?visibility=private";
          }}
        >
          <Icon name="add" className="text-[17px] text-brand-gold" />
          <span>{e.privateStart}</span>
        </button>
        {exploreVerse}
      </Box>
    );
  }

  if (variant === "public") {
    return (
      <Box title={e.publicTitle} body={e.publicBody}>
        <button
          type="button"
          className={PRIMARY}
          onClick={() => {
            window.location.href = "/new-reflection?visibility=public";
          }}
        >
          <Icon name="add" className="text-[17px] text-brand-gold" />
          <span>{e.privateStart}</span>
        </button>
        {exploreVerse}
      </Box>
    );
  }

  if (variant === "savedVerses") {
    return (
      <Box title={e.savedVersesTitle} body={e.savedVersesBody}>
        <Link href={QURAN_HOME_HREF} className={PRIMARY}>
          <Icon name="menu_book" className="text-[17px] text-brand-gold" />
          <span>{e.savedVersesOpenReader}</span>
        </Link>
        {exploreVerse}
      </Box>
    );
  }

  if (variant === "savedReflections") {
    return (
      <Box title={e.savedReflectionsTitle} body={e.savedReflectionsBody}>
        <Link href="/community" className={PRIMARY}>
          <Icon name="group" className="text-[17px] text-brand-gold" />
          <span>{e.savedReflectionsExplore}</span>
        </Link>
        <button type="button" onClick={onViewVerses} className={SECONDARY}>
          <Icon name="bookmark" className="text-[17px] text-brand-gold" />
          <span>{e.savedReflectionsVerses}</span>
        </button>
      </Box>
    );
  }

  // 'public': placeholder until its design arrives
  return <Box title={e.nothing} />;
}

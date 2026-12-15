import Link from 'next/link';
import Icon from '@/components/Icon';
import { myPrivate, saved, TAB_COUNTS } from '@/data/selectors';
import { format, formatNumber } from '@/i18n/config';
import { localizedDate, localizedVerseRef } from '@/i18n/format';
import { getI18n } from '@/i18n/server';

/** Reads your existing mock data: first saved reflection + latest private draft. */
export default async function SavedReflectionsCard() {
  const { locale, t } = await getI18n();

  const bookmark = saved[0];
  const draft = myPrivate[0];
  const lastUpdated = draft?.updatedAt ?? bookmark?.updatedAt;

  const Item = ({
    surah,
    ayah,
    subtitle,
    icon,
    iconClass,
  }: {
    surah: number;
    ayah: number;
    subtitle: string;
    icon: string;
    iconClass: string;
  }) => (
    <div className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg bg-brand-inset border border-brand-gold/30">
      <div className="min-w-0">
        <p className="text-[12.5px] font-semibold text-brand-heading truncate">
          {localizedVerseRef(locale, surah, ayah)}
        </p>
        {/* Reflection titles are user data, so they keep their own direction */}
        <p dir="auto" className="text-[11.5px] text-on-surface-variant truncate">
          {subtitle}
        </p>
      </div>
      <Icon name={icon} className={`text-[16px] shrink-0 ${iconClass}`} />
    </div>
  );

  return (
    <Link
      href="/"
      className="group flex flex-col justify-between rounded-lg bg-brand-cream border border-brand-gold/50 hover:border-brand-gold p-5 shadow-gold-sm hover:shadow-gold-hover transition-all"
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-brand-gold-dark">
            <Icon name="edit_note" className="text-[16px]" />
            {t.quran.savedReflections}
          </span>
          <span className="text-[11.5px] font-medium text-on-surface-variant">
            {format(t.quran.savedDrafts, {
              saved: formatNumber(TAB_COUNTS.bookmarks, locale),
              drafts: formatNumber(myPrivate.length, locale),
            })}
          </span>
        </div>

        <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {bookmark && (
            <Item
              surah={bookmark.surah}
              ayah={bookmark.ayah}
              subtitle={bookmark.title}
              icon="bookmark"
              iconClass="text-brand-gold"
            />
          )}
          {draft && (
            <Item
              surah={draft.surah}
              ayah={draft.ayah}
              subtitle={`${t.quran.draft} · ${draft.title}`}
              icon="description"
              iconClass="text-on-surface-variant"
            />
          )}
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-brand-gold/30 flex items-center justify-between">
        <span className="text-[12px] font-medium text-on-surface-variant">
          {lastUpdated ? format(t.quran.lastUpdated, { date: localizedDate(locale, lastUpdated) }) : ''}
        </span>
        <span className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-brand-heading">
          <span>{t.quran.viewNotes}</span>
          <Icon name="arrow_forward" className="text-[16px] text-brand-gold rtl:-scale-x-100" />
        </span>
      </div>
    </Link>
  );
}

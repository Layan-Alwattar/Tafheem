import Icon from '@/components/Icon';
import { getReflections } from '@/data/reader';
import { useI18n } from '@/i18n/I18nProvider';

export default function ReflectionsList({ verseKey }: { verseKey: string }) {
  const { t, format, formatNumber } = useI18n();
  const items = getReflections(verseKey);

  return (
    <div className="px-4 py-4">
      <h3 className="font-headline-md text-[15px] font-bold text-brand-heading">
        {format(t.reader.reflectionsOn, { ref: verseKey })}
      </h3>
      <p className="mt-0.5 mb-4 text-[12px] text-on-surface-variant">{t.reader.reflectionsSub}</p>

      {items.length === 0 ? (
        <p className="rounded-xl border border-dashed border-brand-gold/50 bg-brand-inset px-4 py-6 text-center text-[13px] text-on-surface-variant">
          {t.reader.noReflections}
        </p>
      ) : (
        <ul className="space-y-3">
          {items.map((r, i) => (
            <li key={i} className="rounded-xl border border-outline-variant bg-brand-cream p-4 shadow-gold-sm">
              <div className="flex items-center gap-2.5">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-maroon/10 text-[12px] font-bold text-brand-heading">
                  {r.initials}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-semibold text-on-surface">{r.author}</p>
                  <p className="text-[11px] text-on-surface-variant">{r.time}</p>
                </div>
                <span className="shrink-0 rounded-full bg-brand-gold/15 px-2 py-0.5 text-[10.5px] font-semibold text-brand-gold-dark">
                  {r.tag}
                </span>
              </div>
              <h4 className="mt-3 text-[13.5px] font-bold text-on-surface">{r.title}</h4>
              <p className="mt-1 text-[12.5px] leading-relaxed text-on-surface-variant">{r.excerpt}</p>
              <p className="mt-3 inline-flex items-center gap-1 text-[11.5px] text-on-surface-variant">
                <Icon name="favorite" className="text-[14px] text-brand-gold-dark" />
                {format(t.reader.helpful, { count: formatNumber(r.helpful) })}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

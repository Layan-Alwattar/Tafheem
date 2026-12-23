import Icon from '@/components/Icon';
import { useI18n } from '@/i18n/I18nProvider';

export type ViewMode = 'verse' | 'reading';

interface ReaderSubBarProps {
  surahLabel: string;
  juz: number;
  viewMode: ViewMode;
  panelOpen: boolean;
  onOpenNav: () => void;
  onChangeView: (mode: ViewMode) => void;
  onOpenSettings: () => void;
  onTogglePanel: () => void;
}

const ICON_BTN =
  'flex size-8 items-center justify-center rounded-full text-on-surface-variant transition-colors cursor-pointer hover:bg-brand-gold/15 hover:text-brand-heading';

export default function ReaderSubBar({
  surahLabel,
  juz,
  viewMode,
  panelOpen,
  onOpenNav,
  onChangeView,
  onOpenSettings,
  onTogglePanel,
}: ReaderSubBarProps) {
  const { t, format, formatNumber } = useI18n();

  return (
    <div className="flex h-11 shrink-0 items-center justify-between gap-3 border-b border-brand-gold/30 bg-brand-cream px-3 sm:px-5">
      <button
        type="button"
        onClick={onOpenNav}
        aria-label={t.reader.openContents}
        className="inline-flex items-center gap-2 rounded-full border border-outline-variant bg-brand-cream px-3 py-1 text-[12.5px] font-semibold text-on-surface transition-colors cursor-pointer hover:border-brand-gold"
      >
        <Icon name="menu_book" className="text-[17px] text-brand-heading" />
        <span>{surahLabel}</span>
        <Icon name="expand_more" className="text-[17px] text-on-surface-variant" />
      </button>

      <span className="hidden rounded-full bg-brand-inset px-3 py-1 text-[12px] font-medium text-on-surface-variant sm:inline">
        {format(t.reader.juz, { n: formatNumber(juz) })}
      </span>

      <div className="flex items-center gap-1">
        <div className="me-1 inline-flex rounded-full border border-outline-variant bg-brand-cream p-0.5" role="group">
          {(['verse', 'reading'] as const).map((mode) => {
            const active = viewMode === mode;
            return (
              <button
                key={mode}
                type="button"
                aria-pressed={active}
                onClick={() => onChangeView(mode)}
                className={`rounded-full px-3 py-1 text-[12px] transition-all cursor-pointer ${
                  active
                    ? 'bg-brand-maroon font-semibold text-white'
                    : 'font-medium text-on-surface-variant hover:text-brand-heading'
                }`}
              >
                {mode === 'verse' ? t.reader.viewVerse : t.reader.viewReading}
              </button>
            );
          })}
        </div>
        <button type="button" onClick={onOpenSettings} aria-label={t.reader.settings} title={t.reader.settings} className={ICON_BTN}>
          <Icon name="tune" className="text-[19px]" />
        </button>
        <button
          type="button"
          onClick={onTogglePanel}
          aria-label={t.reader.panel}
          title={t.reader.panel}
          aria-pressed={panelOpen}
          className={`${ICON_BTN} ${panelOpen ? 'bg-brand-gold/15 text-brand-heading' : ''}`}
        >
          <Icon name="right_panel_open" className="text-[19px] rtl:-scale-x-100" />
        </button>
      </div>
    </div>
  );
}

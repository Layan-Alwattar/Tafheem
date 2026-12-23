import { useEffect, useState } from 'react';
import Icon from '@/components/Icon';
import { TRANSLATORS } from '@/data/reader';
import { useI18n } from '@/i18n/I18nProvider';
import { SIZE_LIMITS, type ReaderSettings } from '../useReaderSettings';

type SettingsTab = 'arabic' | 'translation' | 'wbw';

interface SettingsDialogProps {
  open: boolean;
  settings: ReaderSettings;
  onChange: (patch: Partial<ReaderSettings>) => void;
  onClose: () => void;
}

function Stepper({
  label,
  value,
  limits,
  onChange,
}: {
  label: string;
  value: number;
  limits: { min: number; max: number; step: number };
  onChange: (v: number) => void;
}) {
  const { t, formatNumber } = useI18n();
  const BTN =
    'flex size-8 items-center justify-center rounded-full border border-outline-variant bg-brand-cream text-brand-heading transition-colors cursor-pointer hover:border-brand-gold disabled:cursor-not-allowed disabled:opacity-40';
  return (
    <div className="flex items-center justify-between gap-3 py-2">
      <span className="text-[13px] font-medium text-on-surface">{label}</span>
      <div className="flex items-center gap-2">
        <button type="button" aria-label={t.reader.decrease} disabled={value <= limits.min} onClick={() => onChange(Math.max(limits.min, value - limits.step))} className={BTN}>
          <Icon name="remove" className="text-[17px]" />
        </button>
        <span className="w-9 text-center text-[13px] font-semibold tabular-nums text-on-surface">{formatNumber(value)}</span>
        <button type="button" aria-label={t.reader.increase} disabled={value >= limits.max} onClick={() => onChange(Math.min(limits.max, value + limits.step))} className={BTN}>
          <Icon name="add" className="text-[17px]" />
        </button>
      </div>
    </div>
  );
}

function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-3 py-2 text-[13px] font-medium text-on-surface">
      <span>{label}</span>
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="size-4 accent-brand-maroon" />
    </label>
  );
}

export default function SettingsDialog({ open, settings, onChange, onClose }: SettingsDialogProps) {
  const { t } = useI18n();
  const [tab, setTab] = useState<SettingsTab>('arabic');

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const tabs: [SettingsTab, string][] = [
    ['arabic', t.reader.settingsArabic],
    ['translation', t.reader.settingsTranslation],
    ['wbw', t.reader.settingsWbw],
  ];

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/35 p-4" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={t.reader.settingsTitle}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-2xl border border-brand-gold/60 bg-brand-cream p-5 shadow-2xl"
      >
        <div className="flex items-center justify-between">
          <h2 className="font-headline-md text-[18px] font-bold text-brand-heading">{t.reader.settingsTitle}</h2>
          <button
            type="button"
            autoFocus
            onClick={onClose}
            aria-label={t.reader.closeSettings}
            className="flex size-8 items-center justify-center rounded-full text-on-surface-variant transition-colors cursor-pointer hover:bg-brand-gold/15 hover:text-brand-heading"
          >
            <Icon name="close" className="text-[19px]" />
          </button>
        </div>

        <div className="mt-3 inline-flex rounded-full border border-outline-variant bg-brand-cream p-0.5" role="tablist">
          {tabs.map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={tab === id}
              onClick={() => setTab(id)}
              className={`rounded-full px-3.5 py-1 text-[12.5px] transition-all cursor-pointer ${
                tab === id ? 'bg-brand-maroon font-semibold text-white' : 'font-medium text-on-surface-variant hover:text-brand-heading'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="mt-3 divide-y divide-outline-variant">
          {tab === 'arabic' && (
            <Stepper label={t.reader.arabicSize} value={settings.arabicSize} limits={SIZE_LIMITS.arabicSize} onChange={(v) => onChange({ arabicSize: v })} />
          )}
          {tab === 'translation' && (
            <>
              <Stepper label={t.reader.translationSize} value={settings.translationSize} limits={SIZE_LIMITS.translationSize} onChange={(v) => onChange({ translationSize: v })} />
              <label className="flex items-center justify-between gap-3 py-2 text-[13px] font-medium text-on-surface">
                <span>{t.reader.translator}</span>
                <select
                  value={settings.translator}
                  onChange={(e) => onChange({ translator: e.target.value })}
                  className="max-w-[60%] rounded-full border border-outline-variant bg-brand-cream px-3 py-1.5 text-[12.5px] text-on-surface focus:border-brand-gold focus:outline-none"
                >
                  {TRANSLATORS.map((tr) => (
                    <option key={tr} value={tr}>
                      {tr}
                    </option>
                  ))}
                </select>
              </label>
            </>
          )}
          {tab === 'wbw' && (
            <>
              <Toggle label={t.reader.showTranslit} checked={settings.showTranslit} onChange={(v) => onChange({ showTranslit: v })} />
              <Toggle label={t.reader.showWbwTranslation} checked={settings.showWbwTranslation} onChange={(v) => onChange({ showWbwTranslation: v })} />
              <Stepper label={t.reader.wbwSize} value={settings.wbwSize} limits={SIZE_LIMITS.wbwSize} onChange={(v) => onChange({ wbwSize: v })} />
            </>
          )}
        </div>
      </div>
    </div>
  );
}

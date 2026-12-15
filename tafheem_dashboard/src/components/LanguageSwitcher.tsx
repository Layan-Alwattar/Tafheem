'use client';

import { useTransition } from 'react';
import { setLocale } from '@/i18n/actions';
import { useI18n } from '@/i18n/I18nProvider';

export default function LanguageSwitcher() {
  const { locale, t } = useI18n();
  const [pending, startTransition] = useTransition();
  const target = locale === 'ar' ? 'en' : 'ar';

  return (
    <button
      type="button"
      onClick={() => startTransition(() => setLocale(target))}
      disabled={pending}
      aria-label={t.header.switchLanguageLabel}
      title={t.header.switchLanguageLabel}
      lang={target}
      className="inline-flex h-9 items-center gap-1.5 rounded-full border border-brand-gold bg-brand-cream px-3 text-[13px] font-semibold text-brand-heading transition-all hover:shadow-gold-md disabled:opacity-60 cursor-pointer"
    >
      <span className="material-symbols-outlined text-[17px] text-brand-gold">translate</span>
      <span className={target === 'ar' ? 'font-arabic-display text-[15px]' : 'font-body-md'}>
        {t.header.switchLanguage}
      </span>
    </button>
  );
}

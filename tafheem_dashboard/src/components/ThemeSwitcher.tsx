'use client';

import { useTransition } from 'react';
import Icon from '@/components/Icon';
import { useI18n } from '@/i18n/I18nProvider';
import { setTheme } from '@/theme/actions';
import { useTheme } from '@/theme/ThemeProvider';

export default function ThemeSwitcher() {
  const theme = useTheme();
  const { t } = useI18n();
  const [pending, startTransition] = useTransition();
  const target = theme === 'dark' ? 'light' : 'dark';
  const label = target === 'dark' ? t.header.themeToDark : t.header.themeToLight;

  return (
    <button
      type="button"
      onClick={() => startTransition(() => setTheme(target))}
      disabled={pending}
      aria-label={label}
      title={label}
      className="w-9 h-9 rounded-full flex items-center justify-center text-brand-heading hover:bg-brand-gold/15 border border-transparent hover:border-brand-gold/40 transition-all cursor-pointer disabled:opacity-60"
    >
      <Icon name={target === 'dark' ? 'dark_mode' : 'light_mode'} className="text-[20px]" />
    </button>
  );
}

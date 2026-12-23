'use client';

import { useCallback, useEffect, useState } from 'react';
import { DEFAULT_TRANSLATOR } from '@/data/reader';

export interface ReaderSettings {
  arabicSize: number;
  translationSize: number;
  wbwSize: number;
  translator: string;
  showTranslit: boolean;
  showWbwTranslation: boolean;
}

export const DEFAULT_SETTINGS: ReaderSettings = {
  arabicSize: 29,
  translationSize: 16,
  wbwSize: 11,
  translator: DEFAULT_TRANSLATOR,
  showTranslit: false,
  showWbwTranslation: false,
};

export const SIZE_LIMITS = {
  arabicSize: { min: 20, max: 52, step: 3 },
  translationSize: { min: 13, max: 26, step: 1 },
  wbwSize: { min: 9, max: 16, step: 1 },
} as const;

const STORAGE_KEY = 'tafheem.reader.settings';

/** Reader preferences, remembered in this browser. Starts from defaults so server and first client render match. */
export function useReaderSettings(): [ReaderSettings, (patch: Partial<ReaderSettings>) => void] {
  const [settings, setSettings] = useState<ReaderSettings>(DEFAULT_SETTINGS);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setSettings({ ...DEFAULT_SETTINGS, ...JSON.parse(saved) });
    } catch {
      // storage unavailable or corrupt: keep defaults
    }
  }, []);

  const update = useCallback((patch: Partial<ReaderSettings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...patch };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  return [settings, update];
}

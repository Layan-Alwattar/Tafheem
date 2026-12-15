'use client';

import { createContext, useContext, useMemo, useState } from 'react';

interface QuranSearchValue {
  query: string;
  setQuery: (value: string) => void;
}

const QuranSearchContext = createContext<QuranSearchValue | null>(null);

/** Shares the hero search box with the surah directory below it. */
export function QuranSearchProvider({ children }: { children: React.ReactNode }) {
  const [query, setQuery] = useState('');
  const value = useMemo(() => ({ query, setQuery }), [query]);
  return <QuranSearchContext.Provider value={value}>{children}</QuranSearchContext.Provider>;
}

export function useQuranSearch(): QuranSearchValue {
  const ctx = useContext(QuranSearchContext);
  if (!ctx) throw new Error('useQuranSearch must be used inside <QuranSearchProvider>');
  return ctx;
}

"use client";

import Icon from "@/components/Icon";
import { TAB_COUNTS } from "@/data/selectors";
import { format } from "@/i18n/config";
import { useI18n } from "@/i18n/I18nProvider";
import { TabKey } from "@/types";

const TABS: { key: TabKey; icon: string }[] = [
  { key: "private", icon: "lock" },
  { key: "public", icon: "public" },
  { key: "bookmarks", icon: "bookmark" },
];

interface TabsProps {
  active: TabKey;
  onChange: (tab: TabKey) => void;
  /** How many items are visible after filtering. */
  shown: number;
}

export default function Tabs({ active, onChange, shown }: TabsProps) {
  const { t, formatNumber } = useI18n();

  const NOUN: Record<TabKey, string> = {
    private: t.tabs.nounPrivate,
    public: t.tabs.nounPublic,
    bookmarks: t.tabs.nounBookmarks,
  };

  const total = TAB_COUNTS[active];
  const status =
    total === 0
      ? format(t.tabs.showingNone, {
          noun: NOUN[active],
        })
      : shown === total
        ? format(t.tabs.showing, {
            shown: formatNumber(shown),
            noun: NOUN[active],
          })
        : format(t.tabs.showingOf, {
            shown: formatNumber(shown),
            total: formatNumber(total),
            noun: NOUN[active],
          });

  return (
    <div className="flex items-center justify-between border-b-2 border-brand-gold/30 gap-4 flex-wrap">
      <div className="flex items-center gap-1" role="tablist">
        {TABS.map((tab) => {
          const isActive = tab.key === active;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onChange(tab.key)}
              className={`px-4 py-3 border-b-[3px] font-headline-sm flex items-center gap-2 transition-all cursor-pointer -mb-[2px] text-[14px] ${
                isActive
                  ? "border-brand-gold text-brand-heading font-bold"
                  : "border-transparent text-on-surface-variant font-medium rounded-t hover:text-brand-heading hover:bg-brand-gold/10"
              }`}
            >
              <Icon
                name={tab.icon}
                className={`text-[18px] ${isActive ? "text-brand-gold" : ""}`}
              />
              <span>{t.tabs[tab.key]}</span>
              <span
                className={`px-2 py-0.5 rounded-full border font-semibold text-[10px] ${
                  isActive
                    ? "bg-brand-maroon text-white border-brand-gold"
                    : "bg-brand-cream text-brand-gold-dark border-brand-gold/50"
                }`}
              >
                {formatNumber(TAB_COUNTS[tab.key])}
              </span>
            </button>
          );
        })}
      </div>
      <div className="pb-2 sm:pb-0">
        <span className="text-brand-gold-dark font-medium text-[11px]">
          {status}
        </span>
      </div>
    </div>
  );
}

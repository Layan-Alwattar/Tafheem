"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "@/components/Icon";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import ProfileMenu from "@/components/ProfileMenu";
import ThemeSwitcher from "@/components/ThemeSwitcher";
import { USER } from "@/data/content";
import { useI18n } from "@/i18n/I18nProvider";

const NAV_ITEMS = [
  { key: "dashboard", href: "/", icon: null },
  { key: "quranReader", href: "/quran-reader", icon: "menu_book" },
  { key: "community", href: "/community", icon: "group" },
] as const;

export default function Header() {
  const pathname = usePathname();
  const { t } = useI18n();
  const hasUnread = USER.notifications.some((n) => !n.read);

  return (
    <header className="fixed top-0 start-0 end-0 z-50 h-[50px] backdrop-blur-md border-b-[1.5px] border-brand-gold/45 shadow-header bg-brand-cream">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 relative flex items-center justify-between">
        {/* Start: brand (always laid out LTR, Arabic mark first, so the lockup is identical in both languages) */}
        <div className="flex items-center justify-start z-10">
          <Link
            className="flex items-center gap-2.5 group"
            href="/"
            title={t.header.home}
          >
            <div dir="ltr" className="flex items-baseline gap-2">
              <span
                lang="ar"
                className="font-arabic-display text-brand-gold font-semibold leading-none text-2xl"
              >
                تفهيم
              </span>
              <span
                lang="en"
                className="font-headline-sm text-brand-heading tracking-tight font-bold group-hover:text-brand-heading-hover transition-colors text-2xl leading-none whitespace-nowrap"
              >
                Tafheem
              </span>
            </div>
          </Link>
        </div>

        {/* Center: absolutely centered nav capsule */}
        <div className="absolute left-1/2 -translate-x-1/2 z-10 hidden md:block">
          <nav className="flex items-center gap-1 p-0.5 bg-brand-cream border border-brand-gold/50 rounded-full shadow-[0_2px_10px_rgba(219,188,71,0.12)]">
            {NAV_ITEMS.map((item) => {
              const label = t.nav[item.key];
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return isActive ? (
                <Link
                  key={item.key}
                  href={item.href}
                  aria-current="page"
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-maroon text-white font-semibold shadow-sm transition-all text-[12px]"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                  {item.icon && (
                    <Icon name={item.icon} className="text-[15px] text-brand-gold" />
                  )}
                  <span>{label}</span>
                </Link>
              ) : (
                <Link
                  key={item.key}
                  href={item.href}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-on-surface-variant hover:text-brand-heading hover:bg-brand-gold/15 font-medium transition-colors text-[12px]"
                >
                  {item.icon && (
                    <Icon
                      name={item.icon}
                      className="text-[15px] text-brand-gold"
                    />
                  )}
                  <span>{label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* End: notifications + profile + language (last = far right in EN, far left in AR) */}
        <div className="flex items-center justify-end gap-3 z-10">
          <button
            type="button"
            aria-label={t.header.notifications}
            title={t.header.notifications}
            className="w-9 h-9 rounded-full flex items-center justify-center text-brand-heading hover:bg-brand-gold/15 border border-transparent hover:border-brand-gold/40 transition-all cursor-pointer relative"
          >
            <Icon name="notifications" className="text-[20px]" />
            {hasUnread && (
              <span className="absolute top-2 end-2 w-1.5 h-1.5 rounded-full bg-brand-gold ring-2 ring-brand-cream" />
            )}
          </button>
          <ProfileMenu />
          <ThemeSwitcher />
          <LanguageSwitcher />
        </div>
      </div>
    </header>
  );
}

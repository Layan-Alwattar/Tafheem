"use client";

import { useSyncExternalStore } from "react";
import type { Locale } from "@/i18n/config";
import { useI18n } from "@/i18n/I18nProvider";

const FORMATS: Record<Locale, { hijri: Intl.DateTimeFormat; weekday: Intl.DateTimeFormat }> = {
  en: {
    hijri: new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }),
    weekday: new Intl.DateTimeFormat("en", { weekday: "long" }),
  },
  ar: {
    hijri: new Intl.DateTimeFormat("ar-u-ca-islamic-umalqura-nu-arab", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }),
    weekday: new Intl.DateTimeFormat("ar", { weekday: "long" }),
  },
};

function getLabel(locale: Locale, era: string) {
  const now = new Date();
  const parts = FORMATS[locale].hijri.formatToParts(now);
  const get = (type: string) => parts.find((p) => p.type === type)?.value;
  return `${get("day")} ${get("month")} ${get("year")} ${era} · ${FORMATS[locale].weekday.format(now)}`;
}

const subscribe = () => () => {};

export default function TodayLabel() {
  const { locale, t } = useI18n();
  const label = useSyncExternalStore(
    subscribe,
    () => getLabel(locale, t.greeting.era),
    () => "",
  );
  return <>{label}</>;
}

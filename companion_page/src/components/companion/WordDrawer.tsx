import { useState } from "react";
import {
  fansalakhaLaneHtml,
  lane,
  richWords,
  words,
  type DictKey,
} from "@/data/companion";
import Icon from "./Icon";

const tabs = {
  root: "Root",
  occurrences: "Occurrences",
  lexicon: "Lexicon",
  arabiclex: "Arabic Lexicon",
  grammar: "Grammar",
};
const dicts: Record<DictKey, string> = {
  lisan: "لسان العرب",
  maqayis: "مقاييس اللغة",
  raghib: "مفردات الراغب",
};
const box = "rounded-xl border border-gold/25 bg-card-bg p-4 space-y-3";

interface Props {
  wordKey: string;
  open: boolean;
  session: number;
  onClose: () => void;
}

export default function WordDrawer({ wordKey, open, session, onClose }: Props) {
  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-50 bg-charcoal/50 backdrop-blur-xs"
          onClick={onClose}
        />
      )}
      <div
        role="dialog"
        aria-label="Word iExplorer"
        //top-[50px]
        className={`fixed inset-x-0  z-50 mx-auto flex h-[82vh] bottom-0 max-w-[480px] flex-col overflow-hidden rounded-t-2xl border-t-2 border-gold bg-[#FAF7EE] shadow-2xl transition-all duration-250 ${open ? "" : "invisible translate-y-full"}`}
      >
        {/* key resets the tabs every time a word is opened */}
        <DrawerContent key={session} wordKey={wordKey} onClose={onClose} />
      </div>
    </>
  );
}

function DrawerContent({
  wordKey,
  onClose,
}: {
  wordKey: string;
  onClose: () => void;
}) {
  const [tab, setTab] = useState<keyof typeof tabs>("root");
  const [dict, setDict] = useState<DictKey>("lisan");
  const word = words[wordKey];
  const rich = richWords[wordKey];
  const info = lane[wordKey];
  const spacedRoot = word.root.replace(/\s*-\s*/g, " ");
  const derived = rich?.derived ?? [
    { arabic: word.ar, meaning: word.gloss, count: "1×" },
  ];
  const occurrences = rich?.occList ?? [
    { ref: "Al-A‘rāf 7:175–178", word: word.ar },
  ];
  const grammar = rich?.grammar ?? {
    pos: word.grammar,
    lemma: word.ar,
    tiles: [
      { label: "Root", value: word.root },
      { label: "Transliteration", value: word.tr },
      { label: "Meaning", value: word.gloss },
      { label: "Context", value: "Surah 7:175–178" },
    ],
  };

  return (
    <>
      <div className="shrink-0 space-y-3 border-b border-gold/25 bg-card-bg px-4 py-3">
        <div className="flex items-center justify-between font-sans">
          <span className="text-[11px] font-bold uppercase tracking-wider">
            Word Explorer
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex size-7 items-center justify-center rounded-full text-charcoal-muted hover:bg-[#EFE7D8]"
          >
            <Icon name="close" className="!text-[17px]" />
          </button>
        </div>
        <div className="flex items-baseline gap-2.5">
          <span dir="rtl" className="font-arabic text-3xl font-bold">
            {word.ar}
          </span>
          <span className="font-sans text-xs text-charcoal-subtle">
            Root:{" "}
            <b className="font-arabic text-sm text-charcoal">{word.root}</b>
          </span>
        </div>
        <div className="flex gap-1.5 overflow-x-auto border-t border-gold/20 pt-2.5 font-sans text-xs font-medium">
          {(Object.keys(tabs) as (keyof typeof tabs)[]).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`whitespace-nowrap rounded-full px-2.5 py-1 ${tab === t ? "bg-primary text-white" : "text-charcoal-muted hover:bg-[#EFE7D8]"}`}
            >
              {tabs[t]}
            </button>
          ))}
        </div>
      </div>

      <div className="min-h-0 flex-1 space-y-3 overflow-y-auto p-4 pb-10">
        {tab === "root" && (
          <div className={box}>
            <div className="flex items-center gap-2.5 border-b border-gold/20 pb-2.5">
              <span className="font-arabic text-2xl font-bold">
                {word.root}
              </span>
              <span className="text-sm font-semibold text-charcoal-muted">
                {rich?.rootTr ?? word.tr}
              </span>
            </div>
            <p className="font-sans text-xs text-charcoal-muted">
              {rich?.occText ?? word.occurrences}
            </p>
            <p className="font-sans text-[10px] font-bold uppercase tracking-wider text-charcoal-subtle">
              Derived Forms in Quran
            </p>
            {derived.map((d) => (
              <div
                key={d.arabic}
                className="flex items-center justify-between gap-3 rounded-lg border border-gold/25 bg-[#EFE7D8]/60 px-3 py-2"
              >
                <div className="flex items-baseline gap-2.5">
                  <span dir="rtl" className="font-arabic font-bold">
                    {d.arabic}
                  </span>
                  <span className="text-xs text-charcoal-muted">
                    {d.meaning}
                  </span>
                </div>
                <span className="font-mono text-[11px] text-charcoal-subtle">
                  {d.count}
                </span>
              </div>
            ))}
          </div>
        )}

        {tab === "occurrences" && (
          <>
            <div className="flex justify-between font-sans text-[11px]">
              <span className="font-semibold uppercase tracking-wider text-primary">
                Occurrences in the Quran
              </span>
              <span className="text-charcoal-subtle">
                {rich?.occBadge ?? "Surah 7:175–178"}
              </span>
            </div>
            {occurrences.map((o, i) => (
              <div
                key={o.ref}
                className="flex items-center gap-2 rounded-xl border border-gold/30 bg-card-bg p-2.5 text-xs"
              >
                <span className="font-mono text-[11px] text-charcoal-subtle">
                  {i + 1}.
                </span>
                <span className="font-medium">{o.ref}</span>
                <span className="font-arabic text-sm font-bold text-primary">
                  {o.word}
                </span>
              </div>
            ))}
            {!rich && (
              <p className={`${box} text-xs text-charcoal-muted`}>
                {word.occurrences}
              </p>
            )}
          </>
        )}

        {tab === "lexicon" && (
          <>
            <div
              className={`${box} flex items-center justify-between !space-y-0`}
            >
              <span className="font-sans text-[11px] font-bold uppercase tracking-wider text-primary">
                Lane&apos;s Arabic-English Lexicon
              </span>
              <span className="font-arabic text-lg font-bold text-primary">
                {spacedRoot}
              </span>
            </div>
            <div className={`${box} text-xs leading-relaxed`}>
              {wordKey === "fansalakha" ? (
                // Trusted, hardcoded markup. Never pass API or user content here.
                <div dangerouslySetInnerHTML={{ __html: fansalakhaLaneHtml }} />
              ) : info?.entries ? (
                info.entries.map((entry) => (
                  <div key={entry.title} className="space-y-2">
                    <h4 className="border-b border-border-gold/40 pb-1.5 font-sans font-bold text-primary">
                      {entry.title}
                    </h4>
                    {entry.content.map((p) => (
                      <p
                        key={p}
                        className="border-l-2 border-gold/40 pl-2 italic"
                      >
                        {p}
                      </p>
                    ))}
                  </div>
                ))
              ) : (
                <p className="border-l-2 border-gold/40 pl-2 italic">
                  “{word.lexicon} — Classical Arabic root {word.root}.”
                </p>
              )}
            </div>
          </>
        )}

        {tab === "arabiclex" && (
          <>
            <div className="flex gap-2 overflow-x-auto font-sans text-xs">
              {(Object.keys(dicts) as DictKey[]).map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDict(d)}
                  className={`whitespace-nowrap rounded-lg border bg-card-bg px-2.5 py-1 ${dict === d ? "border-primary/30 font-medium text-primary" : "border-gold/35"}`}
                >
                  {dicts[d]}
                </button>
              ))}
            </div>
            <div className={box}>
              <p
                dir="rtl"
                className="border-b border-gold/20 pb-2 font-mono text-[11px] text-charcoal-subtle"
              >
                مادة: {spacedRoot}
              </p>
              {rich ? (
                <div
                  dir="rtl"
                  className="space-y-3 font-arabic text-sm leading-[2.3]"
                  dangerouslySetInnerHTML={{ __html: rich.arLex[dict] }}
                />
              ) : (
                <>
                  <p dir="rtl" className="font-arabic font-bold text-primary">
                    {word.ar} ({word.root})
                  </p>
                  <p className="text-xs text-charcoal-muted">{word.lexicon}</p>
                </>
              )}
            </div>
          </>
        )}

        {tab === "grammar" && (
          <div className={box}>
            <div className="flex justify-between gap-4 border-b border-gold/20 pb-3 font-sans">
              <div>
                <span className="block text-[10px] font-semibold uppercase tracking-wider text-charcoal-subtle">
                  Part of Speech
                </span>
                <span className="text-sm font-semibold">{grammar.pos}</span>
              </div>
              <span
                dir="rtl"
                className="font-arabic text-xl font-bold text-primary"
              >
                {grammar.lemma}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2 font-sans text-[11px]">
              {grammar.tiles.map((t) => (
                <div
                  key={t.label}
                  className="rounded-lg border border-gold/25 bg-[#EFE7D8]/70 p-2.5"
                >
                  <span className="block text-[10px] text-charcoal-subtle">
                    {t.label}
                  </span>
                  <span className="font-medium">{t.value}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}

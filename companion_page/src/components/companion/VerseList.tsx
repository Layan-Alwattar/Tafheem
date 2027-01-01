import { verses } from "@/data/companion";
import Icon from "./Icon";

interface Props {
  selectedId?: string;
  onInspect: (key: string, id: string, rect: DOMRect) => void;
}

export default function VerseList({ selectedId, onInspect }: Props) {
  return (
    <section className="space-y-4">
      <p className="flex items-center gap-1 px-1 font-sans text-xs text-charcoal-muted ">
        <Icon name="touch_app" className="!text-[30px] text-primary" />{" "}
        <span className="text-sm">Tap any word to inspect</span>
      </p>
      <div className="divide-y divide-border-gold/35 rounded-xl border border-border-gold bg-card-bg shadow-xs">
        {verses.map((verse) => (
          <article key={verse.ref} className="space-y-3 p-4 sm:p-5">
            <div className="font-mono text-[11px] font-semibold text-primary">
              {verse.ref}
            </div>
            <div
              dir="rtl"
              className="flex flex-wrap items-center gap-1 font-arabic text-[23px] leading-[2.1] sm:text-[25px]"
            >
              {verse.tokens.map((t, i) => {
                const id = `${verse.ref}-${i}`;
                const look =
                  selectedId === id
                    ? "selected"
                    : t.highlight
                      ? "border-b border-primary bg-gold/20 font-bold text-primary"
                      : "hover:bg-gold-light";
                return (
                  <button
                    key={id}
                    type="button"
                    className={`word-token rounded px-1.5 py-0.5 ${look}`}
                    onClick={(e) =>
                      onInspect(
                        t.key,
                        id,
                        e.currentTarget.getBoundingClientRect(),
                      )
                    }
                  >
                    {t.ar}
                  </button>
                );
              })}
              <span className="select-none px-1 text-xl text-gold">
                {verse.end}
              </span>
            </div>
            <p className="text-[16px] leading-relaxed text-charcoal-muted">
              {verse.translation}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

import { useState, useSyncExternalStore } from "react";
import { coreWords } from "@/data/companion";
import Icon from "./Icon";

const STORE = "tafheem_gathering_note_1";
const subscribe = (notify: () => void) => {
  window.addEventListener("note", notify);
  return () => window.removeEventListener("note", notify);
};
const readNote = () => localStorage.getItem(STORE) ?? "";

const card = "space-y-2.5 rounded-xl border border-border-gold bg-card-bg p-4 shadow-2xs";
const heading = "font-sans text-xs font-bold uppercase tracking-wider text-primary";
const field = "w-full resize-none rounded-lg border border-border-gold/60 bg-cream-bg p-3 text-xs leading-relaxed placeholder:text-charcoal-subtle focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary";

export default function Reflections({ onOpenWord }: { onOpenWord: (key: string) => void }) {
  const note = useSyncExternalStore(subscribe, readNote, () => "");
  const [feedback, setFeedback] = useState("");
  const [sent, setSent] = useState(false);

  const saveNote = (value: string) => {
    localStorage.setItem(STORE, value);
    window.dispatchEvent(new Event("note"));
  };

  return (
    <section className="space-y-4">
      <div className="space-y-1.5">
        <div className="flex justify-between px-1">
          <span className={`${heading} !text-[11px]`}>Core Words</span>
          <span className="font-sans text-[10px] text-charcoal-subtle">Tap to inspect</span>
        </div>
        <div className="flex gap-2 overflow-x-auto py-0.5">
          {coreWords.map((w) => (
            <button key={w.key} type="button" onClick={() => onOpenWord(w.key)}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-gold bg-card-bg px-3 py-1.5 text-primary hover:bg-gold-light">
              <span className="font-arabic text-[16px]">{w.ar}</span>
              <span className="text-[11px] italic text-charcoal-muted">{w.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex justify-between px-1 font-sans text-[11px] text-charcoal-muted">
        <span className="italic">Completely Private</span>
        <span className="flex items-center gap-1 font-semibold text-primary">
          <Icon name="cloud_done" className="!text-[13px] text-emerald-600" /> {note ? "Saved to device" : "Auto-save ready"}
        </span>
      </div>

      <div className={card}>
        <h3 className={heading}>Your Reflections</h3>
        <p className="text-xs leading-relaxed text-charcoal-muted">Use this space to capture what stood out to you during today’s gathering.</p>
        <textarea rows={7} value={note} onChange={(e) => saveNote(e.target.value)} placeholder="Write your thoughts here..." className={field} />
        <p className="text-right font-mono text-[10px] text-charcoal-subtle">{note.length} characters</p>
      </div>

      <div className={card}>
        <h3 className={heading}>Anonymous Gathering Feedback</h3>
        <p className="text-xs text-charcoal-muted">No name or email required. Share feedback for this session to help us improve future study gatherings.</p>
        <textarea rows={2} value={feedback} disabled={sent} onChange={(e) => setFeedback(e.target.value)}
          placeholder="e.g. 'Loved the root breakdown — need more discussion time.'" className={field} />
        {sent ? (
          <p className="flex items-center gap-1 font-sans text-xs font-semibold text-emerald-700">
            <Icon name="check_circle" className="!text-[14px]" /> Received with gratitude.
          </p>
        ) : (
          <button type="button" onClick={() => feedback.trim() && setSent(true)}
            className="rounded-lg bg-primary px-3.5 py-1.5 font-sans text-xs font-semibold text-white hover:bg-primary-deep">
            Send anonymously
          </button>
        )}
      </div>

      <div className="space-y-1 pt-3 text-center text-xs text-charcoal-subtle">
        <p className="italic">This is a small preview of Tafheem—sign up for launch updates below.</p>
        <a href="https://tafheem.io" target="_blank" rel="noopener noreferrer" className="font-sans font-semibold text-primary underline underline-offset-2 hover:text-gold">tafheem.io</a>
      </div>
    </section>
  );
}

import { words } from "@/data/companion";

export interface Popup { key: string; id: string; top: number; left: number }

export default function WordPopup({ popup, onDeepDive, onClose }: { popup: Popup; onDeepDive: (key: string) => void; onClose: () => void }) {
  const word = words[popup.key];
  return (
    <div data-popup style={{ top: popup.top, left: popup.left }} className="fixed z-50 w-[270px] rounded-xl border border-gold bg-card-bg p-3 shadow-xl">
      <div className="mb-1.5 flex items-center justify-between border-b border-border-gold/40 pb-1">
        <span className="font-arabic text-[20px] font-bold text-primary">{word.ar}</span>
        <span className="rounded bg-primary px-1.5 py-0.5 font-mono text-[10px] font-semibold text-white">{word.root}</span>
      </div>
      <p className="text-[10.5px] italic text-charcoal-subtle">{word.tr}</p>
      <p className="py-1 text-xs font-medium">{word.gloss}</p>
      <div className="mt-1 flex justify-between border-t border-border-gold/30 pt-1.5 font-sans">
        <button type="button" className="text-xs font-bold text-primary hover:text-gold" onClick={() => onDeepDive(popup.key)}>Root Breakdown →</button>
        <button type="button" className="px-1 text-[11px] text-charcoal-subtle hover:text-charcoal" onClick={onClose}>Close</button>
      </div>
    </div>
  );
}

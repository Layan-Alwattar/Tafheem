"use client";

import { useEffect, useState } from "react";
import BottomNav, { type View } from "@/components/companion/BottomNav";
import Header from "@/components/companion/Header";
import Reflections from "@/components/companion/Reflections";
import VerseList from "@/components/companion/VerseList";
import WordDrawer from "@/components/companion/WordDrawer";
import WordPopup, { type Popup } from "@/components/companion/WordPopup";

export default function CompanionPage() {
  const [view, setView] = useState<View>("verses");
  const [popup, setPopup] = useState<Popup | null>(null);
  const [drawer, setDrawer] = useState({ key: "fansalakha", open: false, session: 0 });

  const openDrawer = (key: string) => {
    setPopup(null);
    setDrawer((d) => ({ key, open: true, session: d.session + 1 }));
  };
  const closeDrawer = () => setDrawer((d) => ({ ...d, open: false }));

  const inspect = (key: string, id: string, rect: DOMRect) => {
    const top = rect.top - 153 < 64 ? rect.bottom + 8 : rect.top - 153;
    const left = Math.max(10, Math.min(rect.left - 20, window.innerWidth - 280));
    setPopup({ key, id, top, left });
  };

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!(e.target as Element).closest("[data-popup], .word-token")) setPopup(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setPopup(null);
      setDrawer((d) => ({ ...d, open: false }));
    };
    document.addEventListener("click", onClick);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawer.open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [drawer.open]);

  return (
    <div dir="ltr" className="no-scrollbar min-h-screen bg-cream-bg font-serif-body text-charcoal antialiased selection:bg-gold/30 selection:text-primary">
      <Header />
      <main className="mx-auto w-full max-w-[480px] px-4 pt-16 pb-24">
        <div hidden={view !== "verses"}><VerseList selectedId={popup?.id} onInspect={inspect} /></div>
        <div hidden={view !== "reflections"}><Reflections onOpenWord={openDrawer} /></div>
      </main>
      {popup && <WordPopup popup={popup} onDeepDive={openDrawer} onClose={() => setPopup(null)} />}
      <WordDrawer wordKey={drawer.key} open={drawer.open} session={drawer.session} onClose={closeDrawer} />
      <BottomNav
        view={view}
        onChange={(v) => { setPopup(null); setView(v); window.scrollTo({ top: 0, behavior: "smooth" }); }}
      />
    </div>
  );
}

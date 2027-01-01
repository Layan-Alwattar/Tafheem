"use client";

import Link from "next/link";
import { useState } from "react";
import Header from "@/components/companion/Header";
import Icon from "@/components/companion/Icon";
import Guide from "@/components/intro/Guide";
import Preloader from "@/components/intro/Preloader";
import VerseIntro from "@/components/intro/VerseIntro";

export default function IntroPage() {
  const [run, setRun] = useState(0);

  return (
    <div
      dir="ltr"
      className="flex max-h-screen flex-col bg-cream-bg font-sans text-charcoal antialiased selection:bg-gold/30 selection:text-primary"
    >
      <Preloader run={run} />
      <Header position="relative" />
      <main className="mx-auto flex w-full max-w-[480px]  flex-col justify-between gap-1 px-5 py-2">
        <VerseIntro />
        <Guide />
        <Link
          href="/companion"
          className="mt-1 flex items-center justify-center gap-2 rounded-xl border border-gold bg-primary px-6 py-3.5 text-[16px] font-semibold text-white shadow-md transition-colors hover:bg-primary-deep"
        >
          Open Verses &amp; Study
          <Icon name="arrow_forward" className="text-[18px]! text-gold" />
        </Link>
      </main>
      <footer className="border-t border-gold/30 bg-card-bg/60 p-2 text-center text-[13px] text-charcoal-muted">
        <a className="font-semibold text-primary" href="https://tafheem.io">
          tafheem.io
        </a>
      </footer>
    </div>
  );
}

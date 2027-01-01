export default function VerseIntro() {
  return (
    <section className="space-y-5 pt-2 pb-1">
      <div className="flex items-center gap-3">
        <span className="h-px w-8 bg-gold" />
        <span className="text-[10px] font-bold uppercase tracking-widest text-antique-gold">
          Tadabbur Gathering
        </span>
      </div>

      <div className="space-y-1.5">
        <h1 className="font-headline text-[30px] font-bold leading-none tracking-tight text-primary">
          The Earthbound
          <br />
          <span className="font-medium italic text-primary-deep">Soul</span>
        </h1>
        <p className="pt-1 text-[14px] font-medium text-charcoal-muted">
          Surah Al-A‘rāf · Verses 175–178
        </p>
      </div>

      <div
        dir="rtl"
        className="space-y-1.5 border-r-2 border-gold py-1 pr-4 text-right"
      >
        <p className="font-arabic text-[15px] leading-relaxed">
          وَاتْلُ عَلَيْهِمْ نَبَأَ الَّذِي آتَيْنَاهُ آيَاتِنَا{" "}
          <span className="rounded border-b border-primary bg-gold/25 px-1.5 py-0.5 font-bold text-primary">
            فَانْسَلَخَ
          </span>{" "}
          مِنْهَا
        </p>
        <p
          dir="ltr"
          className="text-left font-serif-body text-[15px] italic text-charcoal-muted"
        >
          “...whom We gave Our signs, yet he detached himself from them.”
        </p>
      </div>
    </section>
  );
}

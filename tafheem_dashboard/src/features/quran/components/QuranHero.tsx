import { getI18n } from '@/i18n/server';
import ContinueReadingCard from './ContinueReadingCard';
import HeroSearch from './HeroSearch';

export default async function QuranHero() {
  const { t } = await getI18n();

  return (
    <section className="rounded-lg border border-brand-gold/80 shadow-gold-md py-8 px-6 sm:px-8 bg-hero">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-gold/15 border border-brand-gold/60 text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-gold-dark mb-3.5">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
            <span>{t.quran.badge}</span>
          </div>
          <h1 className="font-headline-md text-3xl sm:text-[40px] font-bold text-brand-heading tracking-tight leading-[1.15] text-balance">
            {t.quran.heroTitle}
          </h1>
          <p className="mt-2.5 font-serif-text text-[15px] text-on-surface-variant max-w-xl leading-relaxed text-pretty">
            {t.quran.heroBody}
          </p>
          <HeroSearch />
        </div>

        <div className="lg:col-span-5">
          <ContinueReadingCard />
        </div>
      </div>
    </section>
  );
}

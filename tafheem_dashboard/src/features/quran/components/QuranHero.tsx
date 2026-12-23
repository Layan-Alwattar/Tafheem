import PageContainer from '@/components/PageContainer';
import { getI18n } from '@/i18n/server';
import ContinueReadingCard from './ContinueReadingCard';
import HeroSearch from './HeroSearch';

/** Full-width maroon band; the content inside lines up with the header and directory (max-w-7xl). */
export default async function QuranHero() {
  const { t } = await getI18n();

  return (
    <section className="relative border-b border-brand-gold/40 bg-hero-maroon text-hero-text">
      {/* soft gold glow, mirrored in RTL */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden rtl:-scale-x-100"
        style={{
          background:
            'radial-gradient(circle at 82% 18%, rgba(219, 188, 71, 0.18), transparent 52%), radial-gradient(circle at 12% 85%, rgba(219, 188, 71, 0.10), transparent 45%)',
        }}
      />

      <PageContainer width="wide" className="relative py-10 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-hero-badge/75 border border-brand-gold/60 text-[11px] font-semibold uppercase tracking-[0.14em] rtl:tracking-normal text-hero-gold mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
              <span>{t.quran.badge}</span>
            </div>

            <h1 className="font-headline-md text-3xl sm:text-[42px] font-bold text-hero-text tracking-tight leading-[1.13] text-balance">
              {t.quran.heroTitle}
            </h1>
            <p className="mt-3 text-[15px] text-hero-text-muted max-w-xl leading-relaxed text-pretty">
              {t.quran.heroBody}
            </p>

            <HeroSearch />
          </div>

          <div className="lg:col-span-5">
            <ContinueReadingCard />
          </div>
        </div>
      </PageContainer>
    </section>
  );
}

import Link from 'next/link';
import PageContainer from '@/components/PageContainer';
import { getI18n } from '@/i18n/server';

// Not found page (error 404)
export default async function NotFound() {
  const { t } = await getI18n();

  return (
    <PageContainer className="py-24 text-center space-y-4">
      <p className="text-brand-gold-dark font-semibold text-[11px] tracking-wider uppercase">
        {t.notFound.eyebrow}
      </p>
      <h1 className="font-headline-md text-brand-heading font-bold text-2xl">{t.notFound.title}</h1>
      <p className="font-serif-text text-on-surface-variant">{t.notFound.body}</p>
      <Link
        href="/"
        className="inline-flex items-center px-4 py-2 bg-brand-maroon text-white border border-brand-gold/80 rounded-lg font-semibold hover:bg-brand-maroon-dark transition-colors text-[12px]"
      >
        {t.notFound.back}
      </Link>
    </PageContainer>
  );
}

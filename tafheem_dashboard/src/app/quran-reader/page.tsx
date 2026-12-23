import PageContainer from '@/components/PageContainer';
import QuranHero from '@/features/quran/components/QuranHero';
import SurahDirectory from '@/features/quran/components/SurahDirectory';
import { QuranSearchProvider } from '@/features/quran/components/QuranSearchProvider';

export default function QuranDashboardPage() {
  return (
    <QuranSearchProvider>
      <QuranHero />
      <PageContainer width="wide" className="pt-10">
        <SurahDirectory />
      </PageContainer>
    </QuranSearchProvider>
  );
}

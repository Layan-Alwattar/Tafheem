import QuranHero from '@/features/quran/components/QuranHero';
import RootOfTheDayCard from '@/features/quran/components/RootOfTheDayCard';
import SavedReflectionsCard from '@/features/quran/components/SavedReflectionsCard';
import SurahDirectory from '@/features/quran/components/SurahDirectory';
import { QuranSearchProvider } from '@/features/quran/components/QuranSearchProvider';

export default function QuranDashboardPage() {
  return (
    <QuranSearchProvider>
      <div className="space-y-6">
        <QuranHero />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <RootOfTheDayCard />
          <SavedReflectionsCard />
        </div>
        <SurahDirectory />
      </div>
    </QuranSearchProvider>
  );
}

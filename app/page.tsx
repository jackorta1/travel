import { HeroSection } from "@/components/home/HeroSection";
import { VisaSearchForm } from "@/components/home/VisaSearchForm";
import { RecentSearches } from "@/components/home/RecentSearches";
import { SavedCountries } from "@/components/home/SavedCountries";

export default function HomePage() {
  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <HeroSection />
      <VisaSearchForm />
      <RecentSearches />
      <SavedCountries />
    </div>
  );
}

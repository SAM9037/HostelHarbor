import Navigation from "@/components/Navigation";
import HeroSearch from "@/components/HeroSearch";
import FilterBar from "@/components/FilterBar";
import PropertyGrid from "@/components/PropertyGrid";
import Footer from "@/components/Footer";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <HeroSearch />
      <FilterBar />
      <PropertyGrid />
      <Footer />
    </div>
  );
}

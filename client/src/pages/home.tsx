import { useAuth } from "@/hooks/useAuth";
import Navigation from "@/components/Navigation";
import HeroSearch from "@/components/HeroSearch";
import FilterBar from "@/components/FilterBar";
import PropertyGrid from "@/components/PropertyGrid";
import Footer from "@/components/Footer";

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <HeroSearch />
      <FilterBar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="mb-6">
          <h2 className="text-2xl font-semibold text-foreground">
            Welcome back, {(user as any)?.firstName || 'Guest'}!
          </h2>
          <p className="text-muted-foreground">Find your next perfect stay</p>
        </div>
      </div>
      <PropertyGrid />
      <Footer />
    </div>
  );
}

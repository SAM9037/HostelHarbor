import { useState } from "react";
import { Button } from "@/components/ui/button";
import { 
  Bed, 
  GraduationCap, 
  Users, 
  User, 
  Wifi, 
  UtensilsCrossed, 
  SlidersHorizontal,
  Map
} from "lucide-react";

const filters = [
  { id: "all", icon: Bed, label: "All", active: true },
  { id: "student", icon: GraduationCap, label: "Student Housing" },
  { id: "shared", icon: Users, label: "Shared Rooms" },
  { id: "private", icon: User, label: "Private Rooms" },
  { id: "wifi", icon: Wifi, label: "WiFi" },
  { id: "meals", icon: UtensilsCrossed, label: "Meals" },
];

export default function FilterBar() {
  const [activeFilter, setActiveFilter] = useState("all");

  const handleFilterClick = (filterId: string) => {
    setActiveFilter(filterId);
    // TODO: Implement filter functionality
    console.log("Filter clicked:", filterId);
  };

  return (
    <section className="bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4 overflow-x-auto">
            {filters.map((filter) => {
              const Icon = filter.icon;
              const isActive = activeFilter === filter.id;
              
              return (
                <Button
                  key={filter.id}
                  variant={isActive ? "default" : "secondary"}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                    isActive 
                      ? "bg-primary text-primary-foreground hover:bg-primary/90" 
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  }`}
                  onClick={() => handleFilterClick(filter.id)}
                  data-testid={`filter-${filter.id}`}
                >
                  <Icon size={16} />
                  <span>{filter.label}</span>
                </Button>
              );
            })}
          </div>
          
          <div className="flex items-center space-x-4">
            <Button 
              variant="outline" 
              className="flex items-center space-x-2 px-4 py-2 border border-border rounded-xl text-sm font-medium hover:bg-muted transition-colors"
              data-testid="button-filters"
            >
              <SlidersHorizontal size={16} />
              <span>Filters</span>
            </Button>
            <Button 
              variant="outline"
              className="flex items-center space-x-2 px-4 py-2 border border-border rounded-xl text-sm font-medium hover:bg-muted transition-colors"
              data-testid="button-map"
            >
              <Map size={16} />
              <span>Map</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

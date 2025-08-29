import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import PropertyCard from "./PropertyCard";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import type { Property } from "@shared/schema";

export default function PropertyGrid() {
  const [searchParams, setSearchParams] = useState({
    search: "",
    propertyType: "",
    roomType: "",
  });

  const { data: properties = [], isLoading, error } = useQuery<Property[]>({
    queryKey: ["/api/properties", searchParams],
  });

  if (error) {
    return (
      <section className="bg-background py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-2xl font-semibold text-foreground mb-4">
              Something went wrong
            </h2>
            <p className="text-muted-foreground">
              Unable to load properties. Please try again later.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-background py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <h2 className="text-2xl font-semibold text-foreground mb-2" data-testid="text-results-title">
            {isLoading ? "Loading..." : `${properties.length}+ stays available`}
          </h2>
          <p className="text-muted-foreground">
            Stays with great reviews and top-rated hosts
          </p>
        </div>
        
        {/* Property Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, index) => (
              <div key={index} className="space-y-3">
                <Skeleton className="h-64 w-full rounded-xl" />
                <div className="space-y-2">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                  <Skeleton className="h-4 w-1/4" />
                </div>
              </div>
            ))}
          </div>
        ) : properties.length === 0 ? (
          <div className="text-center py-12">
            <h3 className="text-xl font-semibold text-foreground mb-4">No properties found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search criteria or browse all available properties.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {properties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        )}
        
        {!isLoading && properties.length > 0 && (
          <div className="text-center mt-12">
            <Button 
              variant="secondary"
              className="bg-foreground text-background px-8 py-3 rounded-xl font-medium hover:bg-foreground/90 transition-all"
              data-testid="button-load-more"
            >
              Continue exploring
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}

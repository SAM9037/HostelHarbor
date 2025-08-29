import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Heart, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Property } from "@shared/schema";

interface PropertyCardProps {
  property: Property;
}

export default function PropertyCard({ property }: PropertyCardProps) {
  const [, setLocation] = useLocation();
  const [isFavorited, setIsFavorited] = useState(false);

  const handleCardClick = () => {
    setLocation(`/property/${property.id}`);
  };

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsFavorited(!isFavorited);
    // TODO: Implement favorite functionality
  };

  const mainImage = property.images?.[0] || "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?ixlib=rb-4.0.3";

  return (
    <div 
      className="property-card group cursor-pointer"
      onClick={handleCardClick}
      data-testid={`card-property-${property.id}`}
    >
      <div className="relative">
        <img 
          src={mainImage}
          alt={property.title}
          className="w-full h-64 object-cover rounded-xl" 
          data-testid={`img-property-${property.id}`}
        />
        <Button
          variant="ghost"
          size="sm"
          className="absolute top-3 right-3 w-8 h-8 bg-background/80 rounded-full flex items-center justify-center hover:scale-110 transition-transform p-0"
          onClick={handleFavoriteClick}
          data-testid={`button-favorite-${property.id}`}
        >
          <Heart 
            className={cn(
              "h-4 w-4",
              isFavorited ? "fill-primary text-primary" : "text-foreground"
            )}
          />
        </Button>
        
        {property.reviewCount && property.reviewCount > 50 && (
          <div className="absolute bottom-3 left-3">
            <span className="bg-background text-foreground px-2 py-1 rounded-lg text-xs font-medium">
              Superhost
            </span>
          </div>
        )}
        
        {property.createdAt && new Date().getTime() - new Date(property.createdAt).getTime() < 30 * 24 * 60 * 60 * 1000 && (
          <div className="absolute bottom-3 left-3">
            <span className="bg-accent text-accent-foreground px-2 py-1 rounded-lg text-xs font-medium">
              New
            </span>
          </div>
        )}
      </div>
      
      <div className="pt-3">
        <div className="flex items-start justify-between mb-1">
          <h3 
            className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1"
            data-testid={`text-title-${property.id}`}
          >
            {property.title}
          </h3>
          <div className="flex items-center">
            <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
            <span 
              className="text-sm text-foreground ml-1"
              data-testid={`text-rating-${property.id}`}
            >
              {parseFloat(property.rating || "0").toFixed(1)}
            </span>
          </div>
        </div>
        <p 
          className="text-muted-foreground text-sm mb-1"
          data-testid={`text-location-${property.id}`}
        >
          {property.location}
        </p>
        <p 
          className="text-muted-foreground text-sm mb-2"
          data-testid={`text-city-${property.id}`}
        >
          {property.city}, {property.state}
        </p>
        <div className="flex items-baseline">
          <span 
            className="font-semibold text-foreground"
            data-testid={`text-price-${property.id}`}
          >
            ₹{property.pricePerMonth}
          </span>
          <span className="text-muted-foreground text-sm ml-1">per month</span>
        </div>
      </div>
    </div>
  );
}

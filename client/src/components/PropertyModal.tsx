import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { X, Star, Wifi, UtensilsCrossed, Snowflake, Shield, Car, Shirt } from "lucide-react";
import type { Property, Review } from "@shared/schema";

interface PropertyModalProps {
  property: Property;
  isOpen: boolean;
  onClose: () => void;
}

export default function PropertyModal({ property, isOpen, onClose }: PropertyModalProps) {
  const [, setLocation] = useLocation();
  const { isAuthenticated } = useAuth();
  const { toast } = useToast();
  
  const [bookingData, setBookingData] = useState({
    moveInDate: "",
    duration: "6",
    occupancy: "single",
  });

  const { data: reviews = [], isLoading: reviewsLoading } = useQuery<Review[]>({
    queryKey: ["/api/properties", property.id, "reviews"],
    enabled: !!property.id,
  });

  const createBookingMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await apiRequest("POST", "/api/bookings", data);
      return response.json();
    },
    onSuccess: (booking) => {
      toast({
        title: "Booking Created",
        description: "Redirecting to payment...",
      });
      setLocation(`/checkout/${booking.id}`);
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Booking Failed",
        description: "Please try again later",
        variant: "destructive",
      });
    },
  });

  const handleReserve = () => {
    if (!isAuthenticated) {
      window.location.href = "/api/login";
      return;
    }

    if (!bookingData.moveInDate) {
      toast({
        title: "Missing Information",
        description: "Please select a move-in date",
        variant: "destructive",
      });
      return;
    }

    const totalAmount = parseFloat(property.pricePerMonth) + parseFloat(property.securityDeposit) + 500; // Service fee

    createBookingMutation.mutate({
      propertyId: property.id,
      moveInDate: new Date(bookingData.moveInDate),
      duration: parseInt(bookingData.duration),
      occupancy: bookingData.occupancy,
      totalAmount,
    });
  };

  const amenityIcons = {
    'Fast WiFi': Wifi,
    'Meals included': UtensilsCrossed,
    'Air conditioning': Snowflake,
    '24/7 security': Shield,
    'Free parking': Car,
    'Laundry service': Shirt,
  };

  const totalAmount = parseFloat(property.pricePerMonth) + parseFloat(property.securityDeposit) + 500;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto p-0">
        <DialogHeader className="sticky top-0 bg-background border-b border-border p-4 flex flex-row items-center justify-between">
          <DialogTitle data-testid="text-property-modal-title">{property.title}</DialogTitle>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={onClose}
            className="p-2 hover:bg-muted rounded-full transition-colors"
            data-testid="button-close-modal"
          >
            <X className="h-4 w-4 text-muted-foreground" />
          </Button>
        </DialogHeader>
        
        <div className="p-6">
          {/* Image Gallery */}
          <div className="grid grid-cols-4 gap-2 mb-6 h-96">
            <div className="col-span-2 row-span-2">
              <img 
                src={property.images?.[0] || "https://images.unsplash.com/photo-1555854877-bab0e564b8d5"}
                alt="Main property view" 
                className="w-full h-full object-cover rounded-xl" 
                data-testid="img-property-main"
              />
            </div>
            {property.images?.slice(1, 5).map((image, index) => (
              <img 
                key={index}
                src={image}
                alt={`Property view ${index + 2}`} 
                className="w-full h-full object-cover rounded-xl" 
                data-testid={`img-property-gallery-${index}`}
              />
            ))}
          </div>

          <div className="grid grid-cols-3 gap-8">
            {/* Property Details */}
            <div className="col-span-2">
              <div className="mb-6">
                <h3 className="text-2xl font-semibold mb-2" data-testid="text-property-title">
                  {property.title}
                </h3>
                <div className="flex items-center space-x-4 text-muted-foreground mb-4">
                  <span data-testid="text-capacity">{property.capacity} beds</span>
                  <span data-testid="text-property-type">{property.propertyType}</span>
                  <span data-testid="text-room-type">{property.roomType} room</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
                    <i className="fas fa-user text-muted-foreground text-sm"></i>
                  </div>
                  <div>
                    <p className="font-medium" data-testid="text-host">Hosted by Host</p>
                    <p className="text-sm text-muted-foreground">Superhost · 3 years hosting</p>
                  </div>
                </div>
              </div>

              <div className="border-t border-border pt-6 mb-6">
                <h4 className="font-semibold mb-4">About this place</h4>
                <p className="text-muted-foreground" data-testid="text-description">
                  {property.description}
                </p>
              </div>

              <div className="border-t border-border pt-6 mb-6">
                <h4 className="font-semibold mb-4">What this place offers</h4>
                <div className="grid grid-cols-2 gap-4">
                  {property.amenities?.map((amenity, index) => {
                    const IconComponent = amenityIcons[amenity as keyof typeof amenityIcons] || Wifi;
                    return (
                      <div key={index} className="flex items-center space-x-3">
                        <IconComponent className="h-5 w-5 text-muted-foreground" />
                        <span data-testid={`text-amenity-${index}`}>{amenity}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Reviews Section */}
              <div className="border-t border-border pt-6">
                <div className="flex items-center space-x-4 mb-6">
                  <Star className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                  <span className="text-xl font-semibold" data-testid="text-reviews-summary">
                    {parseFloat(property.rating || "0").toFixed(1)} · {property.reviewCount} reviews
                  </span>
                </div>
                
                {reviewsLoading ? (
                  <div className="space-y-6">
                    {Array.from({ length: 3 }).map((_, index) => (
                      <div key={index} className="flex space-x-4">
                        <Skeleton className="w-10 h-10 rounded-full" />
                        <div className="space-y-2 flex-1">
                          <Skeleton className="h-4 w-32" />
                          <Skeleton className="h-16 w-full" />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-6">
                    {reviews.slice(0, 3).map((review, index) => (
                      <div key={review.id} className="flex space-x-4">
                        <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center">
                          <i className="fas fa-user text-muted-foreground"></i>
                        </div>
                        <div>
                          <div className="flex items-center space-x-2 mb-1">
                            <span className="font-medium" data-testid={`text-reviewer-${index}`}>
                              Guest
                            </span>
                            <span className="text-muted-foreground text-sm" data-testid={`text-review-date-${index}`}>
                              {new Date(review.createdAt!).toLocaleDateString()}
                            </span>
                          </div>
                          <p 
                            className="text-muted-foreground"
                            data-testid={`text-review-comment-${index}`}
                          >
                            {review.comment}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                
                {reviews.length > 3 && (
                  <Button 
                    variant="link" 
                    className="mt-6 text-primary font-medium p-0"
                    data-testid="button-show-all-reviews"
                  >
                    Show all {property.reviewCount} reviews
                  </Button>
                )}
              </div>
            </div>

            {/* Booking Sidebar */}
            <div className="col-span-1">
              <div className="border border-border rounded-xl p-6 sticky top-6">
                <div className="flex items-baseline justify-between mb-4">
                  <div>
                    <span className="text-2xl font-semibold" data-testid="text-price-per-month">
                      ₹{property.pricePerMonth}
                    </span>
                    <span className="text-muted-foreground"> per month</span>
                  </div>
                  <div className="flex items-center">
                    <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                    <span className="text-sm ml-1" data-testid="text-sidebar-rating">
                      {parseFloat(property.rating || "0").toFixed(1)}
                    </span>
                  </div>
                </div>

                <div className="space-y-4 mb-6">
                  <div>
                    <Label htmlFor="moveInDate" className="block text-xs font-semibold mb-1">
                      MOVE IN DATE
                    </Label>
                    <Input 
                      id="moveInDate"
                      type="date" 
                      value={bookingData.moveInDate}
                      onChange={(e) => setBookingData(prev => ({ ...prev, moveInDate: e.target.value }))}
                      className="w-full"
                      data-testid="input-move-in-date"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="duration" className="block text-xs font-semibold mb-1">
                      DURATION
                    </Label>
                    <Select 
                      value={bookingData.duration}
                      onValueChange={(value) => setBookingData(prev => ({ ...prev, duration: value }))}
                    >
                      <SelectTrigger data-testid="select-duration">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">1 month</SelectItem>
                        <SelectItem value="6">6 months</SelectItem>
                        <SelectItem value="12">1 year</SelectItem>
                        <SelectItem value="24">2 years</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <Label htmlFor="occupancy" className="block text-xs font-semibold mb-1">
                      OCCUPANCY
                    </Label>
                    <Select 
                      value={bookingData.occupancy}
                      onValueChange={(value) => setBookingData(prev => ({ ...prev, occupancy: value }))}
                    >
                      <SelectTrigger data-testid="select-occupancy">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="single">Single sharing</SelectItem>
                        <SelectItem value="double">Double sharing</SelectItem>
                        <SelectItem value="triple">Triple sharing</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Button 
                  className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-medium hover:bg-primary/90 transition-colors mb-4"
                  onClick={handleReserve}
                  disabled={createBookingMutation.isPending}
                  data-testid="button-reserve"
                >
                  {createBookingMutation.isPending ? "Processing..." : "Reserve now"}
                </Button>

                <p className="text-center text-sm text-muted-foreground mb-4">
                  You won't be charged yet
                </p>

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Monthly rent</span>
                    <span data-testid="text-monthly-rent">₹{property.pricePerMonth}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Security deposit</span>
                    <span data-testid="text-security-deposit">₹{property.securityDeposit}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Service fee</span>
                    <span data-testid="text-service-fee">₹500</span>
                  </div>
                  <div className="border-t border-border pt-2 flex justify-between font-semibold">
                    <span>Total</span>
                    <span data-testid="text-total">₹{totalAmount}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

import { useState } from "react";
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
import { Search } from "lucide-react";

export default function HeroSearch() {
  const [searchData, setSearchData] = useState({
    location: "",
    checkIn: "",
    checkOut: "",
    duration: "",
    occupancy: "",
  });

  const handleSearch = () => {
    // TODO: Implement search functionality
    console.log("Search data:", searchData);
  };

  return (
    <section className="bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4">
            Find your perfect
            <span className="text-primary"> hostel or PG</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover comfortable and affordable accommodations for students, travelers, and professionals
          </p>
        </div>
        
        {/* Search Bar */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-card border border-border rounded-2xl shadow-lg p-2">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
              {/* Location */}
              <div className="p-4 hover:bg-muted rounded-xl cursor-pointer transition-colors">
                <Label className="block text-xs font-semibold text-foreground mb-1">WHERE</Label>
                <Input 
                  type="text" 
                  placeholder="Search destinations" 
                  className="w-full bg-transparent border-none outline-none text-sm text-muted-foreground p-0 focus-visible:ring-0"
                  value={searchData.location}
                  onChange={(e) => setSearchData(prev => ({ ...prev, location: e.target.value }))}
                  data-testid="input-location"
                />
              </div>
              
              {/* Move In Date */}
              <div className="p-4 hover:bg-muted rounded-xl cursor-pointer transition-colors border-l border-border">
                <Label className="block text-xs font-semibold text-foreground mb-1">MOVE IN</Label>
                <Input 
                  type="date" 
                  className="w-full bg-transparent border-none outline-none text-sm text-muted-foreground p-0 focus-visible:ring-0"
                  value={searchData.checkIn}
                  onChange={(e) => setSearchData(prev => ({ ...prev, checkIn: e.target.value }))}
                  data-testid="input-checkin"
                />
              </div>
              
              {/* Duration */}
              <div className="p-4 hover:bg-muted rounded-xl cursor-pointer transition-colors border-l border-border">
                <Label className="block text-xs font-semibold text-foreground mb-1">DURATION</Label>
                <Select 
                  value={searchData.duration}
                  onValueChange={(value) => setSearchData(prev => ({ ...prev, duration: value }))}
                >
                  <SelectTrigger className="w-full bg-transparent border-none outline-none text-sm p-0 focus:ring-0">
                    <SelectValue placeholder="Select duration" />
                  </SelectTrigger>
                  <SelectContent data-testid="select-duration">
                    <SelectItem value="1">1 month</SelectItem>
                    <SelectItem value="6">6 months</SelectItem>
                    <SelectItem value="12">1 year</SelectItem>
                    <SelectItem value="24">2 years</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              {/* Occupancy & Search Button */}
              <div className="flex items-center">
                <div className="p-4 hover:bg-muted rounded-xl cursor-pointer transition-colors flex-1 border-l border-border">
                  <Label className="block text-xs font-semibold text-foreground mb-1">OCCUPANCY</Label>
                  <Select 
                    value={searchData.occupancy}
                    onValueChange={(value) => setSearchData(prev => ({ ...prev, occupancy: value }))}
                  >
                    <SelectTrigger className="w-full bg-transparent border-none outline-none text-sm p-0 focus:ring-0">
                      <SelectValue placeholder="Select sharing" />
                    </SelectTrigger>
                    <SelectContent data-testid="select-occupancy">
                      <SelectItem value="single">Single sharing</SelectItem>
                      <SelectItem value="double">Double sharing</SelectItem>
                      <SelectItem value="triple">Triple sharing</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button 
                  className="bg-primary hover:bg-primary/90 text-primary-foreground p-4 rounded-xl ml-2 transition-all"
                  onClick={handleSearch}
                  data-testid="button-search"
                >
                  <Search size={20} />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

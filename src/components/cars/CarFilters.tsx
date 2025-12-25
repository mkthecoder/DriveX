import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { carTypes, carBrands, fuelTypes } from "@/data/cars";
import { Filter, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface CarFiltersProps {
  type: "rental" | "sale";
  onFilterChange: (filters: FilterState) => void;
}

export interface FilterState {
  priceRange: [number, number];
  types: string[];
  brands: string[];
  fuel: string[];
}

export function CarFilters({ type, onFilterChange }: CarFiltersProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [filters, setFilters] = useState<FilterState>({
    priceRange: type === "rental" ? [0, 500] : [0, 150000],
    types: [],
    brands: [],
    fuel: [],
  });

  const maxPrice = type === "rental" ? 500 : 150000;

  const toggleFilter = (
    category: "types" | "brands" | "fuel",
    value: string
  ) => {
    const updated = filters[category].includes(value)
      ? filters[category].filter((v) => v !== value)
      : [...filters[category], value];
    
    const newFilters = { ...filters, [category]: updated };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handlePriceChange = (value: number[]) => {
    const newFilters = { ...filters, priceRange: [value[0], value[1]] as [number, number] };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const clearFilters = () => {
    const defaultFilters: FilterState = {
      priceRange: [0, maxPrice],
      types: [],
      brands: [],
      fuel: [],
    };
    setFilters(defaultFilters);
    onFilterChange(defaultFilters);
  };

  const hasActiveFilters =
    filters.types.length > 0 ||
    filters.brands.length > 0 ||
    filters.fuel.length > 0 ||
    filters.priceRange[0] > 0 ||
    filters.priceRange[1] < maxPrice;

  return (
    <div className="mb-8">
      {/* Mobile Toggle */}
      <div className="lg:hidden mb-4">
        <Button
          variant="outline"
          onClick={() => setIsOpen(!isOpen)}
          className="w-full justify-between"
        >
          <span className="flex items-center gap-2">
            <Filter className="w-4 h-4" />
            Filters
          </span>
          {hasActiveFilters && (
            <span className="bg-accent text-accent-foreground text-xs px-2 py-0.5 rounded-full">
              Active
            </span>
          )}
        </Button>
      </div>

      {/* Filter Content */}
      <div
        className={cn(
          "bg-card rounded-2xl border border-border p-6 transition-all duration-300",
          isOpen ? "block" : "hidden lg:block"
        )}
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-semibold text-lg">Filters</h3>
          {hasActiveFilters && (
            <Button variant="ghost" size="sm" onClick={clearFilters}>
              <X className="w-4 h-4 mr-1" />
              Clear all
            </Button>
          )}
        </div>

        <div className="space-y-8">
          {/* Price Range */}
          <div>
            <Label className="text-sm font-medium mb-4 block">
              {type === "rental" ? "Price per Day" : "Price Range"}
            </Label>
            <Slider
              value={filters.priceRange}
              onValueChange={handlePriceChange}
              max={maxPrice}
              step={type === "rental" ? 10 : 5000}
              className="mb-3"
            />
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>${filters.priceRange[0].toLocaleString()}</span>
              <span>${filters.priceRange[1].toLocaleString()}</span>
            </div>
          </div>

          {/* Car Type */}
          <div>
            <Label className="text-sm font-medium mb-4 block">Car Type</Label>
            <div className="flex flex-wrap gap-2">
              {carTypes.map((carType) => (
                <button
                  key={carType}
                  onClick={() => toggleFilter("types", carType)}
                  className={cn(
                    "px-3 py-1.5 rounded-lg text-sm capitalize transition-colors",
                    filters.types.includes(carType)
                      ? "bg-accent text-accent-foreground"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                  )}
                >
                  {carType}
                </button>
              ))}
            </div>
          </div>

          {/* Brands */}
          <div>
            <Label className="text-sm font-medium mb-4 block">Brand</Label>
            <div className="flex flex-wrap gap-2">
              {carBrands.slice(0, 6).map((brand) => (
                <button
                  key={brand}
                  onClick={() => toggleFilter("brands", brand)}
                  className={cn(
                    "px-3 py-1.5 rounded-lg text-sm transition-colors",
                    filters.brands.includes(brand)
                      ? "bg-accent text-accent-foreground"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                  )}
                >
                  {brand}
                </button>
              ))}
            </div>
          </div>

          {/* Fuel Type */}
          <div>
            <Label className="text-sm font-medium mb-4 block">Fuel Type</Label>
            <div className="flex flex-wrap gap-2">
              {fuelTypes.map((fuel) => (
                <button
                  key={fuel}
                  onClick={() => toggleFilter("fuel", fuel)}
                  className={cn(
                    "px-3 py-1.5 rounded-lg text-sm capitalize transition-colors",
                    filters.fuel.includes(fuel)
                      ? "bg-accent text-accent-foreground"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                  )}
                >
                  {fuel}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

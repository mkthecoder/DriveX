import { Link } from "react-router-dom";
import { Car } from "@/data/cars";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Users, Fuel, Gauge, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface CarCardProps {
  car: Car;
  type: "rental" | "sale";
}

export function CarCard({ car, type }: CarCardProps) {
  const isRental = type === "rental";
  
  return (
    <div className="group bg-card rounded-2xl overflow-hidden shadow-soft hover:shadow-large transition-all duration-500 border border-border/50">
      {/* Image Container */}
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={car.image}
          alt={car.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex gap-2">
          <Badge
            variant="secondary"
            className="bg-background/90 backdrop-blur-sm text-foreground"
          >
            {car.type}
          </Badge>
          {isRental ? (
            <Badge
              className={cn(
                "backdrop-blur-sm",
                car.available
                  ? "bg-success text-white"
                  : "bg-destructive text-white"
              )}
            >
              {car.available ? "Available" : "Rented"}
            </Badge>
          ) : (
            <Badge
              className={cn(
                "backdrop-blur-sm",
                car.status === "available"
                  ? "bg-success text-white"
                  : car.status === "sold"
                  ? "bg-destructive text-white"
                  : "bg-warning text-white"
              )}
            >
              {car.status === "available" ? "For Sale" : car.status === "sold" ? "Sold" : "Reserved"}
            </Badge>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Title & Price */}
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <p className="text-sm text-muted-foreground mb-1">{car.brand}</p>
            <h3 className="font-semibold text-lg text-foreground group-hover:text-accent transition-colors">
              {car.name}
            </h3>
          </div>
          <div className="text-right">
            {isRental ? (
              <>
                <p className="text-2xl font-bold text-accent">${car.pricePerDay}</p>
                <p className="text-xs text-muted-foreground">per day</p>
              </>
            ) : (
              <>
                <p className="text-2xl font-bold text-accent">
                  ${car.price.toLocaleString()}
                </p>
                <p className="text-xs text-muted-foreground">{car.mileage}</p>
              </>
            )}
          </div>
        </div>

        {/* Specs */}
        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
          <div className="flex items-center gap-1.5">
            <Users className="w-4 h-4" />
            <span>{car.seats}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Fuel className="w-4 h-4" />
            <span className="capitalize">{car.fuel}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Gauge className="w-4 h-4" />
            <span className="capitalize">{car.transmission}</span>
          </div>
        </div>

        {/* Action Button */}
        <Link to={`/cars/${car.id}`}>
          <Button
            className="w-full group/btn"
            variant={isRental ? "accent" : "default"}
            disabled={!car.available && isRental}
          >
            {isRental ? "Rent Now" : "View Details"}
            <ChevronRight className="w-4 h-4 ml-1 transition-transform group-hover/btn:translate-x-1" />
          </Button>
        </Link>
      </div>
    </div>
  );
}

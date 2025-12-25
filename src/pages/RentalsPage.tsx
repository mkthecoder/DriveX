import { useState, useMemo } from "react";
import { Layout } from "@/components/layout/Layout";
import { CarCard } from "@/components/cars/CarCard";
import { CarFilters, FilterState } from "@/components/cars/CarFilters";
import { rentalCars } from "@/data/cars";
import { motion } from "framer-motion";

const RentalsPage = () => {
  const [filters, setFilters] = useState<FilterState>({
    priceRange: [0, 500],
    types: [],
    brands: [],
    fuel: [],
  });

  const filteredCars = useMemo(() => {
    return rentalCars.filter((car) => {
      const priceMatch =
        car.pricePerDay! >= filters.priceRange[0] &&
        car.pricePerDay! <= filters.priceRange[1];
      const typeMatch =
        filters.types.length === 0 || filters.types.includes(car.type);
      const brandMatch =
        filters.brands.length === 0 || filters.brands.includes(car.brand);
      const fuelMatch =
        filters.fuel.length === 0 || filters.fuel.includes(car.fuel);

      return priceMatch && typeMatch && brandMatch && fuelMatch;
    });
  }, [filters]);

  return (
    <Layout>
      {/* Page Header */}
      <section className="pt-32 pb-12 bg-secondary/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Rent a Car
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Browse our premium selection of rental vehicles. From economy to luxury, 
              find the perfect car for your journey.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Filters Sidebar */}
            <div className="lg:col-span-1">
              <CarFilters type="rental" onFilterChange={setFilters} />
            </div>

            {/* Cars Grid */}
            <div className="lg:col-span-3">
              {/* Results Count */}
              <div className="mb-6">
                <p className="text-muted-foreground">
                  Showing <span className="font-medium text-foreground">{filteredCars.length}</span> vehicles
                </p>
              </div>

              {filteredCars.length > 0 ? (
                <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredCars.map((car, index) => (
                    <motion.div
                      key={car.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05, duration: 0.4 }}
                    >
                      <CarCard car={car} type="rental" />
                    </motion.div>
                  ))}
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-16"
                >
                  <p className="text-xl text-muted-foreground mb-4">
                    No vehicles match your filters
                  </p>
                  <p className="text-muted-foreground">
                    Try adjusting your filters to see more options
                  </p>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default RentalsPage;

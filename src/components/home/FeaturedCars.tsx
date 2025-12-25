import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { CarCard } from "@/components/cars/CarCard";
import { rentalCars, saleCars } from "@/data/cars";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

interface FeaturedCarsProps {
  type: "rental" | "sale";
}

export function FeaturedCars({ type }: FeaturedCarsProps) {
  const cars = type === "rental" ? rentalCars.slice(0, 3) : saleCars.slice(0, 3);
  const title = type === "rental" ? "Featured Rentals" : "Cars for Sale";
  const subtitle = type === "rental"
    ? "Discover our most popular rental vehicles"
    : "Find your perfect car from our curated selection";
  const link = type === "rental" ? "/rentals" : "/sales";

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
              {title}
            </h2>
            <p className="text-muted-foreground">{subtitle}</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <Link to={link}>
              <Button variant="outline" className="group">
                View All
                <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </motion.div>
        </div>

        {/* Cars Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cars.map((car, index) => (
            <motion.div
              key={car.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <CarCard car={car} type={type} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

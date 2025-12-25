import { Car, Shield, Clock, Headphones, CreditCard, MapPin } from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    icon: Car,
    title: "Wide Selection",
    description: "Choose from 500+ vehicles ranging from economy to luxury.",
  },
  {
    icon: Shield,
    title: "Full Insurance",
    description: "Comprehensive coverage for peace of mind on every journey.",
  },
  {
    icon: Clock,
    title: "Flexible Rentals",
    description: "Daily, weekly, or monthly rentals to suit your needs.",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Round-the-clock assistance whenever you need it.",
  },
  {
    icon: CreditCard,
    title: "Easy Payments",
    description: "Secure and flexible payment options available.",
  },
  {
    icon: MapPin,
    title: "Multiple Locations",
    description: "Convenient pickup and drop-off points citywide.",
  },
];

export function ServicesSection() {
  return (
    <section className="py-20 bg-secondary/50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Why Choose DriveX?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Experience the difference with our premium services designed to make your journey seamless and enjoyable.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group bg-card p-8 rounded-2xl border border-border hover:border-accent/30 hover:shadow-large transition-all duration-500"
            >
              <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent group-hover:scale-110 transition-all duration-300">
                <service.icon className="w-7 h-7 text-accent group-hover:text-accent-foreground transition-colors" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

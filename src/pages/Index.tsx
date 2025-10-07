import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Footer } from "@/components/Footer";
import { CarCard } from "@/components/CarCard";
import { cars } from "@/data/cars";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const Index = () => {
  const featuredCars = cars.filter(car => car.featured).slice(0, 3);

  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      
      <section className="py-20 bg-gradient-to-b from-background to-secondary/20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-4xl font-bold mb-4">
              Featured <span className="text-gradient">Vehicles</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Handpicked premium cars from our exclusive collection
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredCars.map((car) => (
              <CarCard key={car.id} {...car} />
            ))}
          </div>

          <div className="text-center">
            <Link to="/inventory">
              <Button size="lg" className="btn-primary text-lg px-8 py-6 group">
                View All Inventory
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;

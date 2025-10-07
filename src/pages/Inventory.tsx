import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FilterBar } from "@/components/FilterBar";
import { CarCard } from "@/components/CarCard";
import { cars } from "@/data/cars";

const Inventory = () => {
  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="pt-24 pb-12">
        <div className="container mx-auto px-6">
          <div className="mb-12 animate-fade-in">
            <h1 className="text-5xl font-bold mb-4">
              Our <span className="text-gradient">Inventory</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Browse our curated collection of premium vehicles
            </p>
          </div>

          <FilterBar />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {cars.map((car) => (
              <CarCard key={car.id} {...car} />
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Inventory;

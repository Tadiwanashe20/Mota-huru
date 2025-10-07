import { useParams, Link } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cars } from "@/data/cars";
import { ArrowLeft, Calendar, Fuel, Gauge, Heart, Share2 } from "lucide-react";

const CarDetail = () => {
  const { id } = useParams();
  const car = cars.find((c) => c.id === Number(id));

  if (!car) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Car Not Found</h1>
          <Link to="/inventory">
            <Button className="btn-primary">Back to Inventory</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="pt-24 pb-12">
        <div className="container mx-auto px-6">
          <Link to="/inventory" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8">
            <ArrowLeft className="w-4 h-4" />
            Back to Inventory
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 animate-fade-in">
            <div>
              <div className="relative rounded-2xl overflow-hidden mb-6">
                <img
                  src={car.image}
                  alt={`${car.brand} ${car.name}`}
                  className="w-full h-[500px] object-cover"
                />
                {car.featured && (
                  <Badge className="absolute top-6 left-6 bg-gradient-to-r from-primary to-primary-glow border-0 text-lg px-4 py-2">
                    Featured
                  </Badge>
                )}
                <div className="absolute top-6 right-6 flex gap-3">
                  <button className="p-3 rounded-full bg-background/80 backdrop-blur-sm hover:bg-background transition-colors">
                    <Heart className="w-5 h-5" />
                  </button>
                  <button className="p-3 rounded-full bg-background/80 backdrop-blur-sm hover:bg-background transition-colors">
                    <Share2 className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <img src={car.image} alt="Gallery" className="rounded-lg h-32 object-cover" />
                <img src={car.image} alt="Gallery" className="rounded-lg h-32 object-cover" />
                <img src={car.image} alt="Gallery" className="rounded-lg h-32 object-cover" />
              </div>
            </div>

            <div>
              <div className="glass-effect rounded-2xl p-8">
                <div className="mb-6">
                  <div className="text-sm text-muted-foreground mb-2">{car.brand}</div>
                  <h1 className="text-4xl font-bold mb-4">{car.name}</h1>
                  <div className="text-5xl font-bold text-gradient mb-6">
                    ${car.price.toLocaleString()}
                  </div>
                </div>

                <p className="text-lg text-muted-foreground mb-8">
                  {car.description}
                </p>

                <div className="grid grid-cols-2 gap-4 mb-8 pb-8 border-b border-border/50">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-lg bg-secondary">
                      <Calendar className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Year</div>
                      <div className="font-semibold">{car.year}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-lg bg-secondary">
                      <Gauge className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Mileage</div>
                      <div className="font-semibold">{car.mileage}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-lg bg-secondary">
                      <Fuel className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Fuel Type</div>
                      <div className="font-semibold">{car.fuel}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-lg bg-secondary">
                      <Gauge className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Transmission</div>
                      <div className="font-semibold">{car.transmission}</div>
                    </div>
                  </div>
                </div>

                {car.specs && (
                  <div className="mb-8">
                    <h3 className="text-xl font-bold mb-4">Performance Specs</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Engine</span>
                        <span className="font-semibold">{car.specs.engine}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Horsepower</span>
                        <span className="font-semibold">{car.specs.horsepower}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Top Speed</span>
                        <span className="font-semibold">{car.specs.topSpeed}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">0-60 mph</span>
                        <span className="font-semibold">{car.specs.acceleration}</span>
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex gap-4">
                  <Button className="flex-1 btn-primary text-lg py-6">
                    Schedule Test Drive
                  </Button>
                  <Button variant="outline" className="border-2 hover:bg-secondary text-lg py-6 px-8">
                    Contact Dealer
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default CarDetail;

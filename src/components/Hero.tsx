import { Button } from "./ui/button";
import { ArrowRight, Search } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-car.jpg";

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Find Your
            <span className="text-gradient"> Dream Car</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed">
            Discover premium vehicles from the world's most prestigious brands. 
            Your perfect ride awaits.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <Link to="/inventory">
              <Button size="lg" className="btn-primary text-lg px-8 py-6 group w-full sm:w-auto">
                Browse Inventory
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link to="/contact">
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-2 hover:bg-secondary w-full sm:w-auto">
                <Search className="mr-2" />
                Advanced Search
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-6 max-w-2xl">
            <div className="text-center p-4 glass-effect rounded-lg">
              <div className="text-3xl font-bold text-gradient">500+</div>
              <div className="text-sm text-muted-foreground mt-1">Vehicles</div>
            </div>
            <div className="text-center p-4 glass-effect rounded-lg">
              <div className="text-3xl font-bold text-gradient">50+</div>
              <div className="text-sm text-muted-foreground mt-1">Brands</div>
            </div>
            <div className="text-center p-4 glass-effect rounded-lg">
              <div className="text-3xl font-bold text-gradient">15K+</div>
              <div className="text-sm text-muted-foreground mt-1">Happy Clients</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

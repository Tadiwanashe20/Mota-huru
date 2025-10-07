import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Fuel, Gauge, Calendar, Heart } from "lucide-react";
import { Link } from "react-router-dom";

interface CarCardProps {
  id: number;
  name: string;
  brand: string;
  price: number;
  year: number;
  mileage: string;
  fuel: string;
  transmission: string;
  image: string;
  featured?: boolean;
}

export const CarCard = ({
  id,
  name,
  brand,
  price,
  year,
  mileage,
  fuel,
  transmission,
  image,
  featured = false,
}: CarCardProps) => {
  return (
    <Card className="overflow-hidden hover-lift glass-effect group">
      <div className="relative overflow-hidden">
        <img
          src={image}
          alt={`${brand} ${name}`}
          className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-4 right-4 flex gap-2">
          {featured && (
            <Badge className="bg-gradient-to-r from-primary to-primary-glow border-0">
              Featured
            </Badge>
          )}
          <button className="p-2 rounded-full bg-background/80 backdrop-blur-sm hover:bg-background transition-colors">
            <Heart className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="p-6">
        <div className="mb-3">
          <div className="text-sm text-muted-foreground mb-1">{brand}</div>
          <h3 className="text-2xl font-bold mb-2">{name}</h3>
          <div className="text-3xl font-bold text-gradient">
            ${price.toLocaleString()}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-4 py-4 border-y border-border/50">
          <div className="flex items-center gap-2 text-sm">
            <Calendar className="w-4 h-4 text-primary" />
            <span className="text-muted-foreground">{year}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Gauge className="w-4 h-4 text-primary" />
            <span className="text-muted-foreground">{mileage}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Fuel className="w-4 h-4 text-primary" />
            <span className="text-muted-foreground">{fuel}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span className="text-muted-foreground">{transmission}</span>
          </div>
        </div>

        <div className="flex gap-3">
          <Link to={`/car/${id}`} className="flex-1">
            <Button className="w-full btn-primary">
              View Details
            </Button>
          </Link>
          <Button variant="outline" className="border-2 hover:bg-secondary">
            Contact
          </Button>
        </div>
      </div>
    </Card>
  );
};

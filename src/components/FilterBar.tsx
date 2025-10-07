import { Search, SlidersHorizontal } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export const FilterBar = () => {
  return (
    <div className="glass-effect rounded-xl p-6 mb-8 animate-slide-up">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search by model..."
            className="pl-10 bg-secondary border-border/50"
          />
        </div>

        <Select>
          <SelectTrigger className="bg-secondary border-border/50">
            <SelectValue placeholder="Brand" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="bmw">BMW</SelectItem>
            <SelectItem value="mercedes">Mercedes-Benz</SelectItem>
            <SelectItem value="audi">Audi</SelectItem>
            <SelectItem value="porsche">Porsche</SelectItem>
            <SelectItem value="tesla">Tesla</SelectItem>
          </SelectContent>
        </Select>

        <Select>
          <SelectTrigger className="bg-secondary border-border/50">
            <SelectValue placeholder="Price Range" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="0-50">Under $50k</SelectItem>
            <SelectItem value="50-100">$50k - $100k</SelectItem>
            <SelectItem value="100-150">$100k - $150k</SelectItem>
            <SelectItem value="150+">$150k+</SelectItem>
          </SelectContent>
        </Select>

        <Button className="btn-primary">
          <SlidersHorizontal className="mr-2 w-4 h-4" />
          More Filters
        </Button>
      </div>
    </div>
  );
};

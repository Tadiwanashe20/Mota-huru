export interface Car {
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
  description?: string;
  specs?: {
    engine: string;
    horsepower: string;
    topSpeed: string;
    acceleration: string;
  };
}

export const cars: Car[] = [
  {
    id: 1,
    name: "M5 Competition",
    brand: "BMW",
    price: 105000,
    year: 2024,
    mileage: "1,200 mi",
    fuel: "Gasoline",
    transmission: "Automatic",
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800",
    featured: true,
    description: "Experience the perfect blend of luxury and performance with the BMW M5 Competition.",
    specs: {
      engine: "4.4L V8 Twin-Turbo",
      horsepower: "617 hp",
      topSpeed: "190 mph",
      acceleration: "0-60 in 3.1s"
    }
  },
  {
    id: 2,
    name: "AMG GT",
    brand: "Mercedes-Benz",
    price: 118000,
    year: 2024,
    mileage: "800 mi",
    fuel: "Gasoline",
    transmission: "Automatic",
    image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800",
    featured: true,
    description: "Pure sports car DNA with Mercedes-Benz luxury and refinement.",
    specs: {
      engine: "4.0L V8 Twin-Turbo",
      horsepower: "523 hp",
      topSpeed: "193 mph",
      acceleration: "0-60 in 3.5s"
    }
  },
  {
    id: 3,
    name: "911 Turbo S",
    brand: "Porsche",
    price: 207000,
    year: 2024,
    mileage: "500 mi",
    fuel: "Gasoline",
    transmission: "PDK",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800",
    featured: true,
    description: "The ultimate expression of Porsche performance and engineering excellence.",
    specs: {
      engine: "3.8L Flat-6 Twin-Turbo",
      horsepower: "640 hp",
      topSpeed: "205 mph",
      acceleration: "0-60 in 2.6s"
    }
  },
  {
    id: 4,
    name: "RS6 Avant",
    brand: "Audi",
    price: 117000,
    year: 2024,
    mileage: "2,100 mi",
    fuel: "Gasoline",
    transmission: "Automatic",
    image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800",
    description: "The ultimate performance wagon combining practicality with supercar performance.",
    specs: {
      engine: "4.0L V8 Twin-Turbo",
      horsepower: "591 hp",
      topSpeed: "190 mph",
      acceleration: "0-60 in 3.5s"
    }
  },
  {
    id: 5,
    name: "Model S Plaid",
    brand: "Tesla",
    price: 108990,
    year: 2024,
    mileage: "3,500 mi",
    fuel: "Electric",
    transmission: "Single-Speed",
    image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800",
    description: "The quickest accelerating production car ever made, with cutting-edge technology.",
    specs: {
      engine: "Tri-Motor Electric",
      horsepower: "1,020 hp",
      topSpeed: "200 mph",
      acceleration: "0-60 in 1.99s"
    }
  },
  {
    id: 6,
    name: "G63 AMG",
    brand: "Mercedes-Benz",
    price: 179000,
    year: 2024,
    mileage: "1,800 mi",
    fuel: "Gasoline",
    transmission: "Automatic",
    image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800",
    description: "Iconic design meets extreme performance in this luxury SUV.",
    specs: {
      engine: "4.0L V8 Twin-Turbo",
      horsepower: "577 hp",
      topSpeed: "149 mph",
      acceleration: "0-60 in 4.5s"
    }
  }
];

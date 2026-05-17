export interface Product {
  id: number;
  name: string;
  price: string;
  image: string;
  description: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Tibet Mountain Boots",
    price: "$120.00",
    image: "/images/one.jpeg",
    description: "High quality, durable boots designed for tough terrain and extreme weather conditions."
  },
  {
    id: 2,
    name: "Tibet Wool Jacket",
    price: "$85.00",
    image: "/images/two.jpeg",
    description: "Warm and cozy authentic wool jacket, perfect for the cold."
  }
];

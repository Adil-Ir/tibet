export interface Product {
  id: number;
  name: string;
  price: string;
  image: string;
  description: string;
  badge?: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Velvet Rose Lip Tint",
    price: "$28.00",
    image: "/images/one.jpeg",
    description: "A weightless, buildable tint with a soft matte finish — kiss-proof and pillowy all day. 💋",
    badge: "Bestseller ✨",
  },
  {
    id: 2,
    name: "Himalayan Glow Serum",
    price: "$42.00",
    image: "/images/two.jpeg",
    description: "Botanical-infused serum for radiant, dewy skin. Lightweight, luxurious, and made to glow. 🌸",
    badge: "New 💖",
  },
];

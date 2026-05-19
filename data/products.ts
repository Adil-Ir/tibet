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
    id: 2,
    name: "Himalayan Glow Serum",
    price: "$42.00",
    image: "/images/two.jpeg",
    description: "Botanical-infused serum for radiant, dewy skin. Lightweight, luxurious, and made to glow. 🌸",
    badge: "New ✨",
  },
  {
    id: 1,
    name: "Alpine Dew Moisturizer",
    price: "$28.00",
    image: "/images/one.jpeg",
    description: "A weightless, hydrating cream with a soft matte finish — fresh and pillowy all day. ✨",
    badge: "Bestseller ✨",
  },
];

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
    name: "Tibet Cool Mint Talcum Powder",
    price: "$42.00",
    image: "/images/two.jpeg",
    description: "A refreshing talcum powder with cool mint scent. Lightweight and absorbs excess moisture. �",
    badge: "New ✨",
  },
  {
    id: 1,
    name: "Tibet Rose Talcum Powder",
    price: "$28.00",
    image: "/images/one.jpeg",
    description: "A refreshing talcum powder with a hint of rose fragrance. Lightweight and absorbs excess moisture. ✨",
    badge: "Bestseller ✨",
  },
];

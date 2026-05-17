"use client";

import Image from 'next/image';
import { Product } from '@/data/products';
import { useCart } from '@/context/CartContext';

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800">
      <div className="relative h-64 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
        <div className="absolute inset-0 bg-slate-900/10 mix-blend-multiply z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover object-center transition-transform duration-700 group-hover:scale-110"
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
        />
      </div>
      <div className="flex flex-1 flex-col p-6 z-20 bg-white dark:bg-slate-900">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
            {product.name}
          </h3>
          <p className="text-lg font-semibold text-cyan-600 dark:text-cyan-400 bg-cyan-50 dark:bg-cyan-900/30 px-3 py-1 rounded-full">
            {product.price}
          </p>
        </div>
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-8 flex-1 leading-relaxed">
          {product.description}
        </p>
        <button 
          onClick={() => addToCart(product)}
          className="w-full rounded-xl bg-slate-900 px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:bg-slate-800 hover:shadow-lg dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400 dark:hover:shadow-cyan-500/25 active:scale-[0.98]"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

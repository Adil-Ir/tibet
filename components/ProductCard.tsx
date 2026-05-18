"use client";

import Image from 'next/image';
import { Product } from '@/data/products';
import { useCart } from '@/context/CartContext';

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-rose-200/50 dark:bg-slate-900 border border-rose-100/80 dark:border-rose-900/40">
      {product.badge && (
        <span className="absolute top-4 left-4 z-20 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-rose-700 shadow-md backdrop-blur-sm dark:bg-rose-950/80 dark:text-rose-200">
          {product.badge}
        </span>
      )}
      <span className="absolute top-4 right-4 z-20 text-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100" aria-hidden>
        ✨
      </span>
      <div className="relative h-64 w-full overflow-hidden bg-gradient-to-br from-rose-50 to-fuchsia-50 dark:from-rose-950/30 dark:to-fuchsia-950/20">
        <div className="absolute inset-0 bg-gradient-to-t from-rose-900/20 via-transparent to-transparent z-10 opacity-60" />
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover object-center transition-transform duration-700 group-hover:scale-110"
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
        />
      </div>
      <div className="flex flex-1 flex-col p-6 z-20 bg-white dark:bg-slate-900">
        <div className="flex items-start justify-between gap-3 mb-3">
          <h3 className="text-xl font-bold tracking-tight text-rose-900 dark:text-rose-50">
            {product.name}
          </h3>
          <p className="shrink-0 text-lg font-semibold text-rose-600 dark:text-rose-300 bg-rose-50 dark:bg-rose-900/40 px-3 py-1 rounded-full border border-rose-100 dark:border-rose-800">
            {product.price}
          </p>
        </div>
        <p className="text-sm text-rose-800/70 dark:text-rose-200/70 mb-8 flex-1 leading-relaxed">
          {product.description}
        </p>
        <button
          onClick={() => addToCart(product)}
          className="w-full rounded-xl bg-gradient-to-r from-rose-500 to-fuchsia-500 px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:from-rose-400 hover:to-fuchsia-400 hover:shadow-lg hover:shadow-rose-300/30 active:scale-[0.98]"
        >
          Add to Bag 🛍️
        </button>
      </div>
    </div>
  );
}

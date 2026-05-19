"use client";

import Image from 'next/image';
import { HiShoppingBag } from 'react-icons/hi2';
import { Product } from '@/data/products';
import { useCart } from '@/context/CartContext';

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-sky-200/50 dark:bg-slate-900 border border-sky-100/80 dark:border-sky-900/40">
      {product.badge && (
        <span className="absolute top-4 left-4 z-20 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-sky-700 shadow-md backdrop-blur-sm dark:bg-sky-950/80 dark:text-sky-200">
          {product.badge}
        </span>
      )}
      <span className="absolute top-4 right-4 z-20 text-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100" aria-hidden>
        ✨
      </span>
      <div className="relative h-64 w-full overflow-hidden bg-gradient-to-br from-sky-50 to-cyan-50 dark:from-sky-950/30 dark:to-cyan-950/20">
        <div className="absolute inset-0 bg-gradient-to-t from-sky-900/20 via-transparent to-transparent z-10 opacity-60" />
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
          <h3 className="text-xl font-bold tracking-tight text-sky-900 dark:text-sky-50">
            {product.name}
          </h3>
          <p className="shrink-0 text-lg font-semibold text-sky-600 dark:text-sky-300 bg-sky-50 dark:bg-sky-900/40 px-3 py-1 rounded-full border border-sky-100 dark:border-sky-800">
            {product.price}
          </p>
        </div>
        <p className="text-sm text-sky-800/70 dark:text-sky-200/70 mb-8 flex-1 leading-relaxed">
          {product.description}
        </p>
        <button
          onClick={() => addToCart(product)}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-cyan-500 px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:from-sky-400 hover:to-cyan-400 hover:shadow-lg hover:shadow-sky-300/30 active:scale-[0.98]"
        >
          <HiShoppingBag className="h-5 w-5" aria-hidden />
          Add to Bag
        </button>
      </div>
    </div>
  );
}

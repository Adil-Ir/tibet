import { products } from '@/data/products';
import ProductCard from './ProductCard';
import { SparkleDivider } from './BeautyDecor';

export default function ProductList() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16 sm:py-24">
      <div className="mb-12 flex flex-col items-center text-center">
        <p className="text-2xl mb-2" aria-hidden>💄 ✨ 🌸</p>
        <h2 className="text-3xl font-bold tracking-tight text-rose-900 dark:text-rose-50 sm:text-4xl">
          Our Beauty Favorites
        </h2>
        <SparkleDivider />
        <p className="mt-4 max-w-xl text-rose-800/70 dark:text-rose-200/70">
          Hand-picked essentials for your glow-up routine — skincare, makeup, and little luxuries you&apos;ll adore.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-2">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

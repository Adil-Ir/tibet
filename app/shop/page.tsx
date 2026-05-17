import ProductList from "@/components/ProductList";

export default function ShopPage() {
  return (
    <div className="flex-1 w-full bg-white dark:bg-black">
      <div className="border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:py-24 lg:px-8 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-5xl">
            All Products
          </h1>
          <p className="mt-4 max-w-xl mx-auto text-zinc-600 dark:text-zinc-400">
            Browse our complete collection of high-quality gear.
          </p>
        </div>
      </div>
      <ProductList />
    </div>
  );
}

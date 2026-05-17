import ProductList from "@/components/ProductList";
import Newsletter from "@/components/Newsletter";
import FadeIn from "@/components/FadeIn";

export default function ShopPage() {
  return (
    <div className="flex-1 w-full bg-slate-50 dark:bg-slate-950 flex flex-col">
      <div className="relative border-b border-slate-200/50 dark:border-slate-800/50 bg-slate-100 dark:bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 opacity-10 dark:opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-500 via-transparent to-transparent" />
        <FadeIn delay={0.1}>
          <div className="relative mx-auto max-w-7xl px-6 py-20 sm:py-28 lg:px-8 text-center z-10">
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
              The Collection
            </h1>
            <p className="mt-4 max-w-xl mx-auto text-lg text-slate-600 dark:text-slate-300">
              Browse our complete collection of high-quality gear crafted for the modern explorer.
            </p>
          </div>
        </FadeIn>
      </div>
      <div className="flex-1">
        <FadeIn delay={0.2}>
          <ProductList />
        </FadeIn>
      </div>
      <FadeIn delay={0.3}>
        <Newsletter />
      </FadeIn>
    </div>
  );
}

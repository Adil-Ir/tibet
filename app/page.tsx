import ProductList from "@/components/ProductList";

export default function Home() {
  return (
    <>
      {/* Premium Hero Section */}
      <section className="relative overflow-hidden bg-slate-50 dark:bg-slate-950 min-h-[80vh] flex items-center border-b border-slate-200/50 dark:border-slate-800/50">
        {/* Decorative Orbs */}
        <div className="absolute top-0 -left-4 w-72 h-72 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob dark:opacity-10" />
        <div className="absolute top-0 -right-4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000 dark:opacity-10" />
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000 dark:opacity-10" />
        
        <div className="relative mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8 z-10">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-7xl bg-clip-text text-transparent bg-gradient-to-r from-slate-900 via-slate-700 to-slate-900 dark:from-white dark:via-cyan-100 dark:to-white">
              Elevate Your Journey
            </h1>
            <p className="mt-8 text-xl leading-8 text-slate-600 dark:text-slate-300">
              Discover the finest collection of high-altitude gear and authentic apparel. Designed for the peak, crafted for comfort, and built to withstand the elements.
            </p>
            <div className="mt-12 flex items-center justify-center gap-x-6">
              <a
                href="/shop"
                className="rounded-full bg-slate-900 px-10 py-4 text-base font-semibold text-white shadow-xl transition-all duration-300 hover:bg-slate-800 hover:shadow-2xl hover:-translate-y-1 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400 dark:hover:shadow-cyan-500/25"
              >
                Shop Collection
              </a>
              <a
                href="/about"
                className="text-base font-semibold leading-6 text-slate-900 dark:text-white hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
              >
                Learn more <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <ProductList />
    </>
  );
}

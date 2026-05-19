import ProductList from "@/components/ProductList";
import Newsletter from "@/components/Newsletter";
import FadeIn from "@/components/FadeIn";
import { FloatingEmojis, SparkleDivider } from "@/components/BeautyDecor";

export default function ShopPage() {
  return (
    <div className="flex-1 w-full bg-sky-50/30 dark:bg-slate-950 flex flex-col">
      <div className="relative border-b border-sky-200/60 dark:border-sky-900/30 bg-gradient-to-b from-sky-100/80 to-white dark:from-sky-950/50 dark:to-slate-950 overflow-hidden">
        <div className="absolute inset-0 opacity-30 dark:opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-sky-300 via-cyan-200/30 to-transparent" />
        <FloatingEmojis
          items={[
            { emoji: "✨", className: "top-[15%] left-[10%] text-3xl", delay: "0s" },
            { emoji: "🌸", className: "top-[25%] right-[12%] text-2xl", delay: "1s" },
            { emoji: "🌿", className: "bottom-[20%] left-[15%] text-2xl", delay: "2s" },
          ]}
        />
        <FadeIn delay={0.1}>
          <div className="relative mx-auto max-w-7xl px-6 py-20 sm:py-28 lg:px-8 text-center z-10">
            <h1 className="text-4xl font-extrabold tracking-tight text-sky-900 dark:text-sky-50 sm:text-5xl">
              The Beauty Collection
            </h1>
            <SparkleDivider />
            <p className="mt-4 max-w-xl mx-auto text-lg text-sky-800/70 dark:text-sky-200/70">
              Browse our full collection of skincare, makeup, and self-care must-haves. Your vanity called — it wants these ✨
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

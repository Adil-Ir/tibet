import ProductList from "@/components/ProductList";
import Newsletter from "@/components/Newsletter";
import FadeIn from "@/components/FadeIn";
import { FloatingEmojis, SparkleDivider } from "@/components/BeautyDecor";

export default function ShopPage() {
  return (
    <div className="flex-1 w-full bg-rose-50/30 dark:bg-slate-950 flex flex-col">
      <div className="relative border-b border-rose-200/60 dark:border-rose-900/30 bg-gradient-to-b from-rose-100/80 to-white dark:from-rose-950/50 dark:to-slate-950 overflow-hidden">
        <div className="absolute inset-0 opacity-30 dark:opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-rose-300 via-fuchsia-200/30 to-transparent" />
        <FloatingEmojis
          items={[
            { emoji: "💄", className: "top-[15%] left-[10%] text-3xl", delay: "0s" },
            { emoji: "✨", className: "top-[25%] right-[12%] text-2xl", delay: "1s" },
            { emoji: "🌸", className: "bottom-[20%] left-[15%] text-2xl", delay: "2s" },
          ]}
        />
        <FadeIn delay={0.1}>
          <div className="relative mx-auto max-w-7xl px-6 py-20 sm:py-28 lg:px-8 text-center z-10">
            <h1 className="text-4xl font-extrabold tracking-tight text-rose-900 dark:text-rose-50 sm:text-5xl">
              The Beauty Bar 💄
            </h1>
            <SparkleDivider />
            <p className="mt-4 max-w-xl mx-auto text-lg text-rose-800/70 dark:text-rose-200/70">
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

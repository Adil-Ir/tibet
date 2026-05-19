import ProductList from "@/components/ProductList";
import Newsletter from "@/components/Newsletter";
import FadeIn from "@/components/FadeIn";
import { FloatingEmojis, SparkleDivider, BadgePill } from "@/components/BeautyDecor";
import { HiShoppingBag, HiArrowRight } from "react-icons/hi2";

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-sky-50 via-white to-cyan-50/40 dark:from-sky-950/40 dark:via-slate-950 dark:to-cyan-950/20 min-h-[85vh] flex items-center border-b border-sky-200/50 dark:border-sky-900/30">
        <div className="absolute top-0 -left-4 w-72 h-72 bg-sky-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob dark:opacity-15" />
        <div className="absolute top-0 -right-4 w-72 h-72 bg-cyan-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000 dark:opacity-15" />
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-sky-200 rounded-full mix-blend-multiply filter blur-3xl opacity-35 animate-blob animation-delay-4000 dark:opacity-15" />

        <FloatingEmojis />

        <div className="relative mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8 z-10">
          <FadeIn delay={0.1}>
            <div className="mx-auto max-w-3xl text-center">
              <BadgePill>✨ Clean Beauty · Cruelty Free</BadgePill>
              <h1 className="mt-8 text-5xl font-extrabold tracking-tight sm:text-7xl bg-clip-text text-transparent bg-gradient-to-r from-sky-500 via-cyan-500 to-sky-400 dark:from-sky-300 dark:via-cyan-300 dark:to-sky-200">
                Glow Like You Mean It ✨
              </h1>
              <p className="mt-8 text-xl leading-8 text-sky-900/70 dark:text-sky-100/80">
                Discover luxe skincare, dreamy makeup, and self-care rituals inspired by the Himalayas.
                Because every day deserves a little sparkle ✨
              </p>
              <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
                <a
                  href="/shop"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-cyan-500 px-10 py-4 text-base font-semibold text-white shadow-lg shadow-sky-300/40 transition-all duration-300 hover:from-sky-400 hover:to-cyan-400 hover:shadow-xl hover:-translate-y-1 dark:shadow-sky-900/30"
                >
                  <HiShoppingBag className="h-5 w-5" aria-hidden />
                  Shop Beauty
                </a>
                <a
                  href="/about"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-1.5 text-base font-semibold leading-6 text-sky-800 hover:text-cyan-600 transition-colors dark:text-sky-200 dark:hover:text-cyan-300"
                >
                  Our story
                  <HiArrowRight className="h-4 w-4" aria-hidden />
                </a>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-24 sm:py-32 bg-white/80 dark:bg-slate-900/80 border-b border-sky-100/80 dark:border-sky-900/20 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <FadeIn delay={0.2}>
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-sky-900 dark:text-sky-50 sm:text-4xl">
                Why You&apos;ll Love Us 🌸
              </h2>
              <SparkleDivider />
              <p className="mt-4 text-lg leading-8 text-sky-800/70 dark:text-sky-200/70">
                Thoughtfully crafted formulas, gorgeous packaging, and that fresh-from-the-salon feeling — every single time.
              </p>
            </div>
          </FadeIn>
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
            <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
              {[
                {
                  emoji: "🌿",
                  title: "Clean Ingredients",
                  desc: "Plant-powered actives and no harsh additives — just skin-loving goodness.",
                },
                {
                  emoji: "💎",
                  title: "Salon-Worthy Results",
                  desc: "Professional-grade pigments and textures that blend like a dream.",
                },
                {
                  emoji: "🎀",
                  title: "Gift-Ready Packaging",
                  desc: "Every product arrives in soft blue-toned boxes you'll want to keep on your vanity.",
                },
              ].map((feature, i) => (
                <FadeIn key={feature.title} delay={0.3 + i * 0.1}>
                  <div className="flex flex-col rounded-2xl border border-sky-100 bg-gradient-to-br from-white to-sky-50/50 p-8 shadow-sm transition-shadow hover:shadow-md dark:border-sky-900/30 dark:from-slate-900 dark:to-sky-950/20">
                    <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-sky-900 dark:text-sky-50">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-100 text-2xl dark:bg-sky-900/40">
                        {feature.emoji}
                      </span>
                      {feature.title}
                    </dt>
                    <dd className="mt-4 text-base leading-7 text-sky-800/70 dark:text-sky-200/70">
                      <p>{feature.desc}</p>
                    </dd>
                  </div>
                </FadeIn>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <FadeIn delay={0.2}>
        <ProductList />
      </FadeIn>

      <FadeIn delay={0.2}>
        <Newsletter />
      </FadeIn>
    </>
  );
}

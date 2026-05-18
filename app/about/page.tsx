import Image from "next/image";
import Newsletter from "@/components/Newsletter";
import FadeIn from "@/components/FadeIn";

export default function AboutPage() {
  return (
    <div className="flex-1 w-full bg-slate-50 dark:bg-slate-950 relative overflow-hidden flex flex-col">
      {/* Background elements */}
      <div className="absolute inset-x-0 top-0 -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[-20rem]">
        <div className="relative left-1/2 -z-10 aspect-[1155/678] w-[36.125rem] max-w-none -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-cyan-500 to-slate-800 opacity-20 sm:left-[calc(50%-40rem)] sm:w-[72.1875rem]" />
      </div>

      <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
        <FadeIn delay={0.1}>
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-extrabold tracking-tight text-rose-900 dark:text-rose-50 sm:text-6xl bg-clip-text text-transparent bg-gradient-to-r from-rose-600 to-fuchsia-500 dark:from-rose-300 dark:to-fuchsia-300">
              About Tibet Beauty ✨
            </h1>
            <p className="mt-6 text-lg leading-8 text-rose-800/70 dark:text-rose-200/70">
              Born from the Himalayas, we blend ancient botanical wisdom with modern cosmetics — so you can glow from summit to city.
            </p>
          </div>
        </FadeIn>
        
        <div className="mt-20 flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <FadeIn delay={0.2} direction="right">
              <div className="relative w-full max-w-md mx-auto aspect-[4/5] overflow-hidden rounded-3xl shadow-2xl ring-1 ring-slate-900/10 dark:ring-white/10 group">
                <Image
                  src="/images/one.jpeg"
                  alt="Mountain Boots"
                  fill
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
              </div>
            </FadeIn>
          </div>
          <div className="lg:w-1/2 flex flex-col justify-center">
            <FadeIn delay={0.3} direction="left">
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                Our Mission
              </h2>
              <div className="mt-6 space-y-6 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                <p>
                  We source the finest materials to ensure that whether you are scaling a mountain or navigating the urban jungle, your gear will not fail you. Every stitch, every seam, and every design choice is made with the ultimate goal of combining functional performance with timeless style.
                </p>
                <p>
                  We believe in durability, comfort, and honoring the harsh environments that inspire our products. Our commitment to quality means we never cut corners.
                </p>
                <p className="font-medium text-slate-900 dark:text-white">
                  Join us on our journey to elevate the standards of outdoor apparel.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>

        {/* Existing Core Values */}
        <div className="mt-32 pt-16 border-t border-slate-200/50 dark:border-slate-800/50">
          <FadeIn delay={0.1}>
            <div className="mx-auto max-w-2xl lg:mx-0">
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">Our Core Values</h2>
              <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-400">
                Every decision we make is guided by these principles.
              </p>
            </div>
          </FadeIn>
          <dl className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 text-base leading-7 sm:grid-cols-2 lg:mx-0 lg:max-w-none lg:grid-cols-3">
            <FadeIn delay={0.2}>
              <div>
                <dt className="font-semibold text-slate-900 dark:text-white">Sustainability First</dt>
                <dd className="mt-1 text-slate-600 dark:text-slate-400">We prioritize recycled materials and ethical manufacturing processes to minimize our footprint.</dd>
              </div>
            </FadeIn>
            <FadeIn delay={0.3}>
              <div>
                <dt className="font-semibold text-slate-900 dark:text-white">Uncompromising Quality</dt>
                <dd className="mt-1 text-slate-600 dark:text-slate-400">If a product isn't tough enough for the Himalayas, it's not tough enough for our store.</dd>
              </div>
            </FadeIn>
            <FadeIn delay={0.4}>
              <div>
                <dt className="font-semibold text-slate-900 dark:text-white">Community Driven</dt>
                <dd className="mt-1 text-slate-600 dark:text-slate-400">We support local climbing communities and environmental conservation initiatives globally.</dd>
              </div>
            </FadeIn>
          </dl>
        </div>

        {/* New Section 1: Our History / Timeline */}
        <div className="mt-32 pt-16 border-t border-slate-200/50 dark:border-slate-800/50">
          <FadeIn delay={0.1}>
            <div className="mx-auto max-w-2xl lg:mx-0">
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">Our Journey</h2>
              <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-400">
                From a small basecamp tent to a global brand.
              </p>
            </div>
          </FadeIn>
          <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 overflow-hidden lg:mx-0 lg:max-w-none lg:grid-cols-4">
            {[
              { year: "2015", title: "The First Ascents", desc: "Started by two friends out of a garage after a successful summit." },
              { year: "2018", title: "Flagship Gear", desc: "Launched our signature jacket which won 3 industry awards." },
              { year: "2021", title: "Global Reach", desc: "Expanded shipping to over 50 countries, opening our first retail store." },
              { year: "2024", title: "Carbon Neutral", desc: "Achieved 100% carbon neutral operations across our entire supply chain." },
            ].map((item, index) => (
              <FadeIn key={index} delay={0.2 + (index * 0.1)}>
                <div className="flex flex-col border-l border-cyan-500/30 pl-6 dark:border-cyan-500/20">
                  <time className="text-sm font-semibold leading-6 text-cyan-600 dark:text-cyan-400">{item.year}</time>
                  <div className="mt-2 text-lg font-bold leading-8 text-slate-900 dark:text-white">{item.title}</div>
                  <div className="mt-1 text-base leading-7 text-slate-600 dark:text-slate-400">{item.desc}</div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>

        {/* New Section 2: Meet the Founders */}
        <div className="mt-32 pt-16 border-t border-slate-200/50 dark:border-slate-800/50">
          <FadeIn delay={0.1}>
            <div className="mx-auto max-w-2xl lg:mx-0 text-center mx-auto">
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl text-center">Meet the Founders</h2>
              <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-400 text-center">
                The visionaries who started it all.
              </p>
            </div>
          </FadeIn>
          <ul className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:mx-0 lg:max-w-none lg:grid-cols-2">
            <FadeIn delay={0.2}>
              <li className="flex flex-col items-center text-center">
                <div className="h-40 w-40 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center border-4 border-white shadow-xl dark:border-slate-900 text-3xl font-bold text-slate-400">
                  EL
                </div>
                <h3 className="mt-6 text-xl font-bold leading-7 tracking-tight text-slate-900 dark:text-white">Elena Rostova</h3>
                <p className="text-sm leading-6 text-cyan-600 dark:text-cyan-400">Co-Founder / Head of Design</p>
                <p className="mt-4 text-base text-slate-600 dark:text-slate-400">Elena brings 15 years of technical apparel design experience and has summited 4 of the Seven Summits.</p>
              </li>
            </FadeIn>
            <FadeIn delay={0.3}>
              <li className="flex flex-col items-center text-center">
                <div className="h-40 w-40 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center border-4 border-white shadow-xl dark:border-slate-900 text-3xl font-bold text-slate-400">
                  JM
                </div>
                <h3 className="mt-6 text-xl font-bold leading-7 tracking-tight text-slate-900 dark:text-white">James Mitchell</h3>
                <p className="text-sm leading-6 text-cyan-600 dark:text-cyan-400">Co-Founder / Head of Operations</p>
                <p className="mt-4 text-base text-slate-600 dark:text-slate-400">James is an expert in sustainable supply chains and ensures every product meets our rigorous ethical standards.</p>
              </li>
            </FadeIn>
          </ul>
        </div>

      </div>

      <FadeIn delay={0.1}>
        <Newsletter />
      </FadeIn>
    </div>
  );
}

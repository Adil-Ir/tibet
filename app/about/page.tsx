import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="flex-1 w-full bg-slate-50 dark:bg-slate-950 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-x-0 top-0 -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[-20rem]">
        <div className="relative left-1/2 -z-10 aspect-[1155/678] w-[36.125rem] max-w-none -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-cyan-500 to-slate-800 opacity-20 sm:left-[calc(50%-40rem)] sm:w-[72.1875rem]" />
      </div>

      <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-6xl bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-500 dark:from-white dark:to-cyan-200">
            About Tibet Store
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-300">
            Born from the highest peaks, Tibet Store is dedicated to providing premium quality gear for adventurers and everyday explorers alike.
          </p>
        </div>
        
        <div className="mt-20 flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <div className="relative w-full max-w-md mx-auto aspect-[4/5] overflow-hidden rounded-3xl shadow-2xl ring-1 ring-slate-900/10 dark:ring-white/10 group">
              <Image
                src="/images/one.jpeg"
                alt="Mountain Boots"
                fill
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
            </div>
          </div>
          <div className="lg:w-1/2 flex flex-col justify-center">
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
          </div>
        </div>
      </div>
    </div>
  );
}

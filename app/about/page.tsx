import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="flex-1 w-full bg-white dark:bg-black">
      <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
        <div className="mx-auto max-w-2xl lg:mx-0 lg:max-w-none">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-6xl">
            About Tibet Store
          </h1>
          <p className="mt-6 text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Born from the highest peaks, Tibet Store is dedicated to providing premium quality gear for adventurers and everyday explorers alike. We believe in durability, comfort, and honoring the harsh environments that inspire our products.
          </p>
        </div>
        
        <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-12 lg:grid-cols-2">
          <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-zinc-100 dark:bg-zinc-800">
            <Image
              src="/images/one.jpeg"
              alt="Mountain Boots"
              fill
              className="object-cover object-center"
            />
          </div>
          <div className="flex flex-col justify-center">
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
              Our Mission
            </h2>
            <p className="mt-6 text-base leading-7 text-zinc-600 dark:text-zinc-400">
              We source the finest materials to ensure that whether you are scaling a mountain or navigating the urban jungle, your gear will not fail you. Every stitch, every seam, and every design choice is made with the ultimate goal of combining functional performance with timeless style.
            </p>
            <p className="mt-4 text-base leading-7 text-zinc-600 dark:text-zinc-400">
              Join us on our journey to elevate the standards of outdoor apparel. Explore our collection and find the perfect companion for your next adventure.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

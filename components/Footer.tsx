export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-white dark:border-zinc-800 dark:bg-black mt-auto">
      <div className="mx-auto max-w-7xl px-6 py-12 md:flex md:items-center md:justify-between">
        <div className="flex justify-center space-x-6 md:order-2">
          <a href="#" className="text-zinc-400 hover:text-zinc-500 dark:hover:text-zinc-300">
            Terms
          </a>
          <a href="#" className="text-zinc-400 hover:text-zinc-500 dark:hover:text-zinc-300">
            Privacy
          </a>
          <a href="#" className="text-zinc-400 hover:text-zinc-500 dark:hover:text-zinc-300">
            Contact
          </a>
        </div>
        <div className="mt-8 md:order-1 md:mt-0">
          <p className="text-center text-xs leading-5 text-zinc-500 dark:text-zinc-400">
            &copy; {new Date().getFullYear()} Tibet Store. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

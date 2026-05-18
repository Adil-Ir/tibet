import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-rose-200/60 bg-gradient-to-b from-white to-rose-50/50 backdrop-blur-sm dark:border-rose-900/40 dark:from-slate-950 dark:to-rose-950/20 mt-auto">
      <div className="mx-auto max-w-7xl px-6 py-12 md:flex md:items-center md:justify-between">
        <div className="flex justify-center space-x-6 md:order-2">
          <Link href="/terms" className="text-sm font-medium text-rose-600/80 hover:text-fuchsia-600 dark:text-rose-300/80 dark:hover:text-fuchsia-300 transition-colors">
            Terms
          </Link>
          <Link href="/privacy" className="text-sm font-medium text-rose-600/80 hover:text-fuchsia-600 dark:text-rose-300/80 dark:hover:text-fuchsia-300 transition-colors">
            Privacy
          </Link>
          <Link href="/contact" className="text-sm font-medium text-rose-600/80 hover:text-fuchsia-600 dark:text-rose-300/80 dark:hover:text-fuchsia-300 transition-colors">
            Contact 💌
          </Link>
        </div>
        <div className="mt-8 md:order-1 md:mt-0">
          <p className="text-center text-sm leading-5 text-rose-600/80 dark:text-rose-300/80">
            &copy; {new Date().getFullYear()} Tibet Beauty ✨ Made with love for your glow.
          </p>
        </div>
      </div>
    </footer>
  );
}

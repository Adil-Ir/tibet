import { HiEnvelope } from 'react-icons/hi2';
import { SparkleDivider } from './BeautyDecor';

export default function Newsletter() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32 bg-gradient-to-br from-sky-100/80 via-white to-cyan-100/60 border-t border-sky-200/60 dark:from-sky-950/40 dark:via-slate-950 dark:to-cyan-950/30 dark:border-sky-900/30">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-sky-200/60 via-transparent to-transparent dark:from-sky-900/20" />
      <span className="absolute top-8 left-[15%] text-3xl animate-float opacity-60" aria-hidden>💌</span>
      <span className="absolute bottom-12 right-[12%] text-2xl animate-float opacity-50" style={{ animationDelay: '1.5s' }} aria-hidden>✨</span>
      <span className="absolute top-1/2 right-[20%] text-xl animate-float opacity-40" style={{ animationDelay: '0.8s' }} aria-hidden>🌷</span>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8 z-10">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-sky-900 dark:text-sky-50 sm:text-4xl">
            Join the Glow Club ✨
          </h2>
          <SparkleDivider />
          <p className="mt-4 text-lg leading-8 text-sky-800/70 dark:text-sky-200/70">
            Get beauty tips, early access to new drops, and exclusive offers — straight to your inbox. No spam, just sparkle ✨
          </p>
          <form className="mt-10 max-w-md mx-auto flex flex-col sm:flex-row gap-4">
            <label htmlFor="email-address" className="sr-only">
              Email address
            </label>
            <input
              id="email-address"
              name="email"
              type="email"
              autoComplete="email"
              required
              className="min-w-0 flex-auto rounded-xl border-0 bg-white px-4 py-3.5 text-sky-900 shadow-sm ring-1 ring-inset ring-sky-200 focus:ring-2 focus:ring-inset focus:ring-sky-400 sm:text-sm sm:leading-6 w-full dark:bg-slate-900 dark:text-sky-50 dark:ring-sky-800"
              placeholder="your@email.com"
            />
            <button
              type="submit"
              className="inline-flex flex-none items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-cyan-500 px-8 py-3.5 text-sm font-semibold text-white shadow-md hover:from-sky-400 hover:to-cyan-400 transition-all w-full sm:w-auto"
            >
              <HiEnvelope className="h-5 w-5" aria-hidden />
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

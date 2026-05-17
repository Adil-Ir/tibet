export default function Newsletter() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32 bg-gradient-to-br from-blue-50 via-white to-cyan-50 border-t border-slate-200">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-200/50 via-transparent to-transparent" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8 z-10">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Join the Expedition.
          </h2>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            Subscribe to our newsletter for exclusive early access to new gear, insider stories from the peaks, and special offers.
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
              className="min-w-0 flex-auto rounded-xl border-0 bg-white px-4 py-3.5 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-200 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6 w-full"
              placeholder="Enter your email"
            />
            <button
              type="submit"
              className="flex-none rounded-xl bg-blue-600 px-8 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-colors w-full sm:w-auto"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

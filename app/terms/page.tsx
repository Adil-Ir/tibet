export default function TermsPage() {
  return (
    <div className="flex-1 w-full bg-slate-50 dark:bg-slate-950 py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl mb-8">
          Terms of Service
        </h1>
        <div className="prose prose-slate dark:prose-invert max-w-none text-slate-600 dark:text-slate-300">
          <p>Last updated: {new Date().toLocaleDateString()}</p>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-10 mb-4">1. Acceptance of Terms</h2>
          <p className="mb-6">By accessing and using Tibet Store, you accept and agree to be bound by the terms and provision of this agreement.</p>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-10 mb-4">2. Product Availability</h2>
          <p className="mb-6">All products are subject to availability. We reserve the right to discontinue any product at any time for any reason.</p>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-10 mb-4">3. Pricing</h2>
          <p>Prices for our products are subject to change without notice. We reserve the right to modify or discontinue the Service without notice at any time.</p>
        </div>
      </div>
    </div>
  );
}

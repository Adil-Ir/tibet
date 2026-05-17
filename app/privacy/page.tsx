export default function PrivacyPage() {
  return (
    <div className="flex-1 w-full bg-slate-50 dark:bg-slate-950 py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl mb-8">
          Privacy Policy
        </h1>
        <div className="prose prose-slate dark:prose-invert max-w-none text-slate-600 dark:text-slate-300">
          <p>Last updated: {new Date().toLocaleDateString()}</p>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-10 mb-4">Information We Collect</h2>
          <p className="mb-6">We collect information from you when you register on our site, place an order, subscribe to our newsletter, respond to a survey or fill out a form.</p>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-10 mb-4">How We Use Your Information</h2>
          <p className="mb-6">Any of the information we collect from you may be used to personalize your experience, improve our website, improve customer service, or process transactions.</p>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-10 mb-4">Security</h2>
          <p>We implement a variety of security measures to maintain the safety of your personal information when you place an order.</p>
        </div>
      </div>
    </div>
  );
}

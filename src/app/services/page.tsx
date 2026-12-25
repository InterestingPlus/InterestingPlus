import type { Metadata } from 'next';
import { ServicesCatalog } from '@/components/services/ServicesCatalog';

export const metadata: Metadata = {
  title: 'Software Development Services',
  description:
    'Explore all 9 custom software services by INTERESTING Plus: websites, SaaS portals, mobile apps, Windows desktop tools, browser automation, AI, APIs, maintenance, and UI/UX.',
  alternates: { canonical: '/services' },
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-white border-b border-slate-100 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold tracking-[0.09em] uppercase brand-gradient-kicker">
            9 specialized services
          </p>
          <h1 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#0D0E11] max-w-3xl leading-[1.08]">
            Find the right service by <span className="brand-gradient-text">what you want to build</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#4B505A] max-w-2xl leading-relaxed">
            Search by everyday business need — like &ldquo;billing&rdquo;, &ldquo;survey&rdquo;, &ldquo;WhatsApp&rdquo;, or &ldquo;offline&rdquo; — to jump straight to the matching service.
          </p>
        </div>
      </section>

      <section className="bg-[#FDF6F2] min-h-[55vh] py-12 sm:py-16">
        <ServicesCatalog />
      </section>
    </>
  );
}

import type { Metadata } from 'next';
import { Suspense } from 'react';
import { ContactForm } from '@/components/contact/ContactForm';

export const metadata: Metadata = {
  title: 'Contact & Free Project Quote',
  description:
    'Get a transparent milestone quote from INTERESTING Plus. Pre-fill your service or business idea and connect directly via WhatsApp, phone, or contact@interestingplus.qzz.io.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-white border-b border-slate-100 py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold tracking-[0.09em] uppercase brand-gradient-kicker">
            Free consultation &amp; quote
          </p>
          <h1 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#0D0E11] max-w-3xl leading-[1.08]">
            Tell us <span className="brand-gradient-text">what you want to build</span>
          </h1>
          <p className="mt-3 text-base sm:text-lg text-[#4B505A] max-w-2xl leading-relaxed">
            Share a short summary below. We reply with an honest approach, realistic timeline, and milestone-based cost breakdown.
          </p>
        </div>
      </section>

      <section className="bg-[#FDF6F2] py-12 sm:py-16">
        <Suspense
          fallback={
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="h-[420px] rounded-[24px] border border-[#EDE4DE] bg-white animate-pulse" />
            </div>
          }
        >
          <ContactForm />
        </Suspense>
      </section>
    </>
  );
}

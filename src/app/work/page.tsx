import type { Metadata } from 'next';
import { WorkLibrary } from '@/components/work/WorkLibrary';

export const metadata: Metadata = {
  title: 'Work Samples & Client Case Studies',
  description:
    'Browse real client projects and UI/demo work samples built by INTERESTING Plus across web apps, mobile apps, desktop software, and browser automation.',
  alternates: { canonical: '/work' },
};

export default function WorkPage() {
  return (
    <>
      <section className="bg-white border-b border-slate-100 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold tracking-[0.09em] uppercase brand-gradient-kicker">
            Work hub
          </p>
          <h1 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#0D0E11] max-w-3xl leading-[1.08]">
            Real client systems &amp; <span className="brand-gradient-text">reusable UI samples</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#4B505A] max-w-2xl leading-relaxed">
            Inspect end-to-end architecture flows from shipped projects alongside clean interface samples mapped to each service.
          </p>
        </div>
      </section>

      <section className="bg-[#FDF6F2] min-h-[55vh] py-12 sm:py-16">
        <WorkLibrary />
      </section>
    </>
  );
}

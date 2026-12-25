import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SectionHeader } from '@/components/common/SectionHeader';
import { TeamMemberCard } from '@/components/team/TeamMemberCard';
import { company, teamMembers } from '@/utils/dataHelpers';

export const metadata: Metadata = {
  title: 'About & Team',
  description:
    'Meet the founder and engineering philosophy behind INTERESTING Plus — custom, affordable software built directly for growing businesses.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  const founder = teamMembers.find((m) => m.isFounder);
  const personSchema = founder
    ? {
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: founder.name,
        jobTitle: founder.role,
        worksFor: {
          '@type': 'Organization',
          name: company.name,
        },
        url: founder.portfolioUrl,
        email: founder.email,
      }
    : null;

  return (
    <>
      {personSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      )}

      <section className="bg-white border-b border-slate-100 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold tracking-[0.09em] uppercase brand-gradient-kicker">
            About {company.name}
          </p>
          <h1 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#0D0E11] max-w-3xl leading-[1.08]">
            Agency-grade engineering{' '}
            <span className="brand-gradient-text">without agency bloat</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#4B505A] max-w-2xl leading-relaxed">
            {company.positioning}
          </p>
        </div>
      </section>

      <section className="bg-[#FDF6F2] py-14 sm:py-18 border-b border-[#F2E7DF]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            kicker="Why businesses work with us"
            title="Built to stay fast, understandable, and affordable"
          />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {company.moatHighlights.map((item, idx) => (
              <div key={item.title} className="rounded-[24px] border border-[#EDE4DE] bg-white p-6 sm:p-7">
                <p className="font-mono text-xs font-semibold text-[#7C5CFA] tabular-nums">
                  0{idx + 1}
                </p>
                <h2 className="mt-2 font-display text-xl font-bold text-[#0D0E11]">{item.title}</h2>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#4B505A]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <SectionHeader
              kicker="Leadership & engineering"
              title="Meet the team behind your product"
              description={`Currently led directly from ${company.location} — structured so new engineers and specialists slot in cleanly as projects grow.`}
            />
            <div className="space-y-6">
              {teamMembers.map((member) => (
                <TeamMemberCard key={member.id} member={member} />
              ))}
            </div>
          </div>

          <div className="rounded-[28px] dark-cta-surface p-8 sm:p-12 text-white flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold">
                Ready to speak directly with engineering?
              </h2>
              <p className="mt-1.5 text-sm sm:text-base text-slate-300">
                No sales scripts. Get an honest plan for your app, portal, or automation.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-semibold text-[#0D0E11] hover:bg-slate-100 whitespace-nowrap shrink-0"
            >
              Start a Conversation
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

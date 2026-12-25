import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SEOHead } from '../components/common/SEOHead';
import { SectionHeader } from '../components/common/SectionHeader';
import { TeamMemberCard } from '../components/team/TeamMemberCard';
import { company, teamMembers } from '../utils/dataHelpers';

export function AboutPage() {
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
    : undefined;

  return (
    <>
      <SEOHead
        title="About & Team"
        description="Meet the founder and engineering philosophy behind INTERESTING Plus — custom, affordable software built directly for growing businesses."
        pathname="/about"
        schema={personSchema}
      />

      <section className="bg-[#0B1120] text-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-sky-400">About {company.name}</p>
          <h1 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold tracking-tight max-w-3xl">
            Agency-grade engineering without agency bloat
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            {company.positioning}
          </p>
        </div>
      </section>

      {/* Our Moat */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionHeader
          kicker="Why businesses work with us"
          title="Built to stay fast, understandable, and affordable"
        />
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {company.moatHighlights.map((item, idx) => (
            <div key={item.title} className="rounded-2xl border border-slate-200 bg-white p-6">
              <p className="font-mono text-xs text-slate-400 tabular-nums">0{idx + 1}</p>
              <h2 className="mt-2 font-display text-xl font-bold text-[#0B1120]">{item.title}</h2>
              <p className="mt-2 text-sm sm:text-base leading-relaxed text-slate-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Dynamic Team Grid from team.json */}
      <section className="bg-white border-y border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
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
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-[#0B1120] p-8 sm:p-10 text-white flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold">
              Ready to speak directly with engineering?
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-slate-300">
              No sales scripts. Get an honest plan for your app, portal, or automation.
            </p>
          </div>
          <Link
            to="/contact"
            className="brand-gradient-btn inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0"
          >
            Start a Conversation
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}

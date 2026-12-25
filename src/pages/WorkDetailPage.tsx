import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SEOHead } from '../components/common/SEOHead';
import { ImageFrame } from '../components/common/ImageFrame';
import { ArchitectureFlow } from '../components/work/ArchitectureFlow';
import { ReviewCard } from '../components/work/ReviewCard';
import { buildQuoteUrl, getCaseStudyBySlug, getServiceBySlug } from '../utils/dataHelpers';

export function WorkDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const study = getCaseStudyBySlug(slug);

  if (!study) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-24 text-center">
        <SEOHead title="Case Study Not Found" pathname={`/work/${slug ?? ''}`} />
        <h1 className="font-display text-3xl font-bold text-[#0B1120]">Case study not found</h1>
        <p className="mt-3 text-slate-600">
          This case study could not be located. Browse our full work library instead.
        </p>
        <Link
          to="/work"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#0B1120] px-5 py-2.5 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Work Hub
        </Link>
      </section>
    );
  }

  return (
    <>
      <SEOHead
        title={`${study.client} Case Study`}
        description={study.summary}
        pathname={`/work/${study.slug}`}
      />

      {/* Case Study Header */}
      <section className="bg-[#0B1120] text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <Link
            to="/work"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-300 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Work &amp; Case Studies
          </Link>

          <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-sm font-medium text-sky-400">
                {study.sector} · {study.client} ({study.location})
              </p>
              <h1 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
                {study.title}
              </h1>
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-300 max-w-2xl">
                {study.summary}
              </p>
              <p className="mt-5 text-sm font-medium text-teal-300">
                {study.timelineBadge} · {study.partnershipBadge}
              </p>
            </div>
            <div className="lg:col-span-5 min-w-0 flex">
              <ImageFrame
                src={study.coverImage}
                alt={study.title}
                variant={study.mockupVariant}
                title={study.client}
                tone="dark"
                aspectClass="aspect-[16/11] lg:aspect-auto lg:h-full lg:min-h-[300px]"
              />
            </div>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-6 border-t border-white/10 pt-8 lg:grid-cols-4">
            {study.outcomes.map((item) => (
              <div key={item.label}>
                <div className="font-display text-2xl sm:text-3xl font-extrabold text-white tabular-nums">
                  {item.metric}
                </div>
                <div className="text-sm font-medium text-slate-200 mt-0.5">{item.label}</div>
                <div className="text-xs text-slate-400">{item.context}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem & Solution */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-7">
            <p className="text-xs font-semibold text-[#F43F5E]">The challenge</p>
            <h2 className="mt-1.5 font-display text-2xl font-bold text-[#0B1120]">
              Before unification
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">{study.problem}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-7">
            <p className="text-xs font-semibold text-[#0D9488]">Our engineering approach</p>
            <h2 className="mt-1.5 font-display text-2xl font-bold text-[#0B1120]">
              One shared system
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">{study.solution}</p>
          </div>
        </div>
      </section>

      {/* Interactive 5-Node Architecture Flow */}
      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <div className="mb-6">
          <p className="text-sm font-medium text-[#0284C7]">System architecture</p>
          <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1120]">
            Click any stage to inspect the data flow
          </h2>
        </div>
        <ArchitectureFlow nodes={study.architectureFlow} />
      </section>

      {/* 4 Platforms Delivered */}
      <section className="bg-white border-y border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1120] mb-6">
            Platforms delivered in this ecosystem
          </h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {study.platforms.map((platform, idx) => (
              <div
                key={platform.title}
                className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6"
              >
                <p className="text-xs font-medium text-[#0284C7] font-mono tabular-nums">
                  0{idx + 1} · {platform.type}
                </p>
                <h3 className="mt-2 font-display text-xl font-bold text-[#0B1120]">
                  {platform.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {platform.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6 rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="font-display text-lg font-bold text-[#0B1120]">Tech stack</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-700 font-medium">
                {study.techStack.join(' · ')}
              </p>
            </div>
            <div className="lg:col-span-6 rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="font-display text-lg font-bold text-[#0B1120]">Linked services</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {study.serviceSlugs.map((serviceSlug) => {
                  const s = getServiceBySlug(serviceSlug);
                  if (!s) return null;
                  return (
                    <Link
                      key={serviceSlug}
                      to={`/services/${serviceSlug}`}
                      className="rounded-md bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-sky-50 hover:text-[#0284C7] transition-colors"
                    >
                      {s.shortTitle}
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Client Review & CTA */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-8">
        <ReviewCard review={study.review} />
        <div className="rounded-2xl bg-[#0B1120] p-8 text-white flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold">
              Need a connected system like this for your team?
            </h2>
            <p className="mt-1.5 text-sm text-slate-300">
              Start with a focused Phase 1 MVP and expand safely on one shared backend.
            </p>
          </div>
          <Link
            to={buildQuoteUrl('custom-web-applications', 'Multi-Platform Business Ecosystem')}
            className="brand-gradient-btn inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0"
          >
            Discuss your project
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}

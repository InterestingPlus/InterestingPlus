import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { SEOHead } from '../components/common/SEOHead';
import { ImageFrame } from '../components/common/ImageFrame';
import { SectionHeader } from '../components/common/SectionHeader';
import { UseCaseIdeasGrid } from '../components/services/UseCaseIdeasGrid';
import { ClientProofCard, WorkSampleCard } from '../components/work/WorkCard';
import { ReviewCard } from '../components/work/ReviewCard';
import {
  buildQuoteUrl,
  company,
  getServiceBySlug,
  getWorkByServiceSlug,
} from '../utils/dataHelpers';
import { getIconByName } from '../utils/iconMap';

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = getServiceBySlug(slug);

  if (!service) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-24 text-center">
        <SEOHead title="Service Not Found" pathname={`/services/${slug ?? ''}`} />
        <h1 className="font-display text-3xl font-bold text-[#0B1120]">Service not found</h1>
        <p className="mt-3 text-slate-600">
          The service you are looking for may have moved or does not exist.
        </p>
        <Link
          to="/services"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#0B1120] px-5 py-2.5 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to all services
        </Link>
      </section>
    );
  }

  const Icon = getIconByName(service.icon);
  const { samples, proofs, totalClientsServed } = getWorkByServiceSlug(service.slug);

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.overview,
    provider: {
      '@type': 'Organization',
      name: company.name,
      url: company.website,
    },
    areaServed: 'India',
  };

  return (
    <>
      <SEOHead
        title={service.shortTitle}
        description={service.shortTagline}
        pathname={`/services/${service.slug}`}
        schema={serviceSchema}
      />

      {/* Layer 1: Service Visual Banner */}
      <section className="bg-[#0B1120] text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-300 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            All Services
          </Link>

          <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="flex items-center gap-3 text-sm text-sky-400 font-medium">
                <Icon className="h-4 w-4" />
                <span>
                  {service.indexLabel}. {service.category}
                </span>
              </div>
              <h1 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
                {service.title}
              </h1>
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-300 max-w-2xl">
                {service.overview}
              </p>

              <div className="mt-7 flex flex-wrap gap-8 border-t border-white/10 pt-6 text-sm">
                <div>
                  <span className="text-slate-400 block text-xs">Starting from</span>
                  <span className="font-display text-xl font-bold text-white tabular-nums">
                    {service.startingPrice}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block text-xs">Typical delivery</span>
                  <span className="font-display text-xl font-bold text-white tabular-nums">
                    {service.deliveryTime}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block text-xs">Client proof</span>
                  <span className="font-display text-xl font-bold text-teal-300 tabular-nums">
                    {totalClientsServed > 0
                      ? `${totalClientsServed} shipped`
                      : `${samples.length} sample${samples.length === 1 ? '' : 's'}`}
                  </span>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to={buildQuoteUrl(service.slug)}
                  className="brand-gradient-btn inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold text-white"
                >
                  Request Free Quote
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={company.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-lg border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
                >
                  Ask on WhatsApp
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 min-w-0 flex">
              <ImageFrame
                src={service.coverImage}
                alt={service.title}
                variant={service.mockupVariant}
                title={service.shortTitle}
                tone="dark"
                aspectClass="aspect-[16/11] lg:aspect-auto lg:h-full lg:min-h-[300px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Layer 2: What Can You Build? Use-Case Ideas Grid */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
        <SectionHeader
          kicker="What can you build?"
          title="Perfect if you want to build..."
          description="Click any business example below to automatically pre-fill your quote inquiry with this service and idea."
        />
        <UseCaseIdeasGrid serviceSlug={service.slug} ideas={service.useCaseIdeas} />
      </section>

      {/* What You Get & Tech Stack */}
      <section className="bg-white border-y border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1120]">
                What you receive at handover
              </h2>
              <ul className="mt-5 space-y-3">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-base text-slate-700">
                    <CheckCircle2 className="h-5 w-5 text-[#0D9488] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6">
              <h3 className="font-display text-lg font-bold text-[#0B1120]">Core technologies</h3>
              <p className="mt-2 text-sm text-slate-600">
                Modern, maintainable stack chosen for speed, low hosting cost, and clean ownership.
              </p>
              <p className="mt-4 text-sm font-medium text-[#0B1120] leading-relaxed">
                {service.techStack.join(' · ')}
              </p>
              <div className="mt-6 border-t border-slate-200 pt-5 flex items-center justify-between text-sm">
                <span className="text-slate-600">Warranty included</span>
                <span className="font-semibold text-[#0D9488]">30 days bug-fix care</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Layer 3: Derived Work Samples */}
      {samples.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
          <SectionHeader
            kicker="UI & demo samples"
            title="Preview layouts linked to this service"
            description="Reusable architecture patterns and screen concepts pulled dynamically from our work library."
          />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {samples.map((sample) => (
              <WorkSampleCard key={sample.id} sample={sample} />
            ))}
          </div>
        </section>
      )}

      {/* Layer 4: Real Client Work Proof & Reviews */}
      <section className="bg-white border-t border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
          <SectionHeader
            kicker={`Real client proof · ${totalClientsServed} project${totalClientsServed === 1 ? '' : 's'} linked`}
            title={
              totalClientsServed > 0
                ? 'Delivered client work using this capability'
                : 'Ready to be our featured case study for this service?'
            }
            description={
              totalClientsServed > 0
                ? 'Verified end-to-end delivery showing how this service performs inside a real business workflow.'
                : 'We already have working UI samples above and apply the exact same milestone process, weekly demos, and 30-day warranty to every new build.'
            }
          />

          {proofs.length > 0 ? (
            <div className="space-y-6">
              {proofs.map((proof) => (
                <div key={proof.slug} className="space-y-5">
                  <ClientProofCard proof={proof} />
                  {proof.review && <ReviewCard review={proof.review} />}
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-xl">
                <h3 className="font-display text-xl font-bold text-[#0B1120]">
                  Start with a free scope walkthrough
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">
                  Share your requirements for {service.shortTitle.toLowerCase()} and we will map the screens, cost, and timeline clearly before you commit.
                </p>
              </div>
              <Link
                to={buildQuoteUrl(service.slug)}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0B1120] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1E293B] whitespace-nowrap shrink-0"
              >
                Get estimate
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

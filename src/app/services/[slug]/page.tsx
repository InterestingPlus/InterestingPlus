import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { ImageFrame } from '@/components/common/ImageFrame';
import { SectionHeader } from '@/components/common/SectionHeader';
import { UseCaseIdeasGrid } from '@/components/services/UseCaseIdeasGrid';
import { ClientProofCard, WorkSampleCard } from '@/components/work/WorkCard';
import { ReviewCard } from '@/components/work/ReviewCard';
import {
  buildQuoteUrl,
  company,
  getServiceBySlug,
  getWorkByServiceSlug,
  services,
} from '@/utils/dataHelpers';
import { getIconByName } from '@/utils/iconMap';

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return { title: 'Service Not Found' };
  }
  return {
    title: service.shortTitle,
    description: service.shortTagline,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.shortTitle}${company.seoDefaults.titleSuffix}`,
      description: service.shortTagline,
      url: `/services/${service.slug}`,
    },
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      {/* Layer 1: Clean White Editorial Banner */}
      <section className="bg-white border-b border-slate-100">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4B505A] hover:text-[#0D0E11] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            All Services
          </Link>

          <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.08em] brand-gradient-kicker">
                <Icon className="h-4 w-4 text-[#7C5CFA]" />
                <span>
                  {service.indexLabel}. {service.category}
                </span>
              </div>
              <h1 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-[#0D0E11]">
                {service.title}
              </h1>
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#4B505A] max-w-2xl">
                {service.overview}
              </p>

              <div className="mt-7 flex flex-wrap gap-8 border-t border-slate-100 pt-6 text-sm">
                <div>
                  <span className="text-slate-500 block text-xs">Starting from</span>
                  <span className="font-display text-xl font-extrabold text-[#0D0E11] tabular-nums">
                    {service.startingPrice}
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 block text-xs">Typical delivery</span>
                  <span className="font-display text-xl font-extrabold text-[#0D0E11] tabular-nums">
                    {service.deliveryTime}
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 block text-xs">Client proof</span>
                  <span className="font-display text-xl font-extrabold text-[#0D9488] tabular-nums">
                    {totalClientsServed > 0
                      ? `${totalClientsServed} shipped`
                      : `${samples.length} sample${samples.length === 1 ? '' : 's'}`}
                  </span>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href={buildQuoteUrl(service.slug)}
                  className="brand-pill-primary inline-flex items-center justify-center gap-2 px-7 py-3 text-sm font-semibold"
                >
                  Request Free Quote
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={company.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="brand-pill-secondary inline-flex items-center justify-center px-6 py-3 text-sm font-semibold"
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
                aspectClass="aspect-[16/11] lg:aspect-auto lg:h-full lg:min-h-[300px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Layer 2: Use-Case Ideas Grid (Warm Blush) */}
      <section className="bg-[#FDF6F2] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            kicker="What can you build?"
            title="Perfect if you want to build..."
            description="Click any business example below to automatically pre-fill your quote inquiry with this service and idea."
          />
          <UseCaseIdeasGrid serviceSlug={service.slug} ideas={service.useCaseIdeas} />
        </div>
      </section>

      {/* What You Get & Tech Stack (Pure White) */}
      <section className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#0D0E11]">
                What you receive at handover
              </h2>
              <ul className="mt-5 space-y-3">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-base text-[#3F444E]">
                    <CheckCircle2 className="h-5 w-5 text-[#0D9488] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 rounded-[24px] border border-[#EDE4DE] bg-[#FDF6F2] p-6 sm:p-7">
              <h3 className="font-display text-lg font-bold text-[#0D0E11]">Core technologies</h3>
              <p className="mt-2 text-sm text-[#4B505A]">
                Modern, maintainable stack chosen for speed, low hosting cost, and clean ownership.
              </p>
              <p className="mt-4 text-sm font-semibold text-[#0D0E11] leading-relaxed">
                {service.techStack.join(' · ')}
              </p>
              <div className="mt-6 border-t border-[#E9DCD4] pt-5 flex items-center justify-between text-sm">
                <span className="text-[#4B505A]">Warranty included</span>
                <span className="font-semibold text-[#0D9488]">30 days bug-fix care</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Layer 3: Derived Work Samples (Warm Blush) */}
      {samples.length > 0 && (
        <section className="bg-[#FDF6F2] py-14 sm:py-18 border-y border-[#F2E7DF]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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
          </div>
        </section>
      )}

      {/* Layer 4: Real Client Work Proof & Reviews (Pure White) */}
      <section className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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
            <div className="rounded-[28px] dark-cta-surface p-8 sm:p-10 text-white flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-xl">
                <h3 className="font-display text-2xl font-bold">
                  Start with a free scope walkthrough
                </h3>
                <p className="mt-1.5 text-sm text-slate-300">
                  Share your requirements for {service.shortTitle.toLowerCase()} and we will map the screens, cost, and timeline clearly before you commit.
                </p>
              </div>
              <Link
                href={buildQuoteUrl(service.slug)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0D0E11] hover:bg-slate-100 whitespace-nowrap shrink-0"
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

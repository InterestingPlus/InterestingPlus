import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import { SEOHead } from '../components/common/SEOHead';
import { SectionHeader } from '../components/common/SectionHeader';
import { ScrollReveal } from '../components/common/ScrollReveal';
import { ImageFrame } from '../components/common/ImageFrame';
import { ServiceCard } from '../components/services/ServiceCard';
import { ClientProofCard } from '../components/work/WorkCard';
import { ReviewCard } from '../components/work/ReviewCard';
import { ProductCard } from '../components/products/ProductCard';
import {
  buildQuoteUrl,
  clientProofs,
  company,
  pricingInfo,
  processPolicies,
  processSteps,
  products,
  services,
} from '../utils/dataHelpers';
import { getIconByName } from '../utils/iconMap';

export function HomePage() {
  const featuredServices = services.filter((s) => s.featured);
  const flagshipProof = clientProofs[0];

  return (
    <>
      <SEOHead
        title={company.seoDefaults.defaultTitle}
        description={company.seoDefaults.defaultDescription}
        pathname="/"
      />

      {/* Hero Section — Deep Slate Accent Surface */}
      <section className="relative overflow-hidden bg-[#0B1120] text-white">
        <div
          className="pointer-events-none absolute -top-24 right-0 h-[460px] w-[460px] rounded-full bg-[#0EA5E9]/15 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-0 left-0 h-[320px] w-[320px] rounded-full bg-[#F43F5E]/10 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-stretch">
            {/* Hero Copy */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 flex flex-col justify-center"
            >
              <p className="text-sm font-medium text-sky-400">
                Full-spectrum software studio · {company.city}, {company.region}
              </p>

              <h1 className="mt-4 font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight leading-[1.08] text-white">
                Custom software built for{' '}
                <span className="brand-gradient-text">real business workflows.</span>
              </h1>

              <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-300 max-w-xl">
                {company.heroSubheadline}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/contact"
                  className="brand-gradient-btn inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
                >
                  Start a Project
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={company.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/[0.05] px-5 py-3 text-sm font-semibold text-white hover:bg-white/[0.1] transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-teal-400" />
                  WhatsApp Direct
                </a>
              </div>

              <p className="mt-6 text-xs text-slate-400">
                Milestone payments: {pricingInfo.milestoneNote}
              </p>
            </motion.div>

            {/* Hero Focal Visual: Flagship Ecosystem Preview */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 flex flex-col"
            >
              <div className="flex-1 overflow-hidden rounded-2xl border border-white/15 bg-[#111A2E] shadow-2xl flex flex-col">
                <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
                  <span className="text-xs font-semibold text-slate-200">
                    Featured Delivery · A.F. Infosys
                  </span>
                  <span className="text-xs font-mono text-teal-300 tabular-nums">6-week MVP</span>
                </div>
                <div className="flex-1 min-h-[260px] flex">
                  <ImageFrame
                    src={flagshipProof?.coverImage}
                    alt="Unified 4-platform GovTech ecosystem preview"
                    variant="ecosystem"
                    title="A.F. Infosys Ecosystem"
                    framed={false}
                    aspectClass="h-full w-full"
                  />
                </div>
                <Link
                  to={`/work/${flagshipProof.slug}`}
                  className="flex items-center justify-between border-t border-white/10 px-4 py-3 text-xs font-semibold text-sky-300 hover:bg-white/[0.04] transition-colors"
                >
                  <span>Inspect 4-platform architecture flow</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Full-Width Trust Metrics Strip */}
        <div className="border-t border-white/10 bg-white/[0.03]">
          <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
              {company.metrics.map((item) => (
                <div key={item.label}>
                  <div className="font-display text-2xl sm:text-3xl font-extrabold text-white tabular-nums">
                    {item.value}
                  </div>
                  <div className="text-sm font-medium text-slate-200 mt-0.5">{item.label}</div>
                  <div className="text-xs text-slate-400">{item.detail}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Core Services Preview with Interactive Use-Case Ideas */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8">
        <SectionHeader
          kicker="What we build"
          title="Pick the exact software your business needs"
          description="Skip technical jargon. Click any real-world use case below to start a tailored quote, or open a service to see deliverables, samples, and client proof."
          action={
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284C7] hover:text-[#0B1120] transition-colors whitespace-nowrap"
            >
              Browse all {services.length} services
              <ArrowRight className="h-4 w-4" />
            </Link>
          }
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featuredServices.map((service, index) => (
            <ScrollReveal key={service.slug} delay={Math.min(index * 0.04, 0.2)}>
              <ServiceCard service={service} />
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Flagship Real Client Proof */}
      <section className="bg-white border-y border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8">
          <SectionHeader
            kicker="Real client proof"
            title="One shared backend powering four live platforms"
            description="See how we turned manual spreadsheets and repetitive portal typing into an integrated digital ecosystem shipped on time and scaled over 18 months."
            action={
              <Link
                to="/work"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284C7] hover:text-[#0B1120] transition-colors whitespace-nowrap"
              >
                View work hub
                <ArrowRight className="h-4 w-4" />
              </Link>
            }
          />

          <div className="space-y-6">
            {flagshipProof && (
              <ScrollReveal>
                <ClientProofCard proof={flagshipProof} />
              </ScrollReveal>
            )}
            {flagshipProof?.review && (
              <ScrollReveal delay={0.08}>
                <ReviewCard review={flagshipProof.review} />
              </ScrollReveal>
            )}
          </div>
        </div>
      </section>

      {/* In-House Products */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8">
        <SectionHeader
          kicker="Built in-house"
          title="Products we engineer and maintain ourselves"
          description="Beyond client systems, we build practical software products tailored for everyday professionals and local businesses."
          action={
            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284C7] hover:text-[#0B1120] transition-colors whitespace-nowrap"
            >
              All products
              <ArrowRight className="h-4 w-4" />
            </Link>
          }
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {products.map((product, index) => (
            <ScrollReveal key={product.slug} delay={index * 0.06}>
              <ProductCard product={product} />
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Visual Onboarding Process & Policies */}
      <section className="bg-[#0B1120] text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8">
          <SectionHeader
            tone="dark"
            kicker="Clear onboarding"
            title="Zero guesswork from first call to final handover"
            description="You see working screens every single week and know the exact scope, revision rules, and post-delivery support upfront."
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {processSteps.map((step, index) => {
              const Icon = getIconByName(step.icon);
              return (
                <ScrollReveal key={step.number} delay={index * 0.04}>
                  <div className="h-full rounded-xl border border-white/10 bg-white/[0.04] p-5">
                    <div className="flex items-center justify-between">
                      <Icon className="h-5 w-5 text-sky-400" />
                      <span className="font-mono text-xs text-slate-400 tabular-nums">{step.number}</span>
                    </div>
                    <h3 className="mt-4 font-display text-base font-bold text-white">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">{step.summary}</p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
            {processPolicies.map((policy) => {
              const Icon = getIconByName(policy.icon);
              return (
                <div
                  key={policy.title}
                  className="rounded-xl border border-white/10 bg-[#111A2E] p-6"
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4 text-teal-400" />
                    <h3 className="font-display text-base font-bold text-white">{policy.title}</h3>
                  </div>
                  <p className="mt-2 text-sm font-medium text-sky-300">{policy.highlight}</p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{policy.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Transparent Affordable Pricing */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8">
        <SectionHeader
          kicker="Transparent starting tiers"
          title="Startup-friendly pricing with milestone protection"
          description={pricingInfo.milestoneNote}
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {pricingInfo.tiers.map((tier) => (
            <article
              key={tier.id}
              className={`flex flex-col rounded-2xl border p-6 transition-all ${
                tier.featured
                  ? 'border-[#0EA5E9] bg-[#0B1120] text-white shadow-lg'
                  : 'border-slate-200 bg-white text-[#0B1120]'
              }`}
            >
              <p className={`text-xs font-medium ${tier.featured ? 'text-sky-400' : 'text-slate-500'}`}>
                {tier.timeline} · {tier.unit}
              </p>
              <h3 className="mt-1.5 font-display text-xl font-bold tracking-tight">{tier.name}</h3>
              <div className="mt-3 font-display text-3xl font-extrabold tabular-nums">
                {tier.price}
              </div>
              <p
                className={`mt-2.5 text-sm leading-relaxed ${
                  tier.featured ? 'text-slate-300' : 'text-slate-600'
                }`}
              >
                {tier.bestFor}
              </p>

              <ul className="mt-5 space-y-2.5 border-t border-current/10 pt-5 text-sm">
                {tier.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check
                      className={`h-4 w-4 shrink-0 mt-0.5 ${
                        tier.featured ? 'text-teal-400' : 'text-[#0D9488]'
                      }`}
                    />
                    <span className={tier.featured ? 'text-slate-200' : 'text-slate-700'}>
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-6">
                <Link
                  to={buildQuoteUrl(tier.serviceSlug, tier.name)}
                  className={`inline-flex w-full items-center justify-center gap-1.5 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
                    tier.featured
                      ? 'brand-gradient-btn text-white'
                      : 'bg-slate-100 text-[#0B1120] hover:bg-[#0B1120] hover:text-white'
                  }`}
                >
                  Request this estimate
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-6 text-xs text-slate-500 max-w-3xl">{pricingInfo.disclaimer}</p>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-br from-[#0B1120] via-[#111D35] to-[#0C2E3A] p-8 sm:p-12 lg:p-14 text-white flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
              Have a workflow you want to automate or launch?
            </h2>
            <p className="mt-3 text-base text-slate-300 leading-relaxed">
              Send a quick summary and receive a realistic timeline, milestone breakdown, and honest starting estimate — no pressure and no jargon.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/contact"
              className="brand-gradient-btn inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold text-white"
            >
              Request Free Quote
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={company.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
            >
              WhatsApp {company.contact.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

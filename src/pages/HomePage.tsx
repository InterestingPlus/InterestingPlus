import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { SEOHead } from '../components/common/SEOHead';
import { SectionHeader } from '../components/common/SectionHeader';
import { ScrollReveal } from '../components/common/ScrollReveal';
import {
  AutomationPipelineGraphic,
  BuildSelectorGraphic,
  CaseStudySnapshotGraphic,
} from '../components/home/ShowcaseGraphics';
import { ServiceCard } from '../components/services/ServiceCard';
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

      {/* Band 1: Centered Pure White Editorial Hero */}
      <section className="bg-white pt-16 pb-16 sm:pt-24 sm:pb-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-sm sm:text-base font-medium text-[#0D0E11] mb-4">
              Build. Automate. Scale.
            </p>

            <h1 className="font-display text-[2.65rem] sm:text-6xl lg:text-[4.75rem] font-extrabold tracking-[-0.04em] leading-[1.08] text-[#0D0E11]">
              Custom software.
              <span className="block brand-gradient-text mt-1 pb-2">One studio ecosystem.</span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[#4B505A]">
              Web apps, Android &amp; iOS apps, Windows desktop tools, browser automation, and practical AI integrations — built without bloated templates at transparent milestone pricing.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                to="/contact"
                className="brand-pill-primary inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold shadow-sm"
              >
                Start a Project
              </Link>
              <a
                href="#pricing"
                className="brand-pill-secondary inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold"
              >
                View Pricing
              </a>
            </div>
          </motion.div>

          {/* Clean Typographic Trust Strip */}
          <div className="mt-16 border-t border-slate-100 pt-10">
            <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-slate-400 mb-7">
              Built for growing businesses across Gujarat &amp; India
            </p>
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
              {company.metrics.map((item) => (
                <div key={item.label} className="text-center">
                  <div className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0D0E11] tabular-nums">
                    {item.value}
                  </div>
                  <div className="mt-1 text-xs sm:text-sm font-medium text-[#4B505A]">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Band 2: Alternating Showcase #1 — Pure White (Text Left / Warm Peach Graphic Right) */}
      <section className="bg-white py-16 sm:py-24 border-t border-slate-100">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-center">
            <ScrollReveal className="lg:col-span-6 space-y-5">
              <p className="text-xs font-bold tracking-[0.09em] uppercase brand-gradient-kicker">
                Custom Platforms
              </p>
              <h2 className="font-display text-3xl sm:text-[2.65rem] font-extrabold tracking-[-0.03em] leading-[1.08] text-[#0D0E11]">
                Tailored software. Zero template bloat.
              </h2>
              <p className="text-base sm:text-[17px] leading-relaxed text-[#4B505A] max-w-lg">
                Replace scattered spreadsheets and rigid off-the-shelf tools with fast, role-based web portals, mobile apps, and offline Windows software built around your real workflow.
              </p>
              <ul className="space-y-2.5 pt-1 text-sm sm:text-[15px] text-[#3F444E]">
                {[
                  'Inventory, billing, CRM, payroll & booking systems',
                  'Android & iOS apps synced with your admin dashboard',
                  'Offline-first Windows desktop tools for fast counters',
                  'Milestone payments: 40% kickoff · 30% demo · 30% handover',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="text-[#EA7D6C] font-bold shrink-0" aria-hidden="true">→</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-3">
                <Link
                  to="/services"
                  className="brand-pill-primary inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold"
                >
                  Explore All Services
                </Link>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.08} className="lg:col-span-6">
              <BuildSelectorGraphic />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Band 3: Alternating Showcase #2 — Soft Warm Blush (Visual Left / Text Right) */}
      <section className="bg-[#FDF6F2] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-center">
            <ScrollReveal className="lg:col-span-6 order-2 lg:order-1">
              <CaseStudySnapshotGraphic />
            </ScrollReveal>

            <ScrollReveal delay={0.08} className="lg:col-span-6 order-1 lg:order-2 space-y-5">
              <p className="text-xs font-bold tracking-[0.09em] uppercase text-[#D95D39]">
                Real Client Proof · A.F. Infosys
              </p>
              <h2 className="font-display text-3xl sm:text-[2.65rem] font-extrabold tracking-[-0.03em] leading-[1.08] text-[#0D0E11]">
                One backend powering four live platforms.
              </h2>
              <p className="text-base sm:text-[17px] leading-relaxed text-[#4B505A] max-w-lg">
                We unified A.F. Infosys&apos;s entire municipal tax workflow on one cost-optimized Node.js + MongoDB server paired with Google Sheets and Drive storage.
              </p>
              <ul className="space-y-2.5 pt-1 text-sm sm:text-[15px] text-[#3F444E]">
                {[
                  'Admin CRM with 5-head tax valuation & surveyor payroll',
                  'React Native Android app for field property surveys',
                  'Chrome auto data-entry extension for Gram Suvidha',
                  'Print-ready A4 village property tax billing portal',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="text-[#EA7D6C] font-bold shrink-0" aria-hidden="true">→</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-3 flex flex-wrap gap-3">
                <Link
                  to={`/work/${flagshipProof.slug}`}
                  className="brand-pill-primary inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold"
                >
                  See Case Study
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Band 4: Alternating Showcase #3 — Pure White (Text Left / Interactive Pipeline Right) */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-center">
            <ScrollReveal className="lg:col-span-6 space-y-5">
              <p className="text-xs font-bold tracking-[0.09em] uppercase text-[#7C3AED]">
                Automation &amp; AI
              </p>
              <h2 className="font-display text-3xl sm:text-[2.65rem] font-extrabold tracking-[-0.03em] leading-[1.08] text-[#0D0E11]">
                Automate every process. Connect every system.
              </h2>
              <p className="text-base sm:text-[17px] leading-relaxed text-[#4B505A] max-w-lg">
                Cut repetitive manual data entry with custom Chrome extensions, WhatsApp bill dispatch, Google Sheets auto-sync, and practical AI assistants grounded on your business data.
              </p>
              <ul className="space-y-2.5 pt-1 text-sm sm:text-[15px] text-[#3F444E]">
                {[
                  'Auto-fill government & business portals from your server',
                  'Send PDF bills, reminders & alerts via WhatsApp API',
                  'Extract structured data from scanned PDFs & invoices',
                  'Add 24/7 website inquiry assistants with WhatsApp handoff',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="text-[#EA7D6C] font-bold shrink-0" aria-hidden="true">→</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-3">
                <Link
                  to="/services/browser-extensions-automation"
                  className="brand-pill-primary inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold"
                >
                  Explore Automation
                </Link>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.08} className="lg:col-span-6">
              <AutomationPipelineGraphic />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Band 5: Services Directory Preview with Interactive Use-Case Buttons */}
      <section className="bg-[#FDF6F2] py-16 sm:py-22 border-y border-[#F2E7DF]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            kicker="What can you build?"
            title="Pick the exact service for your workflow"
            description="Click any business example below to pre-fill your free quote brief, or explore a service to view deliverables, UI samples, and client proof."
            action={
              <Link
                to="/services"
                className="brand-pill-secondary inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold whitespace-nowrap"
              >
                All {services.length} services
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
        </div>
      </section>

      {/* Band 6: In-House Products & Client Review */}
      <section className="bg-white py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          <div>
            <SectionHeader
              kicker="Built in-house"
              title="Products we engineer and maintain ourselves"
              description="Practical software products created by our studio for professionals and local businesses."
              action={
                <Link
                  to="/products"
                  className="brand-pill-secondary inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold whitespace-nowrap"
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
          </div>

          {flagshipProof?.review && (
            <ScrollReveal>
              <ReviewCard review={flagshipProof.review} />
            </ScrollReveal>
          )}
        </div>
      </section>

      {/* Band 7: Clear Onboarding Timeline & Policies (Soft Warm Blush) */}
      <section className="bg-[#FDF6F2] py-16 sm:py-22 border-y border-[#F2E7DF]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            kicker="Clear onboarding"
            title="Zero guesswork from first call to final handover"
            description="Weekly live staging links, transparent revision rounds, and 30 days of complimentary bug-fix warranty after launch."
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {processSteps.map((step, index) => {
              const Icon = getIconByName(step.icon);
              return (
                <ScrollReveal key={step.number} delay={index * 0.04}>
                  <div className="h-full rounded-2xl border border-[#EDE4DE] bg-white p-5">
                    <div className="flex items-center justify-between">
                      <Icon className="h-5 w-5 text-[#7C5CFA]" />
                      <span className="font-mono text-xs text-slate-400 tabular-nums">
                        {step.number}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-base font-bold text-[#0D0E11]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4B505A]">{step.summary}</p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {processPolicies.map((policy) => {
              const Icon = getIconByName(policy.icon);
              return (
                <div
                  key={policy.title}
                  className="rounded-2xl border border-[#EDE4DE] bg-white p-6"
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4 text-[#EA7D6C]" />
                    <h3 className="font-display text-base font-bold text-[#0D0E11]">
                      {policy.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm font-semibold text-[#6D28D9]">{policy.highlight}</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B505A]">
                    {policy.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Band 8: Transparent Starting Pricing (Pure White) */}
      <section id="pricing" className="bg-white py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            kicker="Transparent starting tiers"
            title="Startup-friendly pricing with milestone protection"
            description={pricingInfo.milestoneNote}
          />

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {pricingInfo.tiers.map((tier) => (
              <article
                key={tier.id}
                className={`flex flex-col rounded-[24px] border p-6 transition-all ${
                  tier.featured
                    ? 'border-[#0D0E11] bg-[#0C1829] text-white shadow-xl'
                    : 'border-[#EDE4DE] bg-white text-[#0D0E11]'
                }`}
              >
                <p
                  className={`text-xs font-semibold ${
                    tier.featured ? 'text-[#F48F78]' : 'text-[#7C5CFA]'
                  }`}
                >
                  {tier.timeline} · {tier.unit}
                </p>
                <h3 className="mt-1.5 font-display text-xl font-bold tracking-tight">
                  {tier.name}
                </h3>
                <div className="mt-3 font-display text-3xl font-extrabold tabular-nums">
                  {tier.price}
                </div>
                <p
                  className={`mt-2.5 text-sm leading-relaxed ${
                    tier.featured ? 'text-slate-300' : 'text-[#4B505A]'
                  }`}
                >
                  {tier.bestFor}
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-current/10 pt-5 text-sm">
                  {tier.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        className={`h-4 w-4 shrink-0 mt-0.5 ${
                          tier.featured ? 'text-[#B48CF6]' : 'text-[#0D9488]'
                        }`}
                      />
                      <span className={tier.featured ? 'text-slate-200' : 'text-[#3F444E]'}>
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6">
                  <Link
                    to={buildQuoteUrl(tier.serviceSlug, tier.name)}
                    className={`inline-flex w-full items-center justify-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                      tier.featured
                        ? 'bg-white text-[#0D0E11] hover:bg-slate-100'
                        : 'bg-[#0D0E11] text-white hover:bg-[#23262E]'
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
        </div>
      </section>

      {/* Band 9: Signature Rounded Deep Navy CTA Card */}
      <section className="bg-white px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl dark-cta-surface rounded-[28px] px-6 py-16 sm:px-12 sm:py-20 text-center text-white shadow-sm">
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em]">
            See what we can build together
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base sm:text-lg text-slate-300 leading-relaxed">
            Share your workflow and get a realistic timeline, milestone breakdown, and honest starting estimate — no pressure and no jargon.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-full bg-white px-7 py-3 text-sm font-semibold text-[#0D0E11] hover:bg-slate-100 transition-colors"
            >
              Get a Free Quote
            </Link>
            <a
              href={company.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/[0.06] px-7 py-3 text-sm font-semibold text-white hover:bg-white/[0.12] transition-colors"
            >
              WhatsApp {company.contact.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

import { useEffect, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  RotateCcw,
} from 'lucide-react';
import { SEOHead } from '../components/common/SEOHead';
import {
  buildWhatsAppInquiryUrl,
  company,
  getServiceBySlug,
  services,
  validateInquiryForm,
} from '../utils/dataHelpers';
import type { InquiryFormValues, InquiryValidationErrors } from '../types/data';

const BUDGET_OPTIONS = [
  'Under ₹10,000',
  '₹10,000 – ₹25,000',
  '₹25,000 – ₹50,000',
  '₹50,000+',
  'Not sure yet — suggest estimate',
];

const TIMELINE_OPTIONS = [
  'Urgent (1–2 weeks)',
  'Standard (3–6 weeks)',
  'Flexible / Multi-phase',
  'Monthly AMC / Ongoing',
];

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('service') ?? '';
  const initialIdea = searchParams.get('idea') ?? '';

  const [values, setValues] = useState<InquiryFormValues>({
    name: '',
    phone: '',
    email: '',
    businessName: '',
    serviceSlug: getServiceBySlug(initialService)?.slug ?? '',
    ideaLabel: initialIdea,
    budget: BUDGET_OPTIONS[1],
    timeline: TIMELINE_OPTIONS[1],
    message: initialIdea
      ? `Interested in building: ${initialIdea}. Here are a few details about our workflow:`
      : '',
  });

  const [errors, setErrors] = useState<InquiryValidationErrors>({});
  const [submitted, setSubmitted] = useState(false);

  // Sync query params when user clicks a new service/use-case link while already on /contact
  useEffect(() => {
    const paramService = searchParams.get('service') ?? '';
    const paramIdea = searchParams.get('idea') ?? '';
    if (paramService || paramIdea) {
      setValues((prev) => ({
        ...prev,
        serviceSlug: getServiceBySlug(paramService)?.slug ?? prev.serviceSlug,
        ideaLabel: paramIdea || prev.ideaLabel,
        message:
          paramIdea && !prev.message.includes(paramIdea)
            ? `Interested in building: ${paramIdea}. Here are a few details about our workflow:`
            : prev.message,
      }));
      setSubmitted(false);
    }
  }, [searchParams]);

  const selectedService = getServiceBySlug(values.serviceSlug);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateInquiryForm(values);
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      return;
    }
    setSubmitted(true);
  };

  const whatsappSummaryUrl = buildWhatsAppInquiryUrl({
    name: values.name,
    businessName: values.businessName,
    serviceTitle: selectedService?.shortTitle,
    ideaLabel: values.ideaLabel,
    budget: values.budget,
    timeline: values.timeline,
    message: values.message,
  });

  return (
    <>
      <SEOHead
        title="Contact & Free Project Quote"
        description="Get a transparent milestone quote from INTERESTING Plus. Pre-fill your service or business idea and connect directly via WhatsApp, phone, or email."
        pathname="/contact"
      />

      <section className="bg-[#0B1120] text-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-sky-400">Free consultation &amp; quote</p>
          <h1 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold tracking-tight max-w-3xl">
            Tell us what you want to build
          </h1>
          <p className="mt-3 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Share a short summary below. We reply with an honest approach, realistic timeline, and milestone-based cost breakdown.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
          {/* Inquiry Form */}
          <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            {submitted ? (
              <div className="space-y-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-7 w-7 text-[#0D9488] shrink-0 mt-0.5" />
                  <div>
                    <h2 className="font-display text-2xl font-bold text-[#0B1120]">
                      Inquiry ready to send
                    </h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      Thanks, <strong>{values.name}</strong>. Your project brief is structured below — tap WhatsApp for the fastest response directly with Jatin Poriya, or open your email client.
                    </p>
                  </div>
                </div>

                <dl className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 space-y-2.5 text-sm">
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="text-slate-500">Selected service</dt>
                    <dd className="font-semibold text-[#0B1120]">
                      {selectedService?.shortTitle ?? 'General Inquiry'}
                    </dd>
                  </div>
                  {values.ideaLabel && (
                    <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                      <dt className="text-slate-500">Use-case focus</dt>
                      <dd className="font-semibold text-[#0B1120]">{values.ideaLabel}</dd>
                    </div>
                  )}
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="text-slate-500">Budget &amp; timeline</dt>
                    <dd className="font-medium text-[#0B1120]">
                      {values.budget} · {values.timeline}
                    </dd>
                  </div>
                  <div className="pt-2 border-t border-slate-200">
                    <dt className="text-slate-500 mb-1">Project summary</dt>
                    <dd className="text-slate-700 leading-relaxed">{values.message}</dd>
                  </div>
                </dl>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={whatsappSummaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="brand-gradient-btn inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold text-white"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Send Brief on WhatsApp
                  </a>
                  <a
                    href={`mailto:${company.contact.email}?subject=${encodeURIComponent(
                      `Project Inquiry: ${selectedService?.shortTitle || values.ideaLabel || 'Custom Software'}`
                    )}&body=${encodeURIComponent(
                      `Name: ${values.name}\nPhone: ${values.phone}\nBusiness: ${values.businessName || '-'}\nService: ${selectedService?.title ?? '-'}\nIdea: ${values.ideaLabel || '-'}\nBudget: ${values.budget}\nTimeline: ${values.timeline}\n\n${values.message}`
                    )}`}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-[#0B1120] hover:bg-slate-50"
                  >
                    <Mail className="h-4 w-4" />
                    Open in Email
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="inline-flex items-center gap-1.5 px-3 py-3 text-sm font-medium text-slate-600 hover:text-[#0B1120]"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Edit brief
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {(selectedService || values.ideaLabel) && (
                  <div className="rounded-xl border border-sky-200 bg-sky-50/60 px-4 py-3 text-sm text-[#0369A1]">
                    Pre-filled for{' '}
                    <strong>{selectedService?.shortTitle ?? 'your project'}</strong>
                    {values.ideaLabel ? ` · ${values.ideaLabel}` : ''}.
                  </div>
                )}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="block text-sm font-medium text-[#0B1120] mb-1.5">
                      Your name <span className="text-[#F43F5E]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={values.name}
                      onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
                      placeholder="e.g. Rajesh Patel"
                      aria-invalid={Boolean(errors.name)}
                      className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#0B1120] placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                        errors.name
                          ? 'border-[#F43F5E] focus:ring-[#F43F5E]/20'
                          : 'border-slate-200 focus:border-[#0EA5E9] focus:ring-[#0EA5E9]/20'
                      }`}
                    />
                    {errors.name && <p className="mt-1 text-xs text-[#E11D48]">{errors.name}</p>}
                  </div>

                  <div>
                    <label htmlFor="contact-phone" className="block text-sm font-medium text-[#0B1120] mb-1.5">
                      Phone / WhatsApp <span className="text-[#F43F5E]">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={values.phone}
                      onChange={(e) => setValues((v) => ({ ...v, phone: e.target.value }))}
                      placeholder="+91 98765 43210"
                      aria-invalid={Boolean(errors.phone)}
                      className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#0B1120] placeholder:text-slate-400 focus:outline-none focus:ring-2 tabular-nums ${
                        errors.phone
                          ? 'border-[#F43F5E] focus:ring-[#F43F5E]/20'
                          : 'border-slate-200 focus:border-[#0EA5E9] focus:ring-[#0EA5E9]/20'
                      }`}
                    />
                    {errors.phone && <p className="mt-1 text-xs text-[#E11D48]">{errors.phone}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-email" className="block text-sm font-medium text-[#0B1120] mb-1.5">
                      Email (optional)
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={values.email}
                      onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
                      placeholder="you@company.com"
                      aria-invalid={Boolean(errors.email)}
                      className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#0B1120] placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                        errors.email
                          ? 'border-[#F43F5E] focus:ring-[#F43F5E]/20'
                          : 'border-slate-200 focus:border-[#0EA5E9] focus:ring-[#0EA5E9]/20'
                      }`}
                    />
                    {errors.email && <p className="mt-1 text-xs text-[#E11D48]">{errors.email}</p>}
                  </div>

                  <div>
                    <label htmlFor="contact-business" className="block text-sm font-medium text-[#0B1120] mb-1.5">
                      Business / Company
                    </label>
                    <input
                      id="contact-business"
                      type="text"
                      value={values.businessName}
                      onChange={(e) => setValues((v) => ({ ...v, businessName: e.target.value }))}
                      placeholder="Optional"
                      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0B1120] placeholder:text-slate-400 focus:border-[#0EA5E9] focus:outline-none focus:ring-2 focus:ring-[#0EA5E9]/20"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-service" className="block text-sm font-medium text-[#0B1120] mb-1.5">
                    Service needed
                  </label>
                  <select
                    id="contact-service"
                    value={values.serviceSlug}
                    onChange={(e) => setValues((v) => ({ ...v, serviceSlug: e.target.value }))}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0B1120] focus:border-[#0EA5E9] focus:outline-none focus:ring-2 focus:ring-[#0EA5E9]/20"
                  >
                    <option value="">Not sure yet — help me choose</option>
                    {services.map((service) => (
                      <option key={service.slug} value={service.slug}>
                        {service.indexLabel}. {service.shortTitle} ({service.startingPrice})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-budget" className="block text-sm font-medium text-[#0B1120] mb-1.5">
                      Approx. budget
                    </label>
                    <select
                      id="contact-budget"
                      value={values.budget}
                      onChange={(e) => setValues((v) => ({ ...v, budget: e.target.value }))}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0B1120] focus:border-[#0EA5E9] focus:outline-none focus:ring-2 focus:ring-[#0EA5E9]/20"
                    >
                      {BUDGET_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-timeline" className="block text-sm font-medium text-[#0B1120] mb-1.5">
                      Preferred timeline
                    </label>
                    <select
                      id="contact-timeline"
                      value={values.timeline}
                      onChange={(e) => setValues((v) => ({ ...v, timeline: e.target.value }))}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0B1120] focus:border-[#0EA5E9] focus:outline-none focus:ring-2 focus:ring-[#0EA5E9]/20"
                    >
                      {TIMELINE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-sm font-medium text-[#0B1120] mb-1.5">
                    What would you like to build? <span className="text-[#F43F5E]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={values.message}
                    onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
                    placeholder="Briefly describe the workflow, screens, or problem you want to solve..."
                    aria-invalid={Boolean(errors.message)}
                    className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#0B1120] placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                      errors.message
                        ? 'border-[#F43F5E] focus:ring-[#F43F5E]/20'
                        : 'border-slate-200 focus:border-[#0EA5E9] focus:ring-[#0EA5E9]/20'
                    }`}
                  />
                  {errors.message && <p className="mt-1 text-xs text-[#E11D48]">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  className="brand-gradient-btn w-full rounded-xl px-6 py-3.5 text-sm font-semibold text-white transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0EA5E9]"
                >
                  Prepare Free Quote Brief
                </button>
              </form>
            )}
          </div>

          {/* Direct Contact Details */}
          <aside className="lg:col-span-5 space-y-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
              <h2 className="font-display text-xl font-bold text-[#0B1120]">Direct channels</h2>
              <p className="text-sm text-slate-600">
                {company.contact.responseTime}. {company.contact.workingHours}.
              </p>

              <div className="space-y-4 border-t border-slate-100 pt-5 text-sm">
                <a
                  href={company.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 rounded-xl border border-slate-200 p-3.5 hover:border-[#0D9488] hover:bg-teal-50/40 transition-colors"
                >
                  <MessageCircle className="h-5 w-5 text-[#0D9488] shrink-0" />
                  <div>
                    <div className="font-semibold text-[#0B1120]">WhatsApp Direct</div>
                    <div className="text-xs text-slate-500 tabular-nums">{company.contact.phoneDisplay}</div>
                  </div>
                </a>

                <a
                  href={`tel:${company.contact.phoneRaw}`}
                  className="flex items-center gap-3.5 rounded-xl border border-slate-200 p-3.5 hover:border-[#0EA5E9] hover:bg-sky-50/40 transition-colors"
                >
                  <Phone className="h-5 w-5 text-[#0284C7] shrink-0" />
                  <div>
                    <div className="font-semibold text-[#0B1120]">Phone Call</div>
                    <div className="text-xs text-slate-500 tabular-nums">{company.contact.phoneDisplay}</div>
                  </div>
                </a>

                <a
                  href={`mailto:${company.contact.email}`}
                  className="flex items-center gap-3.5 rounded-xl border border-slate-200 p-3.5 hover:border-[#0EA5E9] hover:bg-sky-50/40 transition-colors"
                >
                  <Mail className="h-5 w-5 text-[#0284C7] shrink-0" />
                  <div>
                    <div className="font-semibold text-[#0B1120]">Email Studio</div>
                    <div className="text-xs text-slate-500 break-all">{company.contact.email}</div>
                  </div>
                </a>

                <div className="flex items-start gap-3.5 rounded-xl bg-slate-50 p-3.5">
                  <MapPin className="h-5 w-5 text-slate-500 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-[#0B1120]">Studio Location</div>
                    <div className="text-xs text-slate-600">{company.location}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-[#0B1120] p-6 text-white">
              <h3 className="font-display text-lg font-bold">Looking for founder credentials?</h3>
              <p className="mt-1.5 text-sm text-slate-300">
                Review Jatin Poriya&apos;s personal engineering portfolio and full technical background.
              </p>
              <a
                href={company.founderPortfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-sky-400 hover:text-sky-300"
              >
                Visit founder portfolio
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

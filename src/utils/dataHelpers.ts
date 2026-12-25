import companyData from '../data/company.json';
import servicesData from '../data/services.json';
import workSamplesData from '../data/workSamples.json';
import clientProofData from '../data/clientProof.json';
import productsData from '../data/products.json';
import teamData from '../data/team.json';
import processData from '../data/process.json';
import pricingData from '../data/pricing.json';
import type {
  ClientProofItem,
  InquiryFormValues,
  InquiryValidationErrors,
  PricingTier,
  ProcessPolicy,
  ProcessStep,
  ProductItem,
  ServiceItem,
  TeamMember,
  WorkSampleItem,
} from '../types/data';

export const company = companyData;
export const services = servicesData as ServiceItem[];
export const workSamples = workSamplesData as WorkSampleItem[];
export const clientProofs = clientProofData as ClientProofItem[];
export const products = productsData as ProductItem[];
export const teamMembers = teamData as TeamMember[];
export const processSteps = processData.steps as ProcessStep[];
export const processPolicies = processData.policies as ProcessPolicy[];
export const pricingInfo = {
  milestoneNote: pricingData.milestoneNote,
  disclaimer: pricingData.disclaimer,
  tiers: pricingData.tiers as PricingTier[],
};

export function getServiceBySlug(slug: string | undefined): ServiceItem | undefined {
  if (!slug) return undefined;
  return services.find((service) => service.slug === slug);
}

export function getServiceCategories(): string[] {
  const unique = new Set(services.map((s) => s.category));
  return ['All', ...Array.from(unique)];
}

export function filterServices(
  list: ServiceItem[],
  category: string,
  searchQuery: string
): ServiceItem[] {
  const query = searchQuery.trim().toLowerCase();
  return list.filter((service) => {
    const matchesCategory = !category || category === 'All' || service.category === category;
    if (!matchesCategory) return false;
    if (!query) return true;

    const haystack = [
      service.title,
      service.shortTitle,
      service.shortTagline,
      service.category,
      ...service.techStack,
      ...service.useCaseIdeas.map((idea) => `${idea.label} ${idea.summary}`),
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(query);
  });
}

export function getWorkSamplesByServiceSlug(slug: string): WorkSampleItem[] {
  const service = getServiceBySlug(slug);
  const explicitIds = new Set(service?.workSampleIds ?? []);
  return workSamples.filter(
    (sample) =>
      sample.serviceSlug === slug ||
      sample.relatedServiceSlugs.includes(slug) ||
      explicitIds.has(sample.id)
  );
}

export function getClientProofByServiceSlug(slug: string): ClientProofItem[] {
  const service = getServiceBySlug(slug);
  const explicitIds = new Set(service?.clientProofIds ?? []);
  return clientProofs.filter(
    (proof) => proof.serviceSlugs.includes(slug) || explicitIds.has(proof.slug)
  );
}

export function getWorkByServiceSlug(slug: string) {
  const samples = getWorkSamplesByServiceSlug(slug);
  const proofs = getClientProofByServiceSlug(slug);
  return {
    samples,
    proofs,
    totalClientsServed: proofs.length,
    totalSamples: samples.length,
  };
}

export function getCaseStudyBySlug(slug: string | undefined): ClientProofItem | undefined {
  if (!slug) return undefined;
  return clientProofs.find((proof) => proof.slug === slug);
}

export function getProductBySlug(slug: string | undefined): ProductItem | undefined {
  if (!slug) return undefined;
  return products.find((product) => product.slug === slug);
}

export function filterWorkItems(
  tab: 'all' | 'case-studies' | 'samples',
  serviceSlug: string
): { proofs: ClientProofItem[]; samples: WorkSampleItem[] } {
  const matchesService = (slugs: string[]) =>
    !serviceSlug || serviceSlug === 'all' || slugs.includes(serviceSlug);

  const proofs =
    tab === 'samples'
      ? []
      : clientProofs.filter((proof) => matchesService(proof.serviceSlugs));

  const samples =
    tab === 'case-studies'
      ? []
      : workSamples.filter((sample) =>
          matchesService([sample.serviceSlug, ...sample.relatedServiceSlugs])
        );

  return { proofs, samples };
}

export function buildQuoteUrl(serviceSlug?: string, ideaLabel?: string): string {
  const params = new URLSearchParams();
  if (serviceSlug) params.set('service', serviceSlug);
  if (ideaLabel) params.set('idea', ideaLabel);
  const query = params.toString();
  return query ? `/contact?${query}` : '/contact';
}

export function buildWhatsAppInquiryUrl(values: {
  name?: string;
  businessName?: string;
  serviceTitle?: string;
  ideaLabel?: string;
  budget?: string;
  timeline?: string;
  message?: string;
}): string {
  const lines = ['Hello INTERESTING Plus, I would like to discuss a project.'];
  if (values.name) lines.push(`Name: ${values.name}`);
  if (values.businessName) lines.push(`Business: ${values.businessName}`);
  if (values.serviceTitle) lines.push(`Service: ${values.serviceTitle}`);
  if (values.ideaLabel) lines.push(`Idea: ${values.ideaLabel}`);
  if (values.budget) lines.push(`Budget: ${values.budget}`);
  if (values.timeline) lines.push(`Timeline: ${values.timeline}`);
  if (values.message) lines.push(`Details: ${values.message}`);

  return `${company.contact.whatsappUrl}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function validateInquiryForm(values: InquiryFormValues): InquiryValidationErrors {
  const errors: InquiryValidationErrors = {};
  const name = values.name.trim();
  const phoneDigits = values.phone.replace(/\D/g, '');
  const email = values.email.trim();
  const message = values.message.trim();

  if (name.length < 2) {
    errors.name = 'Please enter your name.';
  }

  if (phoneDigits.length < 10) {
    errors.phone = 'Enter a valid 10-digit phone or WhatsApp number.';
  }

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (message.length < 12) {
    errors.message = 'Share a short summary of what you want to build (at least 12 characters).';
  }

  return errors;
}

export function buildCanonicalUrl(pathname: string): string {
  if (typeof window !== 'undefined' && window.location?.origin) {
    return `${window.location.origin}${pathname}`;
  }
  return `${company.website}${pathname}`;
}

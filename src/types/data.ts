export interface UseCaseIdea {
  label: string;
  summary: string;
}

export type MockupVariant =
  | 'website'
  | 'dashboard'
  | 'mobile'
  | 'desktop'
  | 'automation'
  | 'ai'
  | 'backend'
  | 'maintenance'
  | 'design'
  | 'ecosystem'
  | 'plusfolio'
  | 'mrdarji'
  | 'boutique';

export interface ServiceItem {
  slug: string;
  indexLabel: string;
  category: string;
  title: string;
  shortTitle: string;
  shortTagline: string;
  overview: string;
  icon: string;
  coverImage: string;
  mockupVariant: MockupVariant;
  startingPrice: string;
  deliveryTime: string;
  featured: boolean;
  useCaseIdeas: UseCaseIdea[];
  deliverables: string[];
  techStack: string[];
  workSampleIds: string[];
  clientProofIds: string[];
}

export interface WorkSampleItem {
  id: string;
  slug: string;
  title: string;
  serviceSlug: string;
  relatedServiceSlugs: string[];
  category: string;
  mockupVariant: MockupVariant;
  previewImage: string;
  summary: string;
  highlights: string[];
}

export interface ArchitectureNode {
  step: string;
  label: string;
  sublabel: string;
  detail: string;
}

export interface ClientPlatform {
  title: string;
  type: string;
  description: string;
}

export interface ClientReview {
  author: string;
  role: string;
  company: string;
  rating: number;
  isPlaceholder?: boolean;
  quote: string;
}

export interface ClientProofItem {
  slug: string;
  title: string;
  client: string;
  contactPerson: string;
  location: string;
  sector: string;
  featured: boolean;
  serviceSlugs: string[];
  timelineBadge: string;
  partnershipBadge: string;
  summary: string;
  problem: string;
  solution: string;
  platforms: ClientPlatform[];
  architectureFlow: ArchitectureNode[];
  techStack: string[];
  outcomes: Array<{ metric: string; label: string; context: string }>;
  mockupVariant: MockupVariant;
  coverImage: string;
  review: ClientReview;
}

export interface ProductItem {
  slug: string;
  name: string;
  tagline: string;
  status: string;
  category: string;
  mockupVariant: MockupVariant;
  coverImage: string;
  demoUrl: string;
  demoLabel: string;
  summary: string;
  features: Array<{ title: string; description: string }>;
  techStack: string[];
  idealFor: string[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  department: string;
  bio: string;
  avatar: string;
  initials: string;
  portfolioUrl: string;
  email: string;
  phone: string;
  location: string;
  skills: string[];
  experienceHighlights: string[];
  isFounder: boolean;
}

export interface ProcessStep {
  number: string;
  icon: string;
  title: string;
  summary: string;
}

export interface ProcessPolicy {
  icon: string;
  title: string;
  highlight: string;
  description: string;
}

export interface PricingTier {
  id: string;
  name: string;
  price: string;
  unit: string;
  timeline: string;
  bestFor: string;
  featured: boolean;
  serviceSlug: string;
  includes: string[];
}

export interface InquiryFormValues {
  name: string;
  phone: string;
  email: string;
  businessName: string;
  serviceSlug: string;
  ideaLabel: string;
  budget: string;
  timeline: string;
  message: string;
}

export interface InquiryValidationErrors {
  name?: string;
  phone?: string;
  email?: string;
  message?: string;
}

import { useEffect } from 'react';
import { buildCanonicalUrl, company } from '../../utils/dataHelpers';

interface SEOHeadProps {
  title: string;
  description?: string;
  pathname?: string;
  schema?: Record<string, unknown> | Array<Record<string, unknown>>;
}

function setMetaTag(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

/**
 * Dynamic per-route SEO head manager compatible with React 19.
 * Updates document title, meta description, Open Graph, Twitter cards,
 * canonical URL, and Schema.org JSON-LD structured data on navigation.
 */
export function SEOHead({ title, description, pathname, schema }: SEOHeadProps) {
  const fullTitle = title.includes(company.name) ? title : `${title}${company.seoDefaults.titleSuffix}`;
  const finalDescription = description ?? company.seoDefaults.defaultDescription;
  const routePath = pathname ?? (typeof window !== 'undefined' ? window.location.pathname : '/');
  const canonicalUrl = buildCanonicalUrl(routePath);

  useEffect(() => {
    document.title = fullTitle;
    setMetaTag('meta[name="description"]', 'name', 'description', finalDescription);
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', fullTitle);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', finalDescription);
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMetaTag('meta[property="og:type"]', 'property', 'og:type', 'website');
    setMetaTag('meta[property="og:site_name"]', 'property', 'og:site_name', company.name);
    setMetaTag('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', finalDescription);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    const scriptId = 'interesting-plus-jsonld';
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    const defaultOrgSchema: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: company.name,
      slogan: company.tagline,
      url: company.website,
      email: company.contact.email,
      telephone: company.contact.phoneRaw,
      address: {
        '@type': 'PostalAddress',
        addressLocality: company.city,
        addressRegion: company.region,
        postalCode: company.postalCode,
        addressCountry: company.country,
      },
      sameAs: [company.founderPortfolioUrl],
    };

    const payload = schema ?? defaultOrgSchema;

    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(payload);
  }, [canonicalUrl, finalDescription, fullTitle, schema]);

  return null;
}

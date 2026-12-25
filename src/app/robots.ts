import type { MetadataRoute } from 'next';
import { company } from '@/utils/dataHelpers';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = company.website.replace(/\/$/, '');
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}

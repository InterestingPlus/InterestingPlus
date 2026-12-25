import type { MetadataRoute } from 'next';
import { company } from '@/utils/dataHelpers';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/',
    name: `${company.name} — Custom Software Studio`,
    short_name: 'INTERESTING+',
    description: `${company.tagline} Custom web apps, mobile apps, Windows desktop software, browser automation, and practical AI integrations built for growing businesses.`,
    start_url: '/',
    scope: '/',
    display: 'standalone',
    orientation: 'portrait-primary',
    background_color: '#ffffff',
    theme_color: '#0b1221',
    categories: ['business', 'productivity', 'technology'],
    icons: [
      {
        src: '/pwa-192x192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/pwa-512x512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/pwa-maskable-512x512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
  };
}

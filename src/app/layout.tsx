import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { DM_Sans, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import { AppShell } from '@/components/common/AppShell';
import { company } from '@/utils/dataHelpers';
import './globals.css';

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-plus-jakarta-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(company.website),
  title: {
    default: company.seoDefaults.defaultTitle,
    template: `%s${company.seoDefaults.titleSuffix}`,
  },
  description: company.seoDefaults.defaultDescription,
  applicationName: company.name,
  manifest: '/manifest.webmanifest',
  icons: {
    icon: [
      { url: '/pwa-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/assets/aistudio/logo_056ef402.jpg', type: 'image/jpeg' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'INTERESTING+',
  },
  openGraph: {
    type: 'website',
    siteName: company.name,
    title: company.seoDefaults.defaultTitle,
    description: company.seoDefaults.defaultDescription,
    url: company.website,
    images: [{ url: company.seoDefaults.ogImage, alt: company.name }],
  },
  twitter: {
    card: 'summary_large_image',
    title: company.seoDefaults.defaultTitle,
    description: company.seoDefaults.defaultDescription,
    images: [company.seoDefaults.ogImage],
  },
  alternates: {
    canonical: '/',
  },
};

export const viewport: Viewport = {
  themeColor: '#0B1221',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const organizationJsonLd = {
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

  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-MQK8BCLB"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`,
          }}
        />
      </head>
      <body className="bg-white text-[#0D0E11] antialiased selection:bg-[#8B5CF6]/15 selection:text-[#0D0E11]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}

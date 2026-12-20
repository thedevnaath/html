// Centralized SEO configuration and Google Search Central-compliant JSON-LD builders.
// Deliberately omits deprecated or spam-prone markup:
// - No meta keywords (ignored by Google since 2009)
// - No fabricated aggregateRating / review (violates Google spam policy)
// - No deprecated SearchAction sitelinks search box (removed Nov 2024)
// - No FAQPage / HowTo rich-result markup (FAQ rich results retired May 2026)

import type { Locale } from '../i18n/config';

export const SITE = {
  name: 'htmlbench',
  tagline: 'Convert HTML files locally in your browser',
  description:
    'Convert HTML files, ZIP projects, PDFs, Office documents, images, and structured data locally in your browser with zero server uploads.',
  defaultUrl: 'https://htmlbench.com',
  ogImagePath: '/og-image.png',
  ogImageAlt: 'htmlbench — client-side HTML converter with zero server uploads',
  locale: 'en_US',
} as const;

export function getCanonicalUrl(pathname: string, site?: URL): string {
  const base = (site ? site.toString() : SITE.defaultUrl).replace(/\/+$/, '');
  const clean = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const withSlash = clean === '/' || clean.endsWith('/') || /\.[a-z0-9]+$/i.test(clean) ? clean : `${clean}/`;
  return `${base}${withSlash}`;
}

export function getAbsoluteUrl(path: string, site?: URL): string {
  const base = (site ? site.toString() : SITE.defaultUrl).replace(/\/+$/, '');
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${base}${clean}`;
}

export function buildWebSiteSchema(site?: URL, description: string = SITE.description, inLanguage: Locale = 'en', urlOverride?: string) {
  const url = urlOverride || getCanonicalUrl('/', site);
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE.name,
    url,
    description,
    inLanguage,
  };
}

export function buildOrganizationSchema(site?: URL) {
  const url = getCanonicalUrl('/', site);
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE.name,
    url,
    logo: getAbsoluteUrl('/favicon.svg', site),
  };
}

export function buildWebApplicationSchema(params: {
  name: string;
  description: string;
  url: string;
  inLanguage?: Locale;
  applicationSubCategory?: string;
  featureList?: string[];
  browserRequirements?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: params.name,
    description: params.description,
    url: params.url,
    inLanguage: params.inLanguage || 'en',
    applicationCategory: 'UtilitiesApplication',
    ...(params.applicationSubCategory ? { applicationSubCategory: params.applicationSubCategory } : {}),
    operatingSystem: 'Any',
    browserRequirements:
      params.browserRequirements ||
      'Requires a modern browser with JavaScript, File API, and Canvas support.',
    isAccessibleForFree: true,
    offers: {
      '@type': 'Offer',
      price: 0,
      priceCurrency: 'USD',
    },
    ...(params.featureList && params.featureList.length > 0 ? { featureList: params.featureList } : {}),
  };
}

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function buildTechArticleSchema(params: {
  headline: string;
  description: string;
  url: string;
  inLanguage?: Locale;
  site?: URL;
  dateModified: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: params.headline,
    description: params.description,
    url: params.url,
    inLanguage: params.inLanguage || 'en',
    dateModified: params.dateModified,
    author: {
      '@type': 'Organization',
      name: SITE.name,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE.name,
      logo: {
        '@type': 'ImageObject',
        url: getAbsoluteUrl('/favicon.svg', params.site),
      },
    },
  };
}

export function serializeJsonLd(data: unknown): string {
  // Prevent closing </script> injection inside JSON-LD blocks
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

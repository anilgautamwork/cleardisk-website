import type { Metadata } from 'next';
import { blogPosts } from './blog.ts';
import { guides, type Guide } from './guides.ts';
import { guideMerges, removedGuides } from './guides-retired.ts';
import { faqTopics, type FaqTopic } from './faqs.ts';
import { googleHiddenPaths } from './google-hidden.ts';
export const SITE_URL = 'https://cleardisk.app';
export const OG_IMAGE = SITE_URL + '/og.png';
// Vite replaces this exact expression at build time; preview defaults closed.
export const INDEXABLE = process.env.SITE_INDEXABLE === 'true';
export const mergedGuideRedirects: Record<string, string> = {
  '/system-data-too-large': '/clear-system-data-on-mac',
  '/system-data-keeps-growing': '/clear-system-data-on-mac',
  ...Object.fromEntries(
    Object.entries(guideMerges).map(([from, merge]) => [
      '/' + from,
      '/' + merge.into,
    ]),
  ),
};
// Removed for good in the December 2026 cut; the Worker answers 410.
export const goneGuidePaths = new Set(removedGuides.map((slug) => '/' + slug));
export const publicPaths = [
  '/',
  '/guides',
  '/blog',
  ...blogPosts.map((post) => '/' + post.slug),
  '/icloud-doctor',
  '/features',
  '/pricing',
  '/support',
  '/download',
  '/about',
  '/press',
  '/privacy',
  '/terms',
  '/faq',
  ...guides.map((g) => '/' + g.slug),
  ...faqTopics.map((t) => '/faq/' + t.slug),
];
export function canonical(path: string): string {
  if (!path.startsWith('/') || path.startsWith('//') || path.includes('\\'))
    throw Error('Expected a local path');
  const url = new URL(path, SITE_URL);
  if (url.origin !== SITE_URL) throw Error('Expected a local path');
  return SITE_URL + url.pathname;
}
export function shouldIndex(production: boolean, path: string): boolean {
  return production && publicPaths.includes(path);
}
export function pageMetadata(
  title: string,
  description: string,
  path: string,
  article?: { published: string; updated: string },
): Metadata {
  const url = canonical(path);
  return {
    title,
    description,
    alternates: { canonical: url },
    robots: {
      index: shouldIndex(INDEXABLE, path),
      follow: true,
      ...(googleHiddenPaths.has(path)
        ? { googleBot: { index: false, follow: true } }
        : {}),
    },
    openGraph: {
      title,
      description,
      url,
      siteName: 'ClearDisk',
      ...(article
        ? {
            type: 'article' as const,
            publishedTime: article.published,
            modifiedTime: article.updated,
            authors: [SITE_URL + '/about#author'],
          }
        : { type: 'website' as const }),
      images: [
        {
          url: OG_IMAGE,
          width: 1200,
          height: 630,
          alt: 'ClearDisk: Clear System Data on Mac',
        },
      ],
    },
    twitter: { card: 'summary_large_image', title, description },
  };
}
export function sitemapEntries(indexable = INDEXABLE) {
  if (!indexable) return [];
  const latestGuideUpdate = guides.reduce(
    (max, g) => (g.updated > max ? g.updated : max),
    '2026-11-07',
  );
  const latestBlogUpdate = blogPosts.reduce(
    (max, p) => (p.updated > max ? p.updated : max),
    '2026-11-07',
  );
  const latestFaqUpdate = faqTopics.reduce(
    (max, t) => (t.updated > max ? t.updated : max),
    '2026-11-07',
  );
  // Change a date here only when that page's content changes.
  const coreLastModified: Record<string, string> = {
    '/': '2026-11-29',
    '/guides': latestGuideUpdate,
    '/blog': latestBlogUpdate,
    '/icloud-doctor': '2026-11-07',
    '/download': '2026-11-07',
    '/about': '2026-11-29',
    '/press': '2026-10-15',
    '/features': '2026-11-29',
    '/pricing': '2026-11-27',
    '/support': '2026-10-15',
  };
  return [
    ...Object.entries(coreLastModified).map(([path, lastModified]) => ({
      url: canonical(path),
      lastModified,
    })),
    ...[...guides, ...blogPosts].map((guide) => ({
      url: canonical('/' + guide.slug),
      lastModified: guide.updated,
    })),
    { url: canonical('/faq'), lastModified: latestFaqUpdate },
    ...faqTopics.map((topic) => ({
      url: canonical('/faq/' + topic.slug),
      lastModified: topic.updated,
    })),
  ].filter(({ url }) => !googleHiddenPaths.has(new URL(url).pathname));
}
export function jsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

const organization = {
  '@type': 'Organization',
  '@id': SITE_URL + '/#organization',
  name: 'ClearDisk',
  alternateName: 'ClearDisk for Mac',
  description:
    'ClearDisk is a native macOS disk cleaner, System Data analyzer, Why Slow performance monitor, and iCloud Drive diagnostic app.',
  url: SITE_URL,
  logo: { '@type': 'ImageObject', url: SITE_URL + '/icon.svg' },
  email: 'hello@cleardisk.app',
  // Matches the About page; do not add ratings, reviews or people here.
  legalName: 'TechMarbles Web Solutions Pvt. Ltd.',
  foundingDate: '2018',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Mohali',
    addressCountry: 'IN',
  },
  sameAs: [
    'https://www.wikidata.org/wiki/Q141806146',
    'https://github.com/anilgautamwork/cleardisk-app',
    'https://github.com/anilgautamwork/cleardisk-website',
  ],
};
// Lets Google pick "ClearDisk" as the site name in results.
// The named author of the guides; matches the author section on /about.
export const author = {
  '@type': 'Person',
  '@id': SITE_URL + '/about#author',
  name: 'Anil Gautam',
  url: SITE_URL + '/about#author',
  jobTitle: 'Developer of ClearDisk',
  worksFor: { '@id': SITE_URL + '/#organization' },
};
export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': SITE_URL + '/#website',
  name: 'ClearDisk',
  alternateName: 'ClearDisk for Mac',
  url: SITE_URL,
  publisher: { '@id': SITE_URL + '/#organization' },
};
export const organizationSchema = {
  '@context': 'https://schema.org',
  ...organization,
};
export const softwareSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'ClearDisk',
  alternateName: 'ClearDisk Mac Cleaner',
  // Other apps share the name; say which one this is.
  disambiguatingDescription:
    'The ClearDisk Mac app made by TechMarbles Web Solutions and downloaded from cleardisk.app.',
  description:
    'Mac cleaner, System Data storage scanner, CPU and memory menu-bar monitor, and iCloud Drive diagnostic utility for macOS 15 or later.',
  operatingSystem: 'macOS 15 or later',
  applicationCategory: 'UtilitiesApplication',
  softwareVersion: '2.2.1',
  url: SITE_URL,
  downloadUrl: SITE_URL + '/download',
  fileSize: '4.4MB',
  image: OG_IMAGE,
  publisher: organization,
  offers: {
    '@type': 'Offer',
    price: '10',
    priceCurrency: 'USD',
    availability: 'https://schema.org/InStock',
    url: SITE_URL + '/buy-now',
  },
};
// WebPage plus a two-level breadcrumb for product pages with no richer type.
export function webPageSchema(path: string, label: string, meta: Metadata) {
  const url = canonical(path);
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': url + '#webpage',
      url,
      name: typeof meta.title === 'string' ? meta.title : label,
      description: meta.description ?? undefined,
      inLanguage: 'en',
      isPartOf: { '@id': SITE_URL + '/#website' },
      publisher: { '@id': SITE_URL + '/#organization' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'ClearDisk', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: label, item: url },
      ],
    },
  ];
}
export function guideSchema(
  guide: Guide,
  collection: 'guides' | 'blog' = 'guides',
) {
  const url = canonical('/' + guide.slug);
  const articleImages = guide.sections.flatMap((section) =>
    section.figure ? [canonical(section.figure.src)] : [],
  );
  return [
    {
      '@context': 'https://schema.org',
      '@type': collection === 'blog' ? 'BlogPosting' : 'Article',
      headline: guide.title,
      description: guide.description,
      // Article images must depict the article, not the site's promotional card.
      ...(articleImages.length ? { image: articleImages } : {}),
      '@id': url + '#article',
      url,
      inLanguage: 'en',
      datePublished: guide.published,
      dateModified: guide.updated,
      author,
      publisher: organization,
      mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'ClearDisk', item: SITE_URL },
        {
          '@type': 'ListItem',
          position: 2,
          name: collection === 'blog' ? 'Blog' : 'Storage guides',
          item: canonical(collection === 'blog' ? '/blog' : '/guides'),
        },
        { '@type': 'ListItem', position: 3, name: guide.title, item: url },
      ],
    },
    ...(guide.questions
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: guide.questions.map((item) => ({
              '@type': 'Question',
              name: item.q,
              acceptedAnswer: { '@type': 'Answer', text: item.a },
            })),
          },
        ]
      : []),
    ...(guide.itemList
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: guide.itemList.name,
            itemListElement: guide.itemList.items.map((name, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              name,
            })),
          },
        ]
      : []),
  ] as const;
}
export function faqSchema(topic: FaqTopic) {
  const url = canonical('/faq/' + topic.slug);
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      '@id': url,
      url,
      name: topic.title,
      description: topic.description,
      inLanguage: 'en',
      dateModified: topic.updated,
      // Schema.org semantics remain useful; Google retired FAQ rich results in May 2026.
      mainEntity: topic.questions.map((q) => ({
        '@type': 'Question',
        '@id': url + '#' + q.id,
        url: url + '#' + q.id,
        name: q.question,
        acceptedAnswer: { '@type': 'Answer', text: q.answer },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'ClearDisk', item: SITE_URL },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'FAQ',
          item: canonical('/faq'),
        },
        { '@type': 'ListItem', position: 3, name: topic.title, item: url },
      ],
    },
  ];
}

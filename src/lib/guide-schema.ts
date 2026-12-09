import type { Guide } from '../data/guides';

/**
 * JSON-LD for one guide page, in one place.
 *
 * Every guide used to carry its own copy of this block, and the copies drifted the same
 * way: `datePublished` was pinned to the launch day, `mainEntityOfPage` was hard-coded to
 * the pages.dev origin (so it broke the moment SITE_URL was set), the Article had no
 * `image`, and the breadcrumb the page shows on screen was not described at all. Building
 * the block from the guide record keeps the next twenty guides consistent.
 *
 * `datePublished` is the day the guide was written, which is what `updated` records for a
 * guide that has not been revised. A guide that gets revised should gain a `published`
 * field so `datePublished` stays on the original day while `dateModified` moves.
 */
export interface GuideFaq {
  q: string;
  a: string;
}

export function guideJsonLd(guide: Guide, faq: GuideFaq[], site: URL | undefined) {
  const origin = (site ?? new URL('https://calcpulse.pages.dev')).origin;
  const url = `${origin}/guides/${guide.slug}/`;
  const image = `${origin}/og/default.png`;
  const published = (guide as Guide & { published?: string }).published ?? guide.updated;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${url}#article`,
        url,
        headline: guide.h1,
        name: guide.title,
        description: guide.description,
        image: [image],
        datePublished: published,
        dateModified: guide.updated,
        inLanguage: 'en',
        articleSection: guide.topic,
        keywords: guide.keywords.join(', '),
        author: {
          '@type': 'Organization',
          '@id': `${origin}/#organization`,
          name: 'CalcPulse',
        },
        publisher: {
          '@type': 'Organization',
          '@id': `${origin}/#organization`,
          name: 'CalcPulse',
          logo: { '@type': 'ImageObject', url: `${origin}/favicon.svg` },
        },
        isPartOf: { '@id': `${origin}/#website` },
        mainEntityOfPage: { '@type': 'WebPage', '@id': url },
      },
      {
        // Same trail the page prints: Home / Guides / topic / this guide.
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
          { '@type': 'ListItem', position: 2, name: 'Guides', item: `${origin}/guides/` },
          { '@type': 'ListItem', position: 3, name: guide.topic },
          { '@type': 'ListItem', position: 4, name: guide.h1, item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        url,
        inLanguage: 'en',
        mainEntity: faq.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
      },
    ],
  };
}

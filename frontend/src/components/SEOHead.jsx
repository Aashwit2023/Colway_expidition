import { useEffect } from 'react';

const SITE_NAME = 'Colway Expedition';
const BASE_URL = 'https://www.colwayexpedition.com';
const DEFAULT_TITLE = 'Colway Expedition — Himalayan Treks & Mountaineering';
const DEFAULT_DESCRIPTION =
  'Colway Expedition — Guided Himalayan treks, high-altitude peak expeditions, mountaineering training, and cultural village journeys across India.';
const DEFAULT_OG_IMAGE =
  'https://res.cloudinary.com/n2tlqhzj/image/upload/f_auto,q_auto,w_1200,h_630,c_fill/colway_expeditions/treks/trekking33';

export const ORGANIZATION_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': ['Organization', 'TravelAgency'],
  '@id': `${BASE_URL}/#organization`,
  name: 'Colway Expedition',
  alternateName: 'Colway Expeditions',
  url: BASE_URL,
  logo: {
    '@type': 'ImageObject',
    url: DEFAULT_OG_IMAGE,
  },
  image: DEFAULT_OG_IMAGE,
  description: DEFAULT_DESCRIPTION,
  email: 'info.colwayexpedition@gmail.com',
  telephone: '+91-8580779179',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Model Town',
    addressLocality: 'Manali',
    addressRegion: 'Himachal Pradesh',
    postalCode: '175131',
    addressCountry: 'IN',
  },
  areaServed: [
    { '@type': 'AdministrativeArea', name: 'Himachal Pradesh, India' },
    { '@type': 'AdministrativeArea', name: 'Uttarakhand, India' },
    { '@type': 'AdministrativeArea', name: 'Ladakh, India' },
    { '@type': 'AdministrativeArea', name: 'Jammu and Kashmir, India' },
    { '@type': 'Country', name: 'Nepal' },
  ],
  sameAs: ['https://www.instagram.com/colwayhimalayanexpedition/'],
};

function upsertMeta(attribute, key, content) {
  if (!content) return null;
  let selector = `meta[${attribute}="${key}"]`;
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attribute, key);
    el.setAttribute('data-seo-managed', 'true');
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
  return el;
}

function upsertLink(rel, href) {
  if (!href) return null;
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    el.setAttribute('data-seo-managed', 'true');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
  return el;
}

/**
 * Dynamic document head & Schema.org JSON-LD manager for React SPA routes.
 */
export default function SEOHead({
  title,
  description = DEFAULT_DESCRIPTION,
  canonicalPath = '/',
  ogImage = DEFAULT_OG_IMAGE,
  ogType = 'website',
  robots = 'index, follow, max-image-preview:large, max-snippet:-1',
  articleMeta = null,
  schemas = [],
}) {
  useEffect(() => {
    const fullTitle = title
      ? title.includes('Colway')
        ? title
        : `${title} | ${SITE_NAME}`
      : DEFAULT_TITLE;
    const normalizedPath = canonicalPath.startsWith('/')
      ? canonicalPath
      : `/${canonicalPath}`;
    const canonicalUrl =
      normalizedPath === '/' ? `${BASE_URL}/` : `${BASE_URL}${normalizedPath}`;

    document.title = fullTitle;

    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', robots);
    upsertLink('canonical', canonicalUrl);

    // Open Graph
    upsertMeta('property', 'og:site_name', SITE_NAME);
    upsertMeta('property', 'og:title', fullTitle);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:image', ogImage || DEFAULT_OG_IMAGE);
    upsertMeta('property', 'og:locale', 'en_IN');

    // Twitter Card
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', fullTitle);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', ogImage || DEFAULT_OG_IMAGE);

    // Remove stale article-specific tags before setting fresh ones
    document.head
      .querySelectorAll('meta[data-seo-article="true"]')
      .forEach((node) => node.remove());

    if (articleMeta) {
      const addArticleTag = (property, content) => {
        if (!content) return;
        const meta = document.createElement('meta');
        meta.setAttribute('property', property);
        meta.setAttribute('content', content);
        meta.setAttribute('data-seo-article', 'true');
        document.head.appendChild(meta);
      };

      addArticleTag('article:published_time', articleMeta.publishedTime);
      addArticleTag('article:modified_time', articleMeta.modifiedTime);
      addArticleTag('article:section', articleMeta.section);
      addArticleTag('article:author', articleMeta.author);
      if (Array.isArray(articleMeta.tags)) {
        articleMeta.tags.forEach((tag) => addArticleTag('article:tag', tag));
      }
    }

    // Structured Data (JSON-LD)
    document.head
      .querySelectorAll('script[data-seo-jsonld="true"]')
      .forEach((node) => node.remove());

    const validSchemas = (Array.isArray(schemas) ? schemas : [schemas]).filter(
      Boolean
    );
    validSchemas.forEach((schemaObj) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-seo-jsonld', 'true');
      script.textContent = JSON.stringify(schemaObj);
      document.head.appendChild(script);
    });

    return () => {
      document.head
        .querySelectorAll('meta[data-seo-article="true"], script[data-seo-jsonld="true"]')
        .forEach((node) => node.remove());
    };
  }, [title, description, canonicalPath, ogImage, ogType, robots, articleMeta, schemas]);

  return null;
}

export { BASE_URL, SITE_NAME, DEFAULT_OG_IMAGE };

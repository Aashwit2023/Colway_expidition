import { themes as trekPackages } from '../treks.js';
import { expeditions as expeditionPackages } from '../expeditions.js';
import {
  BLOG_CATEGORIES,
  VERIFIED_DESTINATION_HUBS,
  getCategoryById,
} from './categories.js';

import { beginnersGuideArticle } from './articles/beginners-guide-to-trekking.js';
import { chooseRightTrekArticle } from './articles/how-to-choose-the-right-trek.js';
import { packingChecklistArticle } from './articles/ultimate-trekking-packing-checklist.js';
import { physicalPrepArticle } from './articles/physical-preparation-for-multi-day-trek.js';
import { altitudeSafetyArticle } from './articles/altitude-sickness-mountain-safety-guide.js';
import { seasonalGuideArticle } from './articles/best-time-to-go-trekking-seasonal-guide.js';

/**
 * Master ordered registry of published Colway Expedition articles.
 * To publish a new article:
 * 1. Add a new module under src/data/blog/articles/<slug>.js following the schema.
 * 2. Import and append it to BLOG_ARTICLES below.
 * 3. Run `npm run sitemap` inside frontend/ to refresh public/sitemap.xml.
 */
export const BLOG_ARTICLES = [
  beginnersGuideArticle,
  chooseRightTrekArticle,
  packingChecklistArticle,
  physicalPrepArticle,
  altitudeSafetyArticle,
  seasonalGuideArticle,
];

export { BLOG_CATEGORIES, VERIFIED_DESTINATION_HUBS, getCategoryById };

export function getAllArticles() {
  return BLOG_ARTICLES;
}

export function getFeaturedArticle() {
  return BLOG_ARTICLES.find((a) => a.featured) || BLOG_ARTICLES[0];
}

export function getArticleBySlug(slug) {
  if (!slug) return null;
  const clean = slug.trim().toLowerCase();
  return BLOG_ARTICLES.find((a) => a.slug.toLowerCase() === clean) || null;
}

export function getRelatedArticles(article, limit = 3) {
  if (!article) return BLOG_ARTICLES.slice(0, limit);
  const explicit = (article.relatedArticleSlugs || [])
    .map((slug) => getArticleBySlug(slug))
    .filter(Boolean);

  if (explicit.length >= limit) {
    return explicit.slice(0, limit);
  }

  const seen = new Set([article.slug, ...explicit.map((a) => a.slug)]);
  const fallback = BLOG_ARTICLES.filter((a) => !seen.has(a.slug));
  return [...explicit, ...fallback].slice(0, limit);
}

/**
 * Search & filter articles by category, region, and free-text query.
 */
export function filterArticles({ category = 'all', region = 'all', query = '' } = {}) {
  const normalizedQuery = query.trim().toLowerCase();

  return BLOG_ARTICLES.filter((article) => {
    const matchesCategory =
      !category ||
      category === 'all' ||
      article.category === category ||
      (article.secondaryCategories || []).includes(category);

    const matchesRegion =
      !region ||
      region === 'all' ||
      (article.regions || []).includes(region);

    if (!matchesCategory || !matchesRegion) return false;
    if (!normalizedQuery) return true;

    const haystack = [
      article.title,
      article.subtitle,
      article.excerpt,
      article.difficultyTag,
      ...(article.seo?.primaryKeyword ? [article.seo.primaryKeyword] : []),
      ...(article.seo?.secondaryKeywords || []),
      ...(article.seo?.semanticEntities || []),
      ...(article.sections || []).map((s) => s.heading),
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}

/**
 * Resolves verified package slugs directly against src/data/treks.js and src/data/expeditions.js.
 * Ensures zero invented routes, prices, durations, or altitudes.
 */
export function resolvePackagesBySlugs(slugs = []) {
  if (!Array.isArray(slugs) || slugs.length === 0) return [];

  return slugs
    .map((slug) => {
      const trek = trekPackages.find((t) => t.slug === slug);
      if (trek) {
        const maxAlt =
          trek.info?.find((i) => i.label?.toLowerCase().includes('altitude'))?.value || '';
        return {
          type: 'trek',
          typeLabel: 'Guided Trek',
          slug: trek.slug,
          title: trek.title,
          location: trek.location,
          days: trek.days,
          difficulty: trek.difficulty,
          altitude: maxAlt,
          price: trek.price,
          description: trek.description,
          image: trek.image,
          detailPath: `/trekking/${trek.slug}`,
          datesPath: `/trekking/${trek.slug}/dates`,
        };
      }

      const exp = expeditionPackages.find((e) => e.slug === slug);
      if (exp) {
        const maxAlt =
          exp.info?.find((i) => i.label?.toLowerCase().includes('altitude'))?.value || '';
        return {
          type: 'expedition',
          typeLabel: 'Peak Expedition',
          slug: exp.slug,
          title: exp.title,
          location: exp.location,
          days: exp.days,
          difficulty: exp.difficulty,
          altitude: maxAlt,
          price: exp.price,
          description: exp.description,
          image: exp.image,
          detailPath: `/expeditions/${exp.slug}`,
          datesPath: `/expeditions/${exp.slug}/dates`,
        };
      }

      return null;
    })
    .filter(Boolean);
}

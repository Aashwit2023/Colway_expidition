import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const FRONTEND_ROOT = path.resolve(__dirname, '..');

const BASE_URL = 'https://www.colwayexpedition.com';
const TODAY = '2026-12-27';

async function main() {
  const { BLOG_ARTICLES } = await import('../src/data/blog/index.js');
  const { themes } = await import('../src/data/treks.js');
  const { expeditions } = await import('../src/data/expeditions.js');

  const corePages = [
    { loc: '/', changefreq: 'weekly', priority: '1.0', lastmod: TODAY },
    { loc: '/about', changefreq: 'monthly', priority: '0.8', lastmod: TODAY },
    { loc: '/activities', changefreq: 'monthly', priority: '0.8', lastmod: TODAY },
    { loc: '/trekking', changefreq: 'weekly', priority: '0.9', lastmod: TODAY },
    { loc: '/expeditions', changefreq: 'weekly', priority: '0.9', lastmod: TODAY },
    { loc: '/villages', changefreq: 'monthly', priority: '0.7', lastmod: TODAY },
    { loc: '/kailash-trek', changefreq: 'monthly', priority: '0.7', lastmod: TODAY },
    { loc: '/blog', changefreq: 'weekly', priority: '0.9', lastmod: TODAY },
    { loc: '/enquire', changefreq: 'monthly', priority: '0.8', lastmod: TODAY },
    { loc: '/contact', changefreq: 'monthly', priority: '0.8', lastmod: TODAY },
    { loc: '/cancellation-policy', changefreq: 'yearly', priority: '0.4', lastmod: TODAY },
    { loc: '/privacy', changefreq: 'yearly', priority: '0.4', lastmod: TODAY },
  ];

  const blogUrls = BLOG_ARTICLES.map((art) => ({
    loc: `/blog/${art.slug}`,
    changefreq: 'monthly',
    priority: '0.85',
    lastmod: art.updatedAt || art.publishedAt || TODAY,
  }));

  const trekUrls = themes.map((trek) => ({
    loc: `/trekking/${trek.slug}`,
    changefreq: 'weekly',
    priority: '0.85',
    lastmod: TODAY,
  }));

  const expeditionUrls = expeditions.map((exp) => ({
    loc: `/expeditions/${exp.slug}`,
    changefreq: 'weekly',
    priority: '0.85',
    lastmod: TODAY,
  }));

  const allUrls = [...corePages, ...blogUrls, ...trekUrls, ...expeditionUrls];

  const xmlEntries = allUrls
    .map(
      (u) => `  <url>
    <loc>${BASE_URL}${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${xmlEntries}
</urlset>
`;

  const publicDir = path.join(FRONTEND_ROOT, 'public');
  fs.mkdirSync(publicDir, { recursive: true });
  const outPath = path.join(publicDir, 'sitemap.xml');
  fs.writeFileSync(outPath, xml, 'utf8');
  console.log(`Generated sitemap.xml with ${allUrls.length} URLs at ${outPath}`);
}

main().catch((err) => {
  console.error('Failed to generate sitemap:', err);
  process.exit(1);
});

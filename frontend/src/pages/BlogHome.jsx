import React, { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Search,
  X,
  Clock,
  Calendar,
  ArrowRight,
  Compass,
  ShieldAlert,
  Backpack,
  Activity,
  MapPin,
  BookOpen,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import SEOHead, { BASE_URL, ORGANIZATION_SCHEMA } from '../components/SEOHead.jsx';
import CloudinaryImage from '../components/CloudinaryImage.jsx';
import ArticleCard, { formatEditorialDate } from '../components/blog/ArticleCard.jsx';
import BlogEnquiryCTA from '../components/blog/BlogEnquiryCTA.jsx';
import { buildCloudinaryUrl, CLOUDINARY_ASSETS } from '../utils/cloudinary.js';
import {
  BLOG_CATEGORIES,
  VERIFIED_DESTINATION_HUBS,
  getAllArticles,
  getFeaturedArticle,
  filterArticles,
  getCategoryById,
} from '../data/blog/index.js';

export default function BlogHome() {
  const [searchParams, setSearchParams] = useSearchParams();

  const activeCategory = searchParams.get('category') || 'all';
  const activeRegion = searchParams.get('region') || 'all';
  const searchQuery = searchParams.get('q') || '';

  const allArticles = getAllArticles();
  const featuredArticle = getFeaturedArticle();

  const isFiltered =
    activeCategory !== 'all' ||
    activeRegion !== 'all' ||
    searchQuery.trim().length > 0;

  const filteredArticles = useMemo(
    () =>
      filterArticles({
        category: activeCategory,
        region: activeRegion,
        query: searchQuery,
      }),
    [activeCategory, activeRegion, searchQuery]
  );

  const popularGuides = useMemo(
    () => allArticles.filter((a) => a.popular).slice(0, 4),
    [allArticles]
  );

  const prepAndSafetyGuides = useMemo(
    () =>
      allArticles.filter(
        (a) =>
          a.category === 'trek-preparation-fitness' ||
          a.category === 'mountain-safety-altitude'
      ),
    [allArticles]
  );

  const updateFilter = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === 'all') {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next, { replace: true });
  };

  const clearAllFilters = () => {
    setSearchParams({}, { replace: true });
  };

  const getCategoryCount = (catId) =>
    allArticles.filter(
      (a) => a.category === catId || (a.secondaryCategories || []).includes(catId)
    ).length;

  const heroImageUrl = buildCloudinaryUrl(CLOUDINARY_ASSETS.treks.trekking33, {
    width: 1600,
    height: 900,
    crop: 'fill',
  });

  const blogSchemas = useMemo(
    () => [
      ORGANIZATION_SCHEMA,
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${BASE_URL}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Trekking Blog & Knowledge Hub',
            item: `${BASE_URL}/blog`,
          },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Blog',
        '@id': `${BASE_URL}/blog#blog`,
        url: `${BASE_URL}/blog`,
        name: 'Colway Expedition Field Journal & Trekking Knowledge Hub',
        description:
          'In-depth Himalayan trekking guides, seasonal destination calendars, physical conditioning plans, gear checklists, and evidence-based high-altitude safety articles by Colway Expedition.',
        inLanguage: 'en-IN',
        publisher: {
          '@id': `${BASE_URL}/#organization`,
        },
        blogPost: allArticles.map((art) => ({
          '@type': 'BlogPosting',
          headline: art.title,
          url: `${BASE_URL}/blog/${art.slug}`,
          datePublished: art.publishedAt,
          dateModified: art.updatedAt,
          description: art.excerpt,
        })),
      },
    ],
    [allArticles]
  );

  const featuredCategory = getCategoryById(featuredArticle?.category);

  return (
    <div className="bg-[#fbfaf8] min-h-screen text-[#1c1d20]">
      <SEOHead
        title="Himalayan Trekking Blog, Preparation & Safety Guides | Colway Expedition"
        description="Plan your Himalayan trek with field-tested guides from Colway Expedition: compare beginner vs high-pass routes, seasonal calendars, packing lists, fitness plans, and altitude safety."
        canonicalPath="/blog"
        ogImage={heroImageUrl}
        ogType="website"
        schemas={blogSchemas}
      />

      {/* 1. PREMIUM EDITORIAL HERO SECTION */}
      <header className="relative bg-[#11110f] text-white overflow-hidden pt-16 pb-16 sm:pt-24 sm:pb-24 px-4 sm:px-8 lg:px-12">
        <div className="absolute inset-0 opacity-35">
          <CloudinaryImage
            src={CLOUDINARY_ASSETS.treks.trekking33}
            alt="High-altitude Himalayan mountain ridge under clear alpine light"
            priority={true}
            width={1920}
            className="w-full h-full"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#11110f] via-[#11110f]/75 to-[#11110f]/45" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#11110f]/95 via-[#11110f]/60 to-transparent" />

        <div className="relative z-10 max-w-[1340px] mx-auto">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-white/65 mb-6"
          >
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span className="text-[#ff7a18]">/</span>
            <span className="text-white">Trekking Blog</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/8 border border-white/15 backdrop-blur-md mb-5">
            <BookOpen size={14} className="text-[#ff7a18]" />
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#ff7a18] font-bold">
              Colway Field Journal &amp; Himalayan Knowledge Hub
            </span>
          </div>

          {/* 2. COMPELLING HEADING & SHORT INTRODUCTION */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white max-w-4xl leading-[1.08] mb-5">
            Field-Tested Guides for Safer, Smarter Himalayan Trekking
          </h1>

          <p className="text-stone-300 text-base sm:text-xl max-w-3xl leading-relaxed font-light mb-8">
            Research route grades, seasonal weather windows, high-altitude acclimatisation, physical conditioning, and gear systems—grounded in real expedition operations across Uttarakhand, Himachal Pradesh, Ladakh, Kashmir, and Nepal.
          </p>

          {/* 8. SEARCH BAR INSIDE EDITORIAL HERO */}
          <div className="max-w-2xl">
            <label htmlFor="blog-search-input" className="sr-only">
              Search trekking guides and articles
            </label>
            <div className="relative flex items-center bg-white rounded-2xl shadow-2xl border-2 border-white/20 focus-within:border-[#ff7a18] transition-colors">
              <Search
                size={20}
                className="text-stone-400 ml-4 shrink-0 pointer-events-none"
              />
              <input
                id="blog-search-input"
                type="search"
                value={searchQuery}
                onChange={(e) => updateFilter('q', e.target.value)}
                placeholder="Search by topic, trek, gear, fitness, AMS, or region (e.g., Kedarkantha, packing, Ladakh)..."
                className="w-full py-4 px-3.5 text-sm sm:text-base text-stone-900 placeholder:text-stone-400 bg-transparent focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => updateFilter('q', '')}
                  aria-label="Clear search query"
                  className="mr-3 p-1.5 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-600 transition-colors"
                >
                  <X size={16} />
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* 9. STICKY CATEGORY & REGION FILTER BAR */}
      <section
        aria-label="Filter articles by category and destination"
        className="bg-white border-b border-stone-200/90 shadow-2xs"
      >
        <div className="max-w-[1340px] mx-auto px-4 sm:px-8 lg:px-12 py-5 space-y-3.5">
          {/* Category Filters */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            <span className="text-[11px] font-mono uppercase tracking-wider text-stone-500 font-bold shrink-0 mr-1">
              Topics:
            </span>
            <button
              type="button"
              onClick={() => updateFilter('category', 'all')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                activeCategory === 'all'
                  ? 'bg-[#1a365d] text-white shadow-xs'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              All Guides ({allArticles.length})
            </button>
            {BLOG_CATEGORIES.map((cat) => {
              const count = getCategoryCount(cat.id);
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => updateFilter('category', cat.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                    isActive
                      ? 'bg-[#ff7a18] text-white shadow-xs'
                      : 'bg-[#fbfaf8] border border-stone-200 text-stone-700 hover:border-[#ff7a18]/50'
                  }`}
                >
                  {cat.shortName} {count > 0 ? `(${count})` : ''}
                </button>
              );
            })}
          </div>

          {/* Destination / Region Filters */}
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              <span className="text-[11px] font-mono uppercase tracking-wider text-stone-500 font-bold shrink-0 mr-1">
                Regions:
              </span>
              {[
                { id: 'all', label: 'All Himalayan Regions' },
                { id: 'uttarakhand', label: 'Uttarakhand' },
                { id: 'himachal-pradesh', label: 'Himachal Pradesh' },
                { id: 'ladakh', label: 'Ladakh & Zanskar' },
                { id: 'kashmir', label: 'Kashmir' },
                { id: 'nepal', label: 'Nepal (Khumbu)' },
              ].map((reg) => (
                <button
                  key={reg.id}
                  type="button"
                  onClick={() => updateFilter('region', reg.id)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                    activeRegion === reg.id
                      ? 'bg-[#11110f] text-white'
                      : 'bg-white border border-stone-200 text-stone-600 hover:border-stone-400'
                  }`}
                >
                  {reg.label}
                </button>
              ))}
            </div>

            {isFiltered && (
              <button
                type="button"
                onClick={clearAllFilters}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#ff7a18] hover:text-[#1a365d] transition-colors"
              >
                <X size={14} />
                <span>Reset all filters</span>
              </button>
            )}
          </div>
        </div>
      </section>

      <div className="max-w-[1340px] mx-auto px-4 sm:px-8 lg:px-12 py-12 sm:py-16 space-y-20">
        {/* 3. FEATURED ARTICLE SECTION (Displayed when unfiltered) */}
        {!isFiltered && featuredArticle && (
          <section aria-labelledby="featured-guide-heading">
            <div className="flex items-center gap-2 mb-5">
              <Sparkles size={16} className="text-[#ff7a18]" />
              <h2
                id="featured-guide-heading"
                className="font-mono text-xs uppercase tracking-[0.2em] text-[#ff7a18] font-bold"
              >
                Featured Flagship Guide
              </h2>
            </div>

            <article className="bg-white rounded-[2rem] border border-stone-200/90 overflow-hidden shadow-[0_14px_50px_rgba(17,17,15,0.06)] grid grid-cols-1 lg:grid-cols-12">
              <Link
                to={`/blog/${featuredArticle.slug}`}
                className="lg:col-span-7 relative block min-h-[280px] sm:min-h-[380px] bg-stone-100 group overflow-hidden"
              >
                <CloudinaryImage
                  src={featuredArticle.coverImage?.asset}
                  alt={featuredArticle.coverImage?.alt}
                  width={1100}
                  priority={true}
                  className="w-full h-full group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent pointer-events-none" />
                <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center gap-2">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border bg-white/95 ${featuredCategory.badgeColor}`}
                  >
                    {featuredCategory.name}
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-black/70 text-white backdrop-blur-md inline-flex items-center gap-1.5">
                    <Clock size={13} className="text-[#ff7a18]" />
                    {featuredArticle.readingTimeMinutes} min read
                  </span>
                </div>
              </Link>

              <div className="lg:col-span-5 p-7 sm:p-9 lg:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs text-stone-500 font-medium mb-3">
                    <Calendar size={13} className="text-[#ff7a18]" />
                    <time dateTime={featuredArticle.updatedAt}>
                      Updated {formatEditorialDate(featuredArticle.updatedAt)}
                    </time>
                    <span>•</span>
                    <span className="text-[#1a365d] font-bold">
                      Start Here
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-black text-[#11110f] leading-tight tracking-tight mb-4">
                    <Link
                      to={`/blog/${featuredArticle.slug}`}
                      className="hover:text-[#1a365d] transition-colors"
                    >
                      {featuredArticle.title}
                    </Link>
                  </h3>

                  <p className="text-stone-600 text-sm sm:text-base leading-relaxed mb-6">
                    {featuredArticle.subtitle}
                  </p>

                  {featuredArticle.quickAnswer?.bulletPoints && (
                    <ul className="space-y-2 mb-6">
                      {featuredArticle.quickAnswer.bulletPoints
                        .slice(0, 3)
                        .map((pt, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-xs sm:text-sm text-stone-700"
                          >
                            <CheckCircle2
                              size={15}
                              className="text-emerald-600 shrink-0 mt-0.5"
                            />
                            <span>{pt}</span>
                          </li>
                        ))}
                    </ul>
                  )}
                </div>

                <div className="pt-5 border-t border-stone-100 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold text-stone-900">
                      {featuredArticle.author?.name}
                    </p>
                    <p className="text-[11px] text-stone-500">
                      Reviewed by {featuredArticle.reviewer?.name}
                    </p>
                  </div>

                  <Link
                    to={`/blog/${featuredArticle.slug}`}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#ff7a18] hover:bg-[#1a365d] text-white text-xs sm:text-sm font-bold transition-colors shadow-md"
                  >
                    <span>Read Featured Article</span>
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            </article>
          </section>
        )}

        {/* 4. RECENTLY PUBLISHED / FILTERED ARTICLES GRID */}
        <section aria-labelledby="recent-articles-heading">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#ff7a18] font-bold block mb-1.5">
                {isFiltered ? 'Filtered Discovery' : 'Latest Editorial Guides'}
              </span>
              <h2
                id="recent-articles-heading"
                className="text-2xl sm:text-4xl font-black text-[#11110f] tracking-tight"
              >
                {isFiltered
                  ? `Matching Trekking Guides (${filteredArticles.length})`
                  : 'Recently Published Articles'}
              </h2>
            </div>

            {!isFiltered && (
              <p className="text-sm text-stone-500 max-w-md">
                Every guide is cross-checked against official mountain medicine standards and Colway Expedition’s verified route operations.
              </p>
            )}
          </div>

          {filteredArticles.length === 0 ? (
            <div className="bg-white rounded-3xl border border-dashed border-stone-300 p-10 sm:p-14 text-center max-w-2xl mx-auto">
              <Compass size={36} className="text-[#ff7a18] mx-auto mb-3" />
              <h3 className="text-xl font-extrabold text-[#11110f] mb-2">
                No published articles match this exact filter yet
              </h3>
              <p className="text-sm text-stone-600 mb-6 leading-relaxed">
                Our editorial team is actively expanding this topic pillar with field-verified dispatches. Reset your filters to browse our complete launch library, or ask our Manali advisors directly.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="px-5 py-2.5 rounded-full bg-[#1a365d] text-white text-xs font-bold hover:bg-[#ff7a18] transition-colors"
                >
                  View All Published Guides
                </button>
                <Link
                  to="/enquire"
                  className="px-5 py-2.5 rounded-full border border-stone-300 bg-white text-stone-800 text-xs font-bold hover:border-[#ff7a18]"
                >
                  Ask Our Trekking Team
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredArticles.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          )}
        </section>

        {/* 5. POPULAR TREKKING DECISION GUIDES STRIP */}
        {!isFiltered && (
          <section
            aria-labelledby="popular-guides-heading"
            className="bg-white rounded-[2rem] border border-stone-200/90 p-6 sm:p-10 shadow-xs"
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#1a365d] font-bold block mb-1.5">
                  Most Read Before Booking
                </span>
                <h2
                  id="popular-guides-heading"
                  className="text-2xl sm:text-3xl font-black text-[#11110f] tracking-tight"
                >
                  Popular Trekking Decision Guides
                </h2>
              </div>
              <Link
                to="/trekking"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#ff7a18] hover:text-[#1a365d]"
              >
                <span>Compare Live Trek Packages</span>
                <ArrowRight size={14} />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {popularGuides.map((guide, index) => {
                const cat = getCategoryById(guide.category);
                return (
                  <Link
                    key={guide.id}
                    to={`/blog/${guide.slug}`}
                    className="group p-5 rounded-2xl bg-[#fbfaf8] border border-stone-200/80 hover:border-[#ff7a18] hover:bg-white transition-all flex items-start gap-4"
                  >
                    <span className="font-mono text-2xl font-black text-[#ff7a18]/80 leading-none pt-1 shrink-0">
                      0{index + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 text-[11px] text-stone-500 mb-1.5">
                        <span className="font-bold text-[#1a365d] uppercase tracking-wider">
                          {cat.shortName}
                        </span>
                        <span>•</span>
                        <span>{guide.readingTimeMinutes} min read</span>
                      </div>
                      <h3 className="text-base sm:text-lg font-extrabold text-[#11110f] group-hover:text-[#1a365d] leading-snug mb-1.5">
                        {guide.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-stone-600 line-clamp-2">
                        {guide.excerpt}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        {/* 7. TREK PREPARATION & MOUNTAIN SAFETY SPOTLIGHT */}
        {!isFiltered && (
          <section aria-labelledby="prep-safety-heading">
            <div className="mb-8">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-700 font-bold block mb-1.5">
                Preparation &amp; Risk Management
              </span>
              <h2
                id="prep-safety-heading"
                className="text-2xl sm:text-4xl font-black text-[#11110f] tracking-tight"
              >
                Trek Preparation, Gear &amp; Altitude Safety Manuals
              </h2>
              <p className="text-stone-600 text-sm sm:text-base mt-2 max-w-3xl">
                At Colway Expedition, we prepare people for the mountains before taking them up. Read these three operational manuals before packing your rucksack or booking flights to high altitude.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {prepAndSafetyGuides.map((guide) => {
                const Icon =
                  guide.slug.includes('altitude')
                    ? ShieldAlert
                    : guide.slug.includes('packing')
                    ? Backpack
                    : Activity;
                return (
                  <div
                    key={guide.id}
                    className="bg-white rounded-3xl border border-stone-200/90 p-6 sm:p-7 flex flex-col justify-between hover:border-[#ff7a18]/50 hover:shadow-lg transition-all"
                  >
                    <div>
                      <div className="w-11 h-11 rounded-2xl bg-orange-50 text-[#ff7a18] flex items-center justify-center mb-4">
                        <Icon size={22} />
                      </div>
                      <span className="text-[11px] font-mono uppercase tracking-wider text-stone-500 font-bold block mb-2">
                        {guide.difficultyTag} • {guide.readingTimeMinutes} min
                      </span>
                      <h3 className="text-xl font-extrabold text-[#11110f] leading-snug mb-3">
                        <Link
                          to={`/blog/${guide.slug}`}
                          className="hover:text-[#1a365d] transition-colors"
                        >
                          {guide.title}
                        </Link>
                      </h3>
                      <p className="text-sm text-stone-600 leading-relaxed mb-5">
                        {guide.excerpt}
                      </p>
                    </div>

                    <Link
                      to={`/blog/${guide.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1a365d] hover:text-[#ff7a18] pt-4 border-t border-stone-100"
                    >
                      <span>Open Complete Manual &amp; Checklist</span>
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* 6. DESTINATION-BASED CATEGORIES (STRICTLY VERIFIED COLWAY REGIONS) */}
        <section aria-labelledby="destinations-hub-heading">
          <div className="mb-8">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#ff7a18] font-bold block mb-1.5">
              Verified Operating Regions
            </span>
            <h2
              id="destinations-hub-heading"
              className="text-2xl sm:text-4xl font-black text-[#11110f] tracking-tight"
            >
              Explore Guides &amp; Routes by Himalayan Destination
            </h2>
            <p className="text-stone-600 text-sm sm:text-base mt-2 max-w-3xl">
              Every destination hub below corresponds exclusively to mountain belts actively served by Colway Expedition—connecting seasonal planning advice directly to verified routes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {VERIFIED_DESTINATION_HUBS.map((hub) => (
              <div
                key={hub.id}
                className="bg-white rounded-3xl border border-stone-200/90 overflow-hidden shadow-xs flex flex-col justify-between hover:border-[#1a365d]/40 transition-all"
              >
                <div>
                  <div className="relative">
                    <CloudinaryImage
                      src={hub.image}
                      alt={`${hub.name} trekking and expedition region`}
                      aspectRatio="16/9"
                      width={640}
                      className="w-full"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent pointer-events-none" />
                    <div className="absolute bottom-3.5 left-4 right-4 text-white">
                      <h3 className="text-lg font-extrabold leading-snug">
                        {hub.name}
                      </h3>
                      <p className="text-xs text-white/85 line-clamp-1">
                        {hub.tagline}
                      </p>
                    </div>
                  </div>

                  <div className="p-5 space-y-3">
                    <div className="text-xs text-stone-600 space-y-1 bg-[#fbfaf8] p-3 rounded-xl border border-stone-100">
                      <p>
                        <strong className="text-stone-900">Prime Seasons:</strong>{' '}
                        {hub.bestWindows}
                      </p>
                      <p className="flex items-center gap-1">
                        <MapPin size={12} className="text-[#ff7a18] shrink-0" />
                        <span>
                          <strong className="text-stone-900">Gateways:</strong>{' '}
                          {hub.gateways}
                        </span>
                      </p>
                    </div>

                    <div>
                      <p className="text-[11px] font-mono uppercase tracking-wider text-stone-400 font-bold mb-2">
                        Verified Colway Routes:
                      </p>
                      <ul className="space-y-1.5">
                        {hub.featuredPackages.slice(0, 4).map((pkg) => (
                          <li key={pkg.to}>
                            <Link
                              to={pkg.to}
                              className="text-xs font-semibold text-[#1a365d] hover:text-[#ff7a18] inline-flex items-center gap-1 transition-colors"
                            >
                              <span>→</span>
                              <span>{pkg.title}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      updateFilter('region', hub.id);
                      window.scrollTo({ top: 380, behavior: 'smooth' });
                    }}
                    className="w-full py-2.5 px-4 rounded-xl bg-[#fbfaf8] hover:bg-[#1a365d] hover:text-white border border-stone-200 text-xs font-bold text-[#1a365d] transition-colors"
                  >
                    Filter Guides for {hub.name.split(' (')[0]}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 10. RELEVANT COLWAY EXPEDITIONS ENQUIRY CTA */}
        <BlogEnquiryCTA />
      </div>
    </div>
  );
}


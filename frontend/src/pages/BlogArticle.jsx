import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Clock,
  Calendar,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  List,
  AlertTriangle,
  Info,
  Lightbulb,
  Stethoscope,
  Compass,
  ExternalLink,
  ArrowLeft,
  CheckCircle2,
} from 'lucide-react';
import SEOHead, { BASE_URL, ORGANIZATION_SCHEMA } from '../components/SEOHead.jsx';
import CloudinaryImage from '../components/CloudinaryImage.jsx';
import RichText from '../components/blog/RichText.jsx';
import ArticleCard, { formatEditorialDate } from '../components/blog/ArticleCard.jsx';
import InteractiveChecklist from '../components/blog/InteractiveChecklist.jsx';
import MatchedPackagesGrid from '../components/blog/MatchedPackagesGrid.jsx';
import SocialShareBar from '../components/blog/SocialShareBar.jsx';
import BlogEnquiryCTA from '../components/blog/BlogEnquiryCTA.jsx';
import { buildCloudinaryUrl } from '../utils/cloudinary.js';
import {
  getArticleBySlug,
  getCategoryById,
  getRelatedArticles,
} from '../data/blog/index.js';

const CALLOUT_STYLES = {
  tip: {
    container: 'bg-emerald-50/70 border-emerald-300 text-emerald-950',
    iconColor: 'text-emerald-700',
    label: 'Guide Tip',
    Icon: Lightbulb,
  },
  safety: {
    container: 'bg-amber-50/80 border-amber-300 text-amber-950',
    iconColor: 'text-amber-700',
    label: 'Mountain Safety Protocol',
    Icon: ShieldCheck,
  },
  warning: {
    container: 'bg-red-50/80 border-red-300 text-red-950',
    iconColor: 'text-red-700',
    label: 'Critical Warning',
    Icon: AlertTriangle,
  },
  medical: {
    container: 'bg-blue-50/80 border-blue-300 text-slate-900',
    iconColor: 'text-[#1a365d]',
    label: 'Clinical & Medical Guidance Note',
    Icon: Stethoscope,
  },
  'field-note': {
    container: 'bg-stone-100 border-stone-300 text-stone-900',
    iconColor: 'text-[#ff7a18]',
    label: 'Operations & Field Verification',
    Icon: Info,
  },
};

export default function BlogArticle() {
  const { slug } = useParams();
  const article = getArticleBySlug(slug);

  const [activeSectionId, setActiveSectionId] = useState('');
  const [mobileTocOpen, setMobileTocOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    setMobileTocOpen(false);
    setOpenFaqIndex(0);
    if (article?.sections?.length) {
      setActiveSectionId(article.sections[0].id);
    }
  }, [slug, article]);

  // Subtle reading progress indicator
  useEffect(() => {
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      const pct = Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100));
      setScrollProgress(pct);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll-spy for Table of Contents
  useEffect(() => {
    if (!article?.sections?.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) {
          setActiveSectionId(visible[0].target.id);
        }
      },
      { rootMargin: '-110px 0px -65% 0px', threshold: 0.05 }
    );

    article.sections.forEach((sec) => {
      const el = document.getElementById(sec.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [article]);

  const category = article ? getCategoryById(article.category) : getCategoryById('trekking-guides');
  const relatedArticles = useMemo(
    () => (article ? getRelatedArticles(article, 3) : []),
    [article]
  );
  const ogImageUrl = article
    ? buildCloudinaryUrl(article.coverImage?.asset, {
        width: 1200,
        height: 630,
        crop: 'fill',
      })
    : '';

  const schemas = useMemo(() => {
    if (!article) return [];
    const canonicalUrl = `${BASE_URL}/blog/${article.slug}`;
    const list = [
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
            name: 'Trekking Blog',
            item: `${BASE_URL}/blog`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: category.name,
            item: `${BASE_URL}/blog?category=${category.id}`,
          },
          {
            '@type': 'ListItem',
            position: 4,
            name: article.title,
            item: canonicalUrl,
          },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        '@id': `${canonicalUrl}#article`,
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': canonicalUrl,
        },
        headline: article.title,
        alternativeHeadline: article.subtitle,
        description: article.seo?.metaDescription || article.excerpt,
        image: [ogImageUrl],
        datePublished: article.publishedAt,
        dateModified: article.updatedAt || article.publishedAt,
        inLanguage: 'en-IN',
        articleSection: category.name,
        timeRequired: `PT${article.readingTimeMinutes}M`,
        keywords: [
          article.seo?.primaryKeyword,
          ...(article.seo?.secondaryKeywords || []),
        ]
          .filter(Boolean)
          .join(', '),
        author: {
          '@type': 'Organization',
          name: article.author?.name || 'Colway Expedition Editorial Desk',
          url: `${BASE_URL}/about`,
        },
        publisher: {
          '@id': `${BASE_URL}/#organization`,
        },
        about: (article.seo?.semanticEntities || []).map((entity) => ({
          '@type': 'Thing',
          name: entity,
        })),
      },
    ];

    if (Array.isArray(article.faqs) && article.faqs.length > 0) {
      list.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: article.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      });
    }

    return list;
  }, [article, category, ogImageUrl]);

  if (!article) {
    return (
      <div className="min-h-[75vh] bg-[#fbfaf8] flex items-center justify-center px-4 py-20">
        <SEOHead
          title="Article Not Found | Colway Expedition Blog"
          description="The requested trekking article could not be found. Explore our Himalayan trekking guides and seasonal expedition manuals."
          canonicalPath="/blog"
          robots="noindex, nofollow"
        />
        <div className="max-w-lg w-full bg-white rounded-3xl border border-stone-200 p-8 sm:p-10 text-center shadow-sm">
          <Compass size={42} className="text-[#ff7a18] mx-auto mb-4" />
          <h1 className="text-2xl sm:text-3xl font-black text-[#11110f] mb-3">
            Guide Not Found
          </h1>
          <p className="text-stone-600 text-sm sm:text-base mb-6 leading-relaxed">
            This article link may have moved or been mistyped. Return to the Colway Trekking Knowledge Hub to browse all published guides.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              to="/blog"
              className="px-6 py-3 rounded-full bg-[#1a365d] hover:bg-[#ff7a18] text-white text-xs font-bold uppercase tracking-wider transition-colors"
            >
              Back to Trekking Blog
            </Link>
            <Link
              to="/trekking"
              className="px-6 py-3 rounded-full border border-stone-300 text-stone-800 text-xs font-bold uppercase tracking-wider hover:border-[#ff7a18]"
            >
              Explore Treks
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const scrollToSection = (sectionId) => {
    const target = document.getElementById(sectionId);
    if (target) {
      const yOffset = -115;
      const y = target.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
      setActiveSectionId(sectionId);
      setMobileTocOpen(false);
    }
  };

  const renderBlock = (block, idx) => {
    switch (block.type) {
      case 'paragraph':
        return (
          <p
            key={idx}
            className="text-stone-800 text-base sm:text-[17.5px] leading-[1.82] mb-5"
          >
            <RichText text={block.text} />
          </p>
        );

      case 'subheading':
        return (
          <h3
            key={idx}
            id={block.id}
            className="text-xl sm:text-2xl font-extrabold text-[#11110f] tracking-tight mt-8 mb-3.5"
          >
            {block.text}
          </h3>
        );

      case 'bullets':
        return (
          <ul key={idx} className="space-y-3 my-5 pl-1">
            {(block.items || []).map((item, bIdx) => (
              <li
                key={bIdx}
                className="flex items-start gap-3 text-stone-800 text-base sm:text-[17px] leading-[1.75]"
              >
                <span
                  aria-hidden="true"
                  className="w-2 h-2 rounded-full bg-[#ff7a18] mt-2.5 shrink-0"
                />
                <span className="flex-1">
                  <RichText text={item} />
                </span>
              </li>
            ))}
          </ul>
        );

      case 'steps':
        return (
          <div
            key={idx}
            className="my-7 rounded-3xl bg-white border border-stone-200/90 p-6 sm:p-7 shadow-2xs"
          >
            {block.title && (
              <h4 className="text-base sm:text-lg font-extrabold text-[#1a365d] mb-5">
                {block.title}
              </h4>
            )}
            <ol className="space-y-4">
              {(block.items || []).map((step, sIdx) => (
                <li key={sIdx} className="flex items-start gap-4">
                  <span className="w-8 h-8 rounded-xl bg-[#1a365d] text-white font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    0{sIdx + 1}
                  </span>
                  <div>
                    <p className="font-bold text-[#11110f] text-base mb-1">
                      {step.title}
                    </p>
                    <p className="text-stone-700 text-sm sm:text-[15.5px] leading-relaxed">
                      <RichText text={step.detail} />
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        );

      case 'callout': {
        const style = CALLOUT_STYLES[block.variant] || CALLOUT_STYLES.tip;
        const CalloutIcon = style.Icon;
        return (
          <aside
            key={idx}
            className={`my-7 rounded-2xl border-l-4 border p-5 sm:p-6 ${style.container}`}
          >
            <div className="flex items-center gap-2 mb-2">
              <CalloutIcon size={18} className={style.iconColor} />
              <span className="text-[11px] font-mono uppercase tracking-widest font-bold opacity-80">
                {style.label}
              </span>
            </div>
            {block.title && (
              <h4 className="text-base sm:text-lg font-extrabold mb-1.5">
                {block.title}
              </h4>
            )}
            <p className="text-sm sm:text-[15.5px] leading-relaxed opacity-95">
              <RichText text={block.content} />
            </p>
          </aside>
        );
      }

      case 'table':
        return (
          <figure key={idx} className="my-8">
            {block.caption && (
              <figcaption className="text-xs font-mono uppercase tracking-wider text-stone-500 font-bold mb-2.5">
                {block.caption}
              </figcaption>
            )}
            <div className="overflow-x-auto rounded-2xl border border-stone-200 bg-white shadow-2xs">
              <table className="w-full text-left border-collapse min-w-[640px]">
                <thead>
                  <tr className="bg-[#1a365d] text-white">
                    {(block.headers || []).map((header, hIdx) => (
                      <th
                        key={hIdx}
                        scope="col"
                        className="px-4 py-3.5 text-xs font-bold uppercase tracking-wider"
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 text-sm">
                  {(block.rows || []).map((row, rIdx) => (
                    <tr
                      key={rIdx}
                      className={
                        rIdx % 2 === 0
                          ? 'bg-white hover:bg-orange-50/30'
                          : 'bg-[#fcfbf9] hover:bg-orange-50/30'
                      }
                    >
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className="px-4 py-3.5 text-stone-700 leading-relaxed align-top"
                        >
                          <RichText text={cell} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </figure>
        );

      case 'checklist':
        return <InteractiveChecklist key={idx} checklist={block} />;

      case 'image':
        return (
          <figure key={idx} className="my-8">
            <div className="rounded-2xl overflow-hidden border border-stone-200">
              <CloudinaryImage
                src={block.asset}
                alt={block.alt}
                aspectRatio={block.aspectRatio || '16/9'}
                width={960}
                className="w-full"
              />
            </div>
            {block.caption && (
              <figcaption className="text-xs text-stone-500 italic mt-2.5">
                {block.caption}
              </figcaption>
            )}
          </figure>
        );

      case 'packageEmbed':
        return (
          <MatchedPackagesGrid
            key={idx}
            slugs={block.slugs}
            title={block.title}
            subtitle={block.subtitle}
          />
        );

      default:
        return null;
    }
  };

  return (
    <div className="bg-[#fbfaf8] min-h-screen text-[#1c1d20] pb-20">
      <SEOHead
        title={article.seo?.metaTitle || article.title}
        description={article.seo?.metaDescription || article.excerpt}
        canonicalPath={article.seo?.canonicalPath || `/blog/${article.slug}`}
        ogImage={ogImageUrl}
        ogType="article"
        articleMeta={{
          publishedTime: article.publishedAt,
          modifiedTime: article.updatedAt || article.publishedAt,
          section: category.name,
          author: article.author?.name,
          tags: article.seo?.secondaryKeywords || [],
        }}
        schemas={schemas}
      />

      {/* Reading Progress Line */}
      <div
        aria-hidden="true"
        className="fixed top-[60px] md:top-[80px] left-0 right-0 h-[3px] z-50 bg-transparent pointer-events-none"
      >
        <div
          className="h-full bg-[#ff7a18] transition-[width] duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* EDITORIAL ARTICLE HEADER */}
      <header className="bg-white border-b border-stone-200/80 pt-8 sm:pt-12 pb-10 px-4 sm:px-8 lg:px-12">
        <div className="max-w-[1180px] mx-auto">
          {/* Breadcrumb Navigation */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs text-stone-500 mb-6"
          >
            <Link to="/" className="hover:text-[#1a365d] font-medium">
              Home
            </Link>
            <span>/</span>
            <Link to="/blog" className="hover:text-[#1a365d] font-medium">
              Trekking Blog
            </Link>
            <span>/</span>
            <Link
              to={`/blog?category=${category.id}`}
              className="hover:text-[#ff7a18] font-semibold text-[#1a365d]"
            >
              {category.shortName}
            </Link>
            <span>/</span>
            <span className="text-stone-700 truncate max-w-[220px] sm:max-w-md">
              {article.title}
            </span>
          </nav>

          {/* Category & Audience Tag */}
          <div className="flex flex-wrap items-center gap-2.5 mb-4">
            <Link
              to={`/blog?category=${category.id}`}
              className={`inline-flex items-center px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${category.badgeColor}`}
            >
              {category.name}
            </Link>
            {article.difficultyTag && (
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-stone-100 text-stone-700">
                {article.difficultyTag}
              </span>
            )}
          </div>

          {/* SEO-Friendly H1 */}
          <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-black text-[#11110f] tracking-tight leading-[1.13] max-w-4xl mb-4">
            {article.title}
          </h1>

          {/* Subtitle / Standfirst */}
          {article.subtitle && (
            <p className="text-lg sm:text-xl text-stone-600 leading-relaxed max-w-3xl mb-7 font-normal">
              {article.subtitle}
            </p>
          )}

          {/* Author, Reviewer, Dates & Reading Time Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-5 border-t border-stone-200/80 text-xs sm:text-sm text-stone-600">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <div>
                <span className="text-stone-400 block text-[11px] uppercase font-mono">
                  Written By
                </span>
                <strong className="text-[#11110f] font-bold">
                  {article.author?.name}
                </strong>
              </div>
              <div className="hidden sm:block h-7 w-px bg-stone-200" />
              <div>
                <span className="text-stone-400 block text-[11px] uppercase font-mono">
                  Field &amp; Safety Review
                </span>
                <span className="inline-flex items-center gap-1 font-semibold text-emerald-800">
                  <ShieldCheck size={14} className="text-emerald-600" />
                  {article.reviewer?.name}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-stone-500">
              <span className="inline-flex items-center gap-1.5">
                <Calendar size={14} className="text-[#ff7a18]" />
                <span>
                  Published{' '}
                  <time dateTime={article.publishedAt}>
                    {formatEditorialDate(article.publishedAt)}
                  </time>
                </span>
              </span>
              <span>•</span>
              <span>
                Last updated{' '}
                <time dateTime={article.updatedAt || article.publishedAt}>
                  {formatEditorialDate(article.updatedAt || article.publishedAt)}
                </time>
              </span>
              <span>•</span>
              <span className="inline-flex items-center gap-1 font-bold text-[#1a365d]">
                <Clock size={14} className="text-[#ff7a18]" />
                {article.readingTimeMinutes} min read
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* FEATURED HERO IMAGE */}
      <div className="max-w-[1180px] mx-auto px-4 sm:px-8 lg:px-12 mt-8">
        <figure className="bg-white rounded-3xl overflow-hidden border border-stone-200/90 shadow-md">
          <CloudinaryImage
            src={article.coverImage?.asset}
            alt={article.coverImage?.alt || article.title}
            aspectRatio="16/9"
            width={1280}
            priority={true}
            sizes="(max-width: 1200px) 100vw, 1180px"
            className="w-full"
          />
          {article.coverImage?.caption && (
            <figcaption className="px-5 py-3 text-xs text-stone-500 bg-white border-t border-stone-100">
              {article.coverImage.caption}
            </figcaption>
          )}
        </figure>
      </div>

      {/* MAIN 2-COLUMN EDITORIAL BODY (TOC + ARTICLE) */}
      <div className="max-w-[1180px] mx-auto px-4 sm:px-8 lg:px-12 mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_295px] gap-10 lg:gap-12 items-start">
          {/* LEFT: PRIMARY ARTICLE CONTENT */}
          <article className="bg-white rounded-3xl border border-stone-200/90 p-6 sm:p-10 md:p-12 shadow-[0_8px_34px_rgba(17,17,15,0.03)] min-w-0">
            {/* Mobile / Tablet Collapsible Table of Contents */}
            <div className="lg:hidden mb-8 rounded-2xl bg-[#fbfaf8] border border-stone-200 p-4">
              <button
                type="button"
                onClick={() => setMobileTocOpen((prev) => !prev)}
                className="w-full flex items-center justify-between text-left font-bold text-sm text-[#1a365d]"
              >
                <span className="inline-flex items-center gap-2">
                  <List size={16} className="text-[#ff7a18]" />
                  <span>Table of Contents ({article.sections.length} sections)</span>
                </span>
                {mobileTocOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              </button>

              {mobileTocOpen && (
                <ol className="mt-3 pt-3 border-t border-stone-200 space-y-2 text-sm">
                  {article.sections.map((sec) => (
                    <li key={sec.id}>
                      <button
                        type="button"
                        onClick={() => scrollToSection(sec.id)}
                        className="text-left text-stone-700 hover:text-[#ff7a18] font-medium leading-snug"
                      >
                        {sec.heading}
                      </button>
                    </li>
                  ))}
                  {article.faqs?.length > 0 && (
                    <li>
                      <button
                        type="button"
                        onClick={() => scrollToSection('article-faqs')}
                        className="text-left text-stone-700 hover:text-[#ff7a18] font-medium"
                      >
                        Frequently Asked Questions
                      </button>
                    </li>
                  )}
                </ol>
              )}
            </div>

            {/* AEO DIRECT-ANSWER & KEY TAKEAWAYS SUMMARY */}
            {article.quickAnswer && (
              <section
                aria-label="Quick answer and key takeaways"
                className="mb-10 rounded-3xl bg-gradient-to-br from-[#f8f6f0] to-[#fffaf4] border border-[#ff7a18]/30 p-6 sm:p-7"
              >
                <span className="inline-block font-mono text-[11px] uppercase tracking-[0.18em] text-[#ff7a18] font-bold mb-2">
                  Quick Field Summary
                </span>
                <h2 className="text-lg sm:text-xl font-extrabold text-[#11110f] mb-2.5 leading-snug">
                  {article.quickAnswer.question}
                </h2>
                <p className="text-sm sm:text-[15.5px] text-stone-700 leading-relaxed mb-4">
                  {article.quickAnswer.summary}
                </p>
                {Array.isArray(article.quickAnswer.bulletPoints) && (
                  <ul className="space-y-2 pt-3 border-t border-orange-200/60">
                    {article.quickAnswer.bulletPoints.map((pt, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-stone-800 font-medium"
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
              </section>
            )}

            {/* STRUCTURED H2 & H3 ARTICLE SECTIONS */}
            <div className="space-y-11">
              {article.sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-28"
                >
                  <h2 className="text-2xl sm:text-[28px] font-black text-[#11110f] tracking-tight leading-snug mb-5 pb-2.5 border-b border-stone-100">
                    {section.heading}
                  </h2>
                  <div>
                    {(section.blocks || []).map((block, bIdx) =>
                      renderBlock(block, bIdx)
                    )}
                  </div>
                </section>
              ))}
            </div>

            {/* FREQUENTLY ASKED QUESTIONS */}
            {Array.isArray(article.faqs) && article.faqs.length > 0 && (
              <section
                id="article-faqs"
                aria-labelledby="article-faqs-heading"
                className="mt-14 pt-10 border-t border-stone-200 scroll-mt-28"
              >
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#ff7a18] font-bold block mb-1.5">
                  Common Trekker Questions
                </span>
                <h2
                  id="article-faqs-heading"
                  className="text-2xl sm:text-3xl font-black text-[#11110f] tracking-tight mb-6"
                >
                  Frequently Asked Questions
                </h2>

                <div className="space-y-3">
                  {article.faqs.map((faq, fIdx) => {
                    const isOpen = openFaqIndex === fIdx;
                    return (
                      <div
                        key={fIdx}
                        className="rounded-2xl border border-stone-200 bg-[#fbfaf8] overflow-hidden"
                      >
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() =>
                            setOpenFaqIndex(isOpen ? -1 : fIdx)
                          }
                          className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-bold text-base text-[#11110f] hover:text-[#1a365d]"
                        >
                          <span>{faq.question}</span>
                          {isOpen ? (
                            <ChevronUp
                              size={18}
                              className="text-[#ff7a18] shrink-0"
                            />
                          ) : (
                            <ChevronDown
                              size={18}
                              className="text-stone-400 shrink-0"
                            />
                          )}
                        </button>
                        {isOpen && (
                          <div className="px-5 pb-5 pt-1 text-sm sm:text-[15.5px] text-stone-700 leading-relaxed border-t border-stone-200/60 bg-white">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* AUTHORITATIVE EXTERNAL REFERENCES */}
            {Array.isArray(article.references) && article.references.length > 0 && (
              <section
                id="references"
                aria-labelledby="references-heading"
                className="mt-12 pt-8 border-t border-stone-200"
              >
                <h2
                  id="references-heading"
                  className="text-base font-mono uppercase tracking-wider text-stone-500 font-bold mb-4"
                >
                  Authoritative Sources &amp; Standards Cited
                </h2>
                <ul className="space-y-3 text-xs sm:text-sm text-stone-600">
                  {article.references.map((ref, rIdx) => (
                    <li
                      key={rIdx}
                      className="p-3.5 rounded-xl bg-[#fbfaf8] border border-stone-200/70"
                    >
                      <a
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold text-[#1a365d] hover:text-[#ff7a18] inline-flex items-center gap-1.5"
                      >
                        <span>{ref.title}</span>
                        <ExternalLink size={13} className="shrink-0" />
                      </a>
                      <span className="block text-xs text-stone-500 font-semibold mt-0.5">
                        {ref.publisher}
                      </span>
                      {ref.note && (
                        <p className="text-xs text-stone-600 mt-1">{ref.note}</p>
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* SOCIAL SHARING & EDITORIAL TRUST FOOTER */}
            <div className="mt-10 pt-8 border-t border-stone-200 space-y-6">
              <SocialShareBar title={article.title} slug={article.slug} />

              <div className="p-5 sm:p-6 rounded-2xl bg-[#fbfaf8] border border-stone-200/90 flex flex-col sm:flex-row gap-4 items-start">
                <div className="w-12 h-12 rounded-2xl bg-[#1a365d] text-white font-black text-lg flex items-center justify-center shrink-0">
                  CE
                </div>
                <div className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                  <p className="font-bold text-[#11110f] text-sm mb-1">
                    {article.author?.name} • {article.author?.location}
                  </p>
                  <p className="mb-2">{article.author?.bio}</p>
                  {article.reviewer?.credentialsNote && (
                    <p className="text-xs text-stone-500 italic">
                      <strong>Editorial Verification:</strong>{' '}
                      {article.reviewer.credentialsNote}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </article>

          {/* RIGHT: STICKY DESKTOP TABLE OF CONTENTS & QUICK ADVISORY SIDEBAR */}
          <aside className="hidden lg:block sticky top-[135px] space-y-6">
            <nav
              aria-label="Table of contents"
              className="bg-white rounded-3xl border border-stone-200/90 p-6 shadow-xs"
            >
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#ff7a18] font-bold mb-4">
                <List size={14} />
                <span>On This Page</span>
              </div>
              <ol className="space-y-2.5 text-xs">
                {article.sections.map((sec) => {
                  const isActive = activeSectionId === sec.id;
                  return (
                    <li key={sec.id}>
                      <button
                        type="button"
                        onClick={() => scrollToSection(sec.id)}
                        className={`w-full text-left pl-3 py-1 border-l-2 transition-all leading-snug ${
                          isActive
                            ? 'border-[#ff7a18] text-[#11110f] font-bold'
                            : 'border-stone-200 text-stone-500 hover:text-stone-800 hover:border-stone-400 font-medium'
                        }`}
                      >
                        {sec.heading}
                      </button>
                    </li>
                  );
                })}
                {article.faqs?.length > 0 && (
                  <li>
                    <button
                      type="button"
                      onClick={() => scrollToSection('article-faqs')}
                      className="w-full text-left pl-3 py-1 border-l-2 border-stone-200 text-stone-500 hover:text-stone-800 font-medium"
                    >
                      Frequently Asked Questions
                    </button>
                  </li>
                )}
              </ol>
            </nav>

            {/* Compact Sidebar Enquiry Card */}
            <div className="bg-[#1a365d] text-white rounded-3xl p-6 shadow-lg">
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#ffd700] font-bold block mb-2">
                Manali Expedition Desk
              </span>
              <h3 className="text-lg font-extrabold leading-snug mb-2">
                Planning a 2027 Himalayan Trek?
              </h3>
              <p className="text-xs text-blue-100 leading-relaxed mb-4">
                Speak 1-on-1 with a Colway Trek Advisor to compare altitudes, fitness readiness, and fixed departure dates.
              </p>
              <Link
                to="/enquire"
                className="block w-full py-2.5 px-4 rounded-full bg-[#ff7a18] hover:bg-white text-white hover:text-[#11110f] text-center text-xs font-bold transition-colors"
              >
                Request Free Callback
              </Link>
              <Link
                to="/trekking"
                className="block w-full mt-2 py-2 px-4 rounded-full border border-white/25 hover:bg-white/10 text-white text-center text-xs font-semibold transition-colors"
              >
                Browse All Treks
              </Link>
            </div>
          </aside>
        </div>

        {/* RELATED VERIFIED COLWAY PACKAGES */}
        {Array.isArray(article.relatedPackageSlugs) &&
          article.relatedPackageSlugs.length > 0 && (
            <div className="mt-12">
              <MatchedPackagesGrid
                slugs={article.relatedPackageSlugs.slice(0, 3)}
                title="Explore Matching Colway Expeditions & Treks"
                subtitle="Verified Himalayan departures connected directly to the routes and preparation covered above."
              />
            </div>
          )}

        {/* CONTEXTUAL ENQUIRY CTA */}
        <div className="mt-12">
          <BlogEnquiryCTA
            heading={article.cta?.heading}
            body={article.cta?.body}
            primaryLabel={article.cta?.primaryLabel}
            primaryTo={article.cta?.primaryTo}
            secondaryLabel={article.cta?.secondaryLabel}
            secondaryTo={article.cta?.secondaryTo}
          />
        </div>

        {/* RELATED ARTICLES */}
        <section
          aria-labelledby="related-articles-heading"
          className="mt-16 pt-12 border-t border-stone-200"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#ff7a18] font-bold block mb-1.5">
                Continue Your Preparation
              </span>
              <h2
                id="related-articles-heading"
                className="text-2xl sm:text-3xl font-black text-[#11110f] tracking-tight"
              >
                Related Himalayan Trekking Guides
              </h2>
            </div>

            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1a365d] hover:text-[#ff7a18]"
            >
              <ArrowLeft size={14} />
              <span>All Guides in Knowledge Hub</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {relatedArticles.map((rel) => (
              <ArticleCard key={rel.id} article={rel} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

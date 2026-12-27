import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock, Calendar, ShieldCheck } from 'lucide-react';
import CloudinaryImage from '../CloudinaryImage.jsx';
import { getCategoryById } from '../../data/blog/index.js';

export function formatEditorialDate(isoDate) {
  if (!isoDate) return '';
  try {
    const [year, month, day] = isoDate.split('-').map(Number);
    const dateObj = new Date(year, (month || 1) - 1, day || 1);
    return dateObj.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return isoDate;
  }
}

export default function ArticleCard({ article, priority = false }) {
  if (!article) return null;

  const category = getCategoryById(article.category);
  const articleUrl = `/blog/${article.slug}`;
  const displayDate = formatEditorialDate(article.updatedAt || article.publishedAt);

  return (
    <article className="group bg-white rounded-3xl border border-stone-200/90 overflow-hidden shadow-[0_6px_28px_rgba(17,17,15,0.04)] hover:shadow-[0_18px_48px_rgba(26,54,93,0.10)] hover:border-[#ff7a18]/40 transition-all duration-300 flex flex-col h-full">
      {/* Cover Image */}
      <Link to={articleUrl} className="block relative overflow-hidden bg-stone-100">
        <CloudinaryImage
          src={article.coverImage?.asset}
          alt={article.coverImage?.alt || article.title}
          aspectRatio="16/10"
          width={760}
          priority={priority}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 420px"
          className="w-full group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent pointer-events-none" />

        {/* Category & Reading Time Top Overlay */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border backdrop-blur-md bg-white/95 shadow-xs ${category.badgeColor}`}
          >
            {category.shortName}
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-black/65 text-white backdrop-blur-md">
            <Clock size={12} className="text-[#ff7a18]" />
            {article.readingTimeMinutes} min read
          </span>
        </div>
      </Link>

      {/* Editorial Body */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          {/* Meta row: Date & Difficulty tag */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-stone-500 mb-3">
            <time
              dateTime={article.updatedAt || article.publishedAt}
              className="inline-flex items-center gap-1 font-medium"
            >
              <Calendar size={12} className="text-[#ff7a18]" />
              Updated {displayDate}
            </time>
            {article.difficultyTag && (
              <>
                <span aria-hidden="true" className="text-stone-300">
                  •
                </span>
                <span className="text-[#1a365d] font-semibold">
                  {article.difficultyTag}
                </span>
              </>
            )}
          </div>

          {/* Article Title */}
          <h3 className="text-xl font-extrabold text-[#11110f] leading-snug tracking-tight mb-3 group-hover:text-[#1a365d] transition-colors">
            <Link to={articleUrl} className="focus:outline-none">
              {article.title}
            </Link>
          </h3>

          {/* Informative Description */}
          <p className="text-stone-600 text-sm leading-relaxed line-clamp-3 mb-5">
            {article.excerpt}
          </p>
        </div>

        {/* Footer: Verified Editorial Attribution & Read Article Link */}
        <div className="pt-4 border-t border-stone-100 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-bold text-stone-800 truncate flex items-center gap-1">
              <ShieldCheck size={13} className="text-emerald-600 shrink-0" />
              <span className="truncate">
                {article.author?.name || 'Colway Editorial Desk'}
              </span>
            </p>
            <p className="text-[11px] text-stone-500 truncate">
              Field-reviewed • Manali
            </p>
          </div>

          <Link
            to={articleUrl}
            aria-label={`Read article: ${article.title}`}
            className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full bg-[#fbfaf8] border border-stone-200 group-hover:bg-[#ff7a18] group-hover:border-[#ff7a18] group-hover:text-white text-[#1a365d] text-xs font-bold whitespace-nowrap transition-all shrink-0"
          >
            <span>Read Article</span>
            <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </article>
  );
}


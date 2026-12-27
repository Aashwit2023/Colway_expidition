import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen } from 'lucide-react';
import ArticleCard from './ArticleCard.jsx';
import { getAllArticles } from '../../data/blog/index.js';

export default function HomeJournalPreview() {
  const previewArticles = getAllArticles().slice(0, 3);

  return (
    <section
      aria-labelledby="home-journal-heading"
      className="py-16 sm:py-20 bg-[#fbfaf8] border-t border-stone-200/70"
    >
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#ff7a18] font-bold mb-2.5">
              <BookOpen size={14} />
              <span>Colway Trekking Knowledge Hub</span>
            </div>
            <h2
              id="home-journal-heading"
              className="text-3xl sm:text-4xl font-black text-[#1a365d] tracking-tight leading-tight"
            >
              Research Smart Before You Step Onto the Trail
            </h2>
            <p className="text-stone-600 text-base mt-2 leading-relaxed">
              Practical field guides on route selection, high-altitude acclimatisation, seasonal weather windows, physical conditioning, and packing systems—written by our mountain operations desk.
            </p>
          </div>

          <Link
            to="/blog"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1a365d] hover:bg-[#ff7a18] text-white text-sm font-bold transition-colors shadow-sm self-start md:self-auto shrink-0"
          >
            <span>Explore All Trekking Guides</span>
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {previewArticles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </div>
    </section>
  );
}

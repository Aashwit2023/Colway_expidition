import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Mountain, Calendar, ArrowRight } from 'lucide-react';
import CloudinaryImage from '../CloudinaryImage.jsx';
import { resolvePackagesBySlugs } from '../../data/blog/index.js';

export default function MatchedPackagesGrid({
  slugs = [],
  title = 'Matched Colway Treks & Expeditions',
  subtitle = 'Verified itineraries directly matching the terrain and preparation covered in this guide.',
}) {
  const packages = resolvePackagesBySlugs(slugs);
  if (!packages.length) return null;

  return (
    <section
      aria-label={title}
      className="my-10 rounded-3xl bg-gradient-to-br from-[#11110f] via-[#172336] to-[#11110f] text-white p-6 sm:p-8 shadow-xl border border-white/10"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#ff7a18] font-bold block mb-1.5">
            Verified Colway Routes
          </span>
          <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
            {title}
          </h3>
          {subtitle && (
            <p className="text-xs sm:text-sm text-stone-300 mt-1 max-w-2xl">
              {subtitle}
            </p>
          )}
        </div>
        <Link
          to="/enquire"
          className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#ffd700] hover:text-white font-bold shrink-0"
        >
          <span>Need help choosing?</span>
          <ArrowRight size={14} />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {packages.map((pkg) => (
          <div
            key={`${pkg.type}-${pkg.slug}`}
            className="bg-white/[0.06] backdrop-blur-md border border-white/12 rounded-2xl overflow-hidden flex flex-col justify-between hover:border-[#ff7a18]/60 transition-all"
          >
            <div>
              <Link to={pkg.detailPath} className="block relative">
                <CloudinaryImage
                  src={pkg.image}
                  alt={`${pkg.title} — ${pkg.location}`}
                  aspectRatio="16/10"
                  width={540}
                  className="w-full"
                />
                <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-black/70 backdrop-blur-xs text-[10px] font-mono uppercase tracking-wider text-[#ff7a18] font-bold border border-white/10">
                    {pkg.typeLabel}
                  </span>
                  {pkg.price && (
                    <span className="px-2.5 py-0.5 rounded-full bg-white text-[#11110f] text-[11px] font-extrabold shadow-xs">
                      From {pkg.price}
                    </span>
                  )}
                </div>
              </Link>

              <div className="p-4">
                <div className="flex items-center gap-1 text-[11px] text-stone-300 mb-1">
                  <MapPin size={12} className="text-[#ff7a18] shrink-0" />
                  <span className="truncate">{pkg.location}</span>
                </div>

                <h4 className="text-base font-bold text-white leading-snug mb-2">
                  <Link
                    to={pkg.detailPath}
                    className="hover:text-[#ff7a18] transition-colors"
                  >
                    {pkg.title}
                  </Link>
                </h4>

                <div className="flex flex-wrap gap-1.5 text-[11px] text-stone-200 mb-3">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/10">
                    <Calendar size={11} className="text-[#ffd700]" />
                    {pkg.days}
                  </span>
                  {pkg.altitude && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/10">
                      <Mountain size={11} className="text-[#ff7a18]" />
                      {pkg.altitude}
                    </span>
                  )}
                  <span className="px-2 py-0.5 rounded-md bg-blue-500/25 text-blue-200 capitalize font-semibold">
                    {pkg.difficulty}
                  </span>
                </div>
              </div>
            </div>

            <div className="px-4 pb-4 flex items-center gap-2">
              <Link
                to={pkg.detailPath}
                className="flex-1 py-2 px-3 rounded-xl bg-[#ff7a18] hover:bg-[#e86b10] text-white text-center text-xs font-bold transition-colors"
              >
                Explore Route
              </Link>
              <Link
                to={pkg.datesPath}
                className="py-2 px-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-center text-xs font-semibold transition-colors"
              >
                Dates
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

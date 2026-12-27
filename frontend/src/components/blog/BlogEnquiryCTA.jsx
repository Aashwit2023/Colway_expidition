import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, ArrowRight, PhoneCall } from 'lucide-react';

export default function BlogEnquiryCTA({
  heading = 'Plan Your Next Trek With Colway Expeditions',
  body = 'Whether you are choosing your very first winter snow trail in Uttarakhand or preparing for a 6,000-metre expedition out of Manali or Leh, our mountain advisors help you pick an itinerary built around safe acclimatisation.',
  primaryLabel = 'Talk to Our Trekking Team',
  primaryTo = '/enquire',
  secondaryLabel = 'Explore Our Trekking Experiences',
  secondaryTo = '/trekking',
}) {
  return (
    <aside
      aria-label="Expedition planning consultation"
      className="rounded-3xl bg-[#11110f] text-white p-7 sm:p-10 md:p-12 relative overflow-hidden border border-white/10 shadow-2xl"
    >
      <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#ff7a18]/15 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-blue-500/15 blur-3xl pointer-events-none" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-8">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#ff7a18] font-bold mb-3">
            <Compass size={15} />
            <span>Colway Mountain Advisory • Manali, HP</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight mb-3">
            {heading}
          </h3>
          <p className="text-stone-300 text-sm sm:text-base leading-relaxed max-w-2xl">
            {body}
          </p>
        </div>

        <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
          <Link
            to={primaryTo}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#ff7a18] hover:bg-white text-white hover:text-[#11110f] font-bold text-sm transition-all shadow-lg"
          >
            <PhoneCall size={16} />
            <span>{primaryLabel}</span>
          </Link>
          <Link
            to={secondaryTo}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white/8 hover:bg-white/15 border border-white/20 text-white font-semibold text-sm transition-all"
          >
            <span>{secondaryLabel}</span>
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </aside>
  );
}

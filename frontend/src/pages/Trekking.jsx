import React, { useRef, useEffect, useMemo } from 'react';
import { Link, useParams, useNavigate, useLocation } from 'react-router-dom';
import SEOHead, { ORGANIZATION_SCHEMA } from '../components/SEOHead.jsx';
import HeroSection from '../components/HeroSection';
import Trekking_cards from '../components/Trekking_cards/Trekking_cards.jsx';
import TrekModal from '../components/Trekking_cards/TrekModal.jsx';
import useTreksMedia from '../hooks/useTreksMedia';

// Assets
import { buildCloudinaryUrl, CLOUDINARY_ASSETS } from '../utils/cloudinary.js';
import { themes as staticThemes } from '../data/treks';

export default function Trekking() {
  const { general, byTrek } = useTreksMedia();

  const generalUrls = useMemo(() => {
    if (!general || !general.length) return [];
    return general.map(p => p.optimizedUrl || p.url);
  }, [general]);

  const fallbackTrekImages = [
    buildCloudinaryUrl(CLOUDINARY_ASSETS.treks.trekking2, { width: 1920, quality: 'auto', format: 'auto' }),
    buildCloudinaryUrl(CLOUDINARY_ASSETS.treks.trekking1, { width: 1920, quality: 'auto', format: 'auto' }),
    buildCloudinaryUrl(CLOUDINARY_ASSETS.treks.trekking33, { width: 1920, quality: 'auto', format: 'auto' })
  ];

  const trekImages = generalUrls.length > 0 ? generalUrls.slice(0, 5) : fallbackTrekImages;

  // Enhance each trek with photos strictly from its own Cloudinary subfolder
  const themes = useMemo(() => {
    return staticThemes.map((item) => {
      const slugKey = (item.slug || '').toLowerCase().trim();
      const titleKey = (item.title || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      
      const matchedAssets = byTrek[slugKey] || byTrek[titleKey] || [];
      const specificUrls = matchedAssets.map(p => p.optimizedUrl || p.url);

      if (specificUrls.length > 0) {
        return {
          ...item,
          image: specificUrls[0],
          images: specificUrls // Strictly subfolder images
        };
      }

      return item;
    });
  }, [byTrek]);
  const { slug } = useParams();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const isDatesPath = pathname.endsWith('/dates');
  const trekkingCardsRef = useRef(null);

  // Derive selected trek from the URL slug, only if not viewing dates
  const selectedTrek = (slug && !isDatesPath) ? (themes.find((t) => t.slug === slug) || null) : null;

  // When the URL has a slug on first load, open the matching trek
  useEffect(() => {
    // Reactively derived from parameters
  }, [slug, isDatesPath]);

  const openTrek = (trek) => {
    navigate(`/trekking/${trek.slug}`);
  };

  const closeTrek = () => {
    navigate('/trekking');
  };

  const handleOpenViewDates = (trek) => {
    navigate(`/trekking/${trek.slug}/dates`);
  };

  return (
    <div className="bg-white min-h-screen pb-16 md:pb-24">
      <SEOHead
        title={
          selectedTrek
            ? `${selectedTrek.title} (${selectedTrek.days}) — Itinerary & Dates | Colway Expedition`
            : 'Guided Himalayan Treks in Uttarakhand, Himachal, Kashmir & Nepal | Colway Expedition'
        }
        description={
          selectedTrek
            ? selectedTrek.description
            : 'Explore guided Himalayan treks with Colway Expedition—from beginner winter snow treks in Uttarakhand to dramatic high-pass crossovers in Himachal Pradesh, Kashmir, and Nepal.'
        }
        canonicalPath={selectedTrek ? `/trekking/${selectedTrek.slug}` : '/trekking'}
        schemas={[ORGANIZATION_SCHEMA]}
      />
      {/* Sticky Hero Background */}
      <HeroSection
        images={trekImages}
        title="Trekking"
        subtitle="Step into the wild and discover spectacular trails carved by nature. From snow-capped peaks to lush valleys, your adventure starts here."
      />

      {/* Main Content Area - Modernized Overlay - COMPACT SPACING */}
      <div className="relative z-20 max-w-[1360px] mx-auto px-4 sm:px-6 -mt-16 md:-mt-24">
        <div className="bg-white/90 backdrop-blur-md rounded-3xl md:rounded-[2.5rem] p-6 sm:p-8 md:p-12 shadow-2xl border border-gray-100 mb-10">
          <div className="max-w-4xl mx-auto text-center mb-10 md:mb-12">
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-black text-gray-900 mb-6 italic tracking-tighter">Epic Trails Await</h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full mb-6 md:mb-8"></div>
            <p className="text-base sm:text-xl text-gray-600 font-light leading-relaxed">
              Our trekking programs are designed to provide both challenge and serenity. Explore our carefully curated journeys across the Himalayas.
              <span className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs font-semibold not-italic">
                <span className="text-gray-400 uppercase tracking-wider mr-1">Pre-Trek Guides:</span>
                <Link to="/blog/complete-beginners-guide-to-himalayan-trekking" className="px-3.5 py-1.5 rounded-full bg-orange-50 text-[#c2540a] border border-orange-200 hover:bg-[#ff7a18] hover:text-white transition-colors">
                  Beginner&apos;s Guide
                </Link>
                <Link to="/blog/how-to-choose-the-right-trek-by-fitness-and-experience" className="px-3.5 py-1.5 rounded-full bg-blue-50 text-[#1a365d] border border-blue-200 hover:bg-[#1a365d] hover:text-white transition-colors">
                  Choose By Fitness
                </Link>
                <Link to="/blog/ultimate-himalayan-trekking-packing-checklist" className="px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-700 hover:text-white transition-colors">
                  Packing Checklist
                </Link>
                <Link to="/blog/understanding-altitude-sickness-and-mountain-safety" className="px-3.5 py-1.5 rounded-full bg-amber-50 text-amber-900 border border-amber-200 hover:bg-amber-700 hover:text-white transition-colors">
                  Altitude Safety
                </Link>
              </span>
            </p>
          </div>

          {/* Integrated 3-Column Grid - Balanced Layout */}
          <div className="bg-gray-50/50 rounded-[2rem] border border-dashed border-gray-200 overflow-hidden">
            <Trekking_cards
              items={themes}
              heading={
                <>
                  <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4 italic tracking-tighter">Choose Your Journey</h2>
                  <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full mb-8"></div>
                </>
              }
              ref={trekkingCardsRef}
              onOpenModal={openTrek}
            />
          </div>
        </div>
      </div>

      <TrekModal
        trek={selectedTrek}
        isOpen={!!selectedTrek}
        onClose={closeTrek}
        onViewDates={handleOpenViewDates}
      />
    </div>
  );
}

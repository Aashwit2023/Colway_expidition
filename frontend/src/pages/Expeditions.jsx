import React, { useRef, useMemo } from 'react';
import { Link, useParams, useNavigate, useLocation } from 'react-router-dom';
import SEOHead, { ORGANIZATION_SCHEMA } from '../components/SEOHead.jsx';
import HeroSection from '../components/HeroSection';
import Expedition_cards from '../components/Expedition_cards';
import ExpeditionModal from '../components/ExpeditionModal';
import { expeditions as staticExpeditions } from '../data/expeditions';
import useExpeditionsMedia from '../hooks/useExpeditionsMedia';

// Assets for Hero Slider
import { buildCloudinaryUrl, CLOUDINARY_ASSETS } from '../utils/cloudinary.js';

export default function Expeditions() {
  const { general, byExpedition } = useExpeditionsMedia();

  const generalUrls = useMemo(() => {
    if (!general || !general.length) return [];
    return general.map(p => p.optimizedUrl || p.url);
  }, [general]);

  const fallbackHeroImages = [
    buildCloudinaryUrl(CLOUDINARY_ASSETS.treks.trekking33, { width: 1920, quality: 'auto', format: 'auto' }),
    buildCloudinaryUrl(CLOUDINARY_ASSETS.treks.everest_base_camp, { width: 1920, quality: 'auto', format: 'auto' }),
    buildCloudinaryUrl(CLOUDINARY_ASSETS.banners.adventure, { width: 1920, quality: 'auto', format: 'auto' })
  ];

  const heroImages = generalUrls.length > 0 ? generalUrls.slice(0, 5) : fallbackHeroImages;

  // Enhance each expedition item with photos from its specific Cloudinary subfolder
  const expeditions = useMemo(() => {
    return staticExpeditions.map((item, idx) => {
      const slugKey = (item.slug || '').toLowerCase().trim();
      const titleKey = (item.title || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      
      // Match specific subfolder images for this expedition
      const matchedAssets = byExpedition[slugKey] || byExpedition[titleKey] || [];
      const specificUrls = matchedAssets.map(p => p.optimizedUrl || p.url);

      if (specificUrls.length > 0) {
        return {
          ...item,
          image: specificUrls[0],
          images: specificUrls // Strictly subfolder images only
        };
      }

      // If this expedition does not have a subfolder yet, keep its own original package images
      return item;
    });
  }, [byExpedition]);

  const { slug } = useParams();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const isDatesPath = pathname.endsWith('/dates');
  const cardsRef = useRef(null);

  // Derive selected expedition from the URL slug
  const selectedExpedition = (slug && !isDatesPath) ? (expeditions.find((e) => e.slug === slug) || null) : null;

  const openExpedition = (item) => {
    navigate(`/expeditions/${item.slug}`);
  };

  const closeExpedition = () => {
    navigate('/expeditions');
  };

  const handleOpenViewDates = (item) => {
    navigate(`/expeditions/${item.slug}/dates`);
  };

  return (
    <div className="bg-white min-h-screen pb-16 md:pb-24">
      <SEOHead
        title={
          selectedExpedition
            ? `${selectedExpedition.title} Expedition (${selectedExpedition.days}) | Colway Expedition`
            : '5000m, 6000m & 7000m Himalayan Peak Expeditions | Colway Expedition'
        }
        description={
          selectedExpedition
            ? selectedExpedition.description
            : 'Climb Friendship Peak (5,289m), Mt. Yunam (6,111m), Kang Yatse II (6,250m), Deo Tibba (6,001m), Hanuman Tibba (5,982m) and Mt. Nun (7,135m) with certified Colway Expedition guides.'
        }
        canonicalPath={selectedExpedition ? `/expeditions/${selectedExpedition.slug}` : '/expeditions'}
        schemas={[ORGANIZATION_SCHEMA]}
      />
      {/* Hero Section */}
      <HeroSection
        images={heroImages}
        title="High Altitude Expeditions"
        subtitle="Go beyond the trails. Discover the true spirit of alpine mountaineering. Challenge yourself on India's finest 5000m and 6000m peaks."
      />

      {/* Main Content Area - Modernized Light Overlay */}
      <div className="relative z-20 max-w-[1360px] mx-auto px-4 sm:px-6 -mt-16 md:-mt-24">
        <div className="bg-white/90 backdrop-blur-md rounded-3xl md:rounded-[2.5rem] p-6 sm:p-8 md:p-12 shadow-2xl border border-gray-100 mb-12">
          <div className="max-w-4xl mx-auto text-center mb-10 md:mb-12">
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-black text-gray-900 mb-6 italic tracking-tighter">Challenging the Horizons</h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full mb-6 md:mb-8"></div>
            <p className="text-base sm:text-xl text-gray-600 font-light leading-relaxed">
              Our high-altitude mountaineering program provides comprehensive training, logistics, and guidance. Stand atop the snow-covered pyramids of Pir Panjal and Lahaul under the wing of certified mountain guides.
              <span className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs font-semibold not-italic">
                <span className="text-gray-400 uppercase tracking-wider mr-1">Expedition Prep:</span>
                <Link to="/blog/how-to-prepare-physically-for-a-multi-day-trek" className="px-3.5 py-1.5 rounded-full bg-blue-50 text-[#1a365d] border border-blue-200 hover:bg-[#1a365d] hover:text-white transition-colors">
                  12-Week Conditioning Plan
                </Link>
                <Link to="/blog/understanding-altitude-sickness-and-mountain-safety" className="px-3.5 py-1.5 rounded-full bg-amber-50 text-amber-900 border border-amber-200 hover:bg-amber-700 hover:text-white transition-colors">
                  High-Altitude &amp; AMS Protocols
                </Link>
                <Link to="/blog/best-time-to-go-trekking-in-himalayas-seasonal-guide" className="px-3.5 py-1.5 rounded-full bg-orange-50 text-[#c2540a] border border-orange-200 hover:bg-[#ff7a18] hover:text-white transition-colors">
                  Himalayan Climbing Seasons
                </Link>
              </span>
            </p>
          </div>

          {/* Integrated 3-Column Grid */}
          <div className="bg-gray-50/50 rounded-[2rem] border border-dashed border-gray-200 overflow-hidden">
            <Expedition_cards
              items={expeditions}
              heading={
                <>
                  <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4 italic tracking-tighter">Choose Your Summit</h2>
                  <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full mb-8"></div>
                </>
              }
              ref={cardsRef}
              onOpenModal={openExpedition}
            />
          </div>
        </div>

        {/* Talk to Specialist - Styled to match the Trekking Page's Specialist Section */}
        <div className="mt-12 md:mt-16 p-8 sm:p-12 md:p-16 bg-gray-900 rounded-3xl md:rounded-[3rem] text-white flex flex-col lg:flex-row items-center gap-8 lg:gap-14 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl -mr-48 -mt-48"></div>
          
          <div className="flex-1 text-center lg:text-left relative z-10">
            <span className="text-gold font-bold tracking-[0.3em] uppercase text-xs mb-4 block">Adventure is Calling</span>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold mb-4 md:mb-6 italic tracking-tighter">Ready for the Climb?</h2>
            <p className="text-gray-450 text-base sm:text-lg md:text-xl leading-relaxed font-light max-w-2xl">
              Climbing expeditions require specialized training, endurance, and technical high-altitude gear. Our elite support teams guide you safely through every step of the journey.
            </p>
          </div>
          <div className="flex-none relative z-10">
            <button 
              onClick={() => navigate('/contact')}
              className="px-8 py-4 sm:px-12 sm:py-5 bg-gold text-blue-900 rounded-full font-black text-base sm:text-xl hover:bg-yellow-300 hover:scale-105 active:scale-95 transition-all shadow-[0_0_60px_rgba(255,215,0,0.3)] hover:shadow-[0_0_80px_rgba(255,215,0,0.5)]"
            >
              Talk to Specialist
            </button>
          </div>
        </div>
      </div>

      {/* Detail Modal Component */}
      <ExpeditionModal
        trek={selectedExpedition}
        isOpen={!!selectedExpedition}
        onClose={closeExpedition}
        onViewDates={handleOpenViewDates}
      />
      
      <style>{`
        .bg-gold { background-color: #ffd700; }
        .text-gold { color: #ffd700; }
        .text-gray-450 { color: #cbd5e1; }
      `}</style>
    </div>
  );
}

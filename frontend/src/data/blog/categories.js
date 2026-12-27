import { CLOUDINARY_ASSETS } from '../../utils/cloudinary.js';

/**
 * Verified editorial authorship & field review attributions.
 * Follows strict editorial integrity: uses verified team entities rather than manufactured personas.
 */
export const EDITORIAL_AUTHORS = {
  editorialDesk: {
    name: 'Colway Expedition Editorial Desk',
    role: 'Himalayan Trekking & Expedition Research',
    location: 'Model Town, Manali, Himachal Pradesh',
    bio: 'Field-informed trekking guides, route planners, and expedition writers documenting practical mountain knowledge across Himachal Pradesh, Uttarakhand, Ladakh, Kashmir, and Nepal.',
  },
};

export const EDITORIAL_REVIEWERS = {
  mountainOps: {
    name: 'Colway Mountain Operations Team',
    role: 'High-Altitude Logistics, Acclimatisation & Field Safety Review',
    credentialsNote:
      'Reviewed against Colway Expedition field operating protocols, Indian Mountaineering Foundation (IMF) expedition guidelines, and Wilderness Medical Society (WMS) altitude safety standards.',
  },
};

/**
 * Seven strategic content pillars (Categories A–G).
 */
export const BLOG_CATEGORIES = [
  {
    id: 'trekking-guides',
    code: 'A',
    name: 'Trekking Guides',
    shortName: 'Trekking Guides',
    description:
      'Foundational guides comparing route grades, terrain profiles, camp life, and progression pathways from beginner snow trails to high-pass crossovers.',
    badgeColor: 'bg-orange-50 text-[#c2540a] border-orange-200',
    accentHex: '#ff7a18',
  },
  {
    id: 'destination-guides',
    code: 'B',
    name: 'Destination Guides',
    shortName: 'Destinations & Seasons',
    description:
      'Region-specific route planning, seasonal weather windows, access logistics, and trail conditions across Uttarakhand, Himachal Pradesh, Ladakh, Kashmir, and Nepal.',
    badgeColor: 'bg-blue-50 text-[#1a365d] border-blue-200',
    accentHex: '#1a365d',
  },
  {
    id: 'trek-preparation-fitness',
    code: 'C',
    name: 'Trek Preparation & Fitness',
    shortName: 'Prep, Gear & Fitness',
    description:
      'Science-backed aerobic and eccentric leg conditioning, layering systems, footwear break-in protocols, and field-tested packing checklists.',
    badgeColor: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    accentHex: '#059669',
  },
  {
    id: 'mountain-safety-altitude',
    code: 'D',
    name: 'Trekking Safety & Mountain Awareness',
    shortName: 'Altitude & Safety',
    description:
      'Acclimatisation physiology, AMS/HAPE/HACE warning signs, turnaround discipline, weather risk management, and wilderness emergency principles.',
    badgeColor: 'bg-amber-50 text-amber-900 border-amber-200',
    accentHex: '#d97706',
  },
  {
    id: 'travel-planning',
    code: 'E',
    name: 'Travel Planning',
    shortName: 'Permits & Logistics',
    description:
      'Verified forest and national park permits, basecamp transport hubs, offloading logistics, budgeting clarity, and multi-day itinerary planning.',
    badgeColor: 'bg-indigo-50 text-indigo-900 border-indigo-200',
    accentHex: '#4338ca',
  },
  {
    id: 'responsible-sustainable-trekking',
    code: 'F',
    name: 'Responsible & Sustainable Trekking',
    shortName: 'Responsible Trekking',
    description:
      'Leave No Trace alpine practices, waste pack-out standards, water stewardship, and respectful engagement with Himalayan mountain villages.',
    badgeColor: 'bg-teal-50 text-teal-900 border-teal-200',
    accentHex: '#0d9488',
  },
  {
    id: 'trekking-experiences-stories',
    code: 'G',
    name: 'Trekking Experiences & Stories',
    shortName: 'Field Dispatches',
    description:
      'Authentic dispatches from basecamps, high passes, and local homestays capturing the lived rhythm of guided Himalayan expeditions.',
    badgeColor: 'bg-stone-100 text-stone-800 border-stone-300',
    accentHex: '#44403c',
  },
];

/**
 * Verified Destination Hubs served by Colway Expeditions.
 * Strictly mapped to existing packages in src/data/treks.js and src/data/expeditions.js.
 */
export const VERIFIED_DESTINATION_HUBS = [
  {
    id: 'uttarakhand',
    name: 'Uttarakhand (Garhwal Himalayas)',
    tagline: 'Winter snow summits, alpine bugyals & high glacier passes',
    bestWindows: 'Nov–Apr (Snow Treks) • May–Jun & Sep–Oct (High Passes)',
    gateways: 'Dehradun, Rishikesh, Kathgodam',
    image: CLOUDINARY_ASSETS.treks.kuari_pass,
    featuredPackages: [
      { title: 'Kedarkantha Winter Trek (12,500 ft)', to: '/trekking/kedarkantha-winter-trek' },
      { title: 'Brahmatal Snow Trek (12,250 ft)', to: '/trekking/brahmatal-snow-trek' },
      { title: 'Dayara Bugyal Winter Trek (12,057 ft)', to: '/trekking/dayara-bugyal-winter-trek' },
      { title: 'Kuari Pass Winter Trek (12,516 ft)', to: '/trekking/kuari-pass-winter-trek' },
      { title: 'Chopta–Tungnath–Chandrashila (4,000 m)', to: '/trekking/chopta-tungnath-chandrashila-trek' },
      { title: 'Gulabi Kantha Winter Trek (12,500 ft)', to: '/trekking/gulabi-kantha-winter-trek' },
      { title: 'Rupin Pass Trek (15,250 ft)', to: '/trekking/rupin-pass-trek' },
      { title: 'Bali Pass Trek (16,207 ft)', to: '/trekking/bali-pass-trek' },
    ],
  },
  {
    id: 'himachal-pradesh',
    name: 'Himachal Pradesh (Kullu, Parvati, Kinnaur & Lahaul)',
    tagline: 'Crossover passes & 5,000m–6,000m alpine peaks from our Manali home base',
    bestWindows: 'May–Jun & Sep–Oct (Passes & Peaks) • Jul–Sep (Lahaul & Spiti Crossovers)',
    gateways: 'Manali, Kasol, Shimla',
    image: CLOUDINARY_ASSETS.treks.friendship_peak,
    featuredPackages: [
      { title: 'Hampta Pass Trek (14,065 ft)', to: '/trekking/hampta-pass-trek' },
      { title: 'Sar Pass Trek (13,800 ft)', to: '/trekking/sar-pass-trek' },
      { title: 'Buran Ghati Trek (15,000 ft)', to: '/trekking/buran-ghati-trek' },
      { title: 'Pin Bhaba Pass Trek (16,105 ft)', to: '/trekking/pin-bhaba-pass-trek' },
      { title: 'Friendship Peak Expedition (5,289 m)', to: '/expeditions/friendship-peak' },
      { title: 'Mt. Yunam Expedition (6,111 m)', to: '/expeditions/yunam-peak' },
      { title: 'Hanuman Tibba Expedition (5,982 m)', to: '/expeditions/hanuman-tibba' },
      { title: 'Mt. Deo Tibba Expedition (6,001 m)', to: '/expeditions/deo-tibba' },
    ],
  },
  {
    id: 'ladakh',
    name: 'Ladakh & Zanskar',
    tagline: 'Trans-Himalayan rain-shadow 6,000m & 7,000m mountaineering objectives',
    bestWindows: 'July to September',
    gateways: 'Leh, Kargil',
    image: CLOUDINARY_ASSETS.banners.adventure,
    featuredPackages: [
      { title: 'Kang Yatse II Expedition (6,250 m)', to: '/expeditions/kang-yatse-2' },
      { title: 'Mt. Nun Expedition (7,135 m)', to: '/expeditions/mt-nun' },
    ],
  },
  {
    id: 'kashmir',
    name: 'Kashmir Valley',
    tagline: 'High-altitude glacial lakes and summer alpine meadows',
    bestWindows: 'July to September',
    gateways: 'Srinagar, Sonamarg',
    image: CLOUDINARY_ASSETS.banners.culture,
    featuredPackages: [
      { title: 'Kashmir Great Lakes Trek (13,750–14,500 ft)', to: '/trekking/kashmir-great-lakes-trek' },
    ],
  },
  {
    id: 'nepal',
    name: 'Nepal (Khumbu & Sacred Trans-Himalaya)',
    tagline: 'Classic teahouse expedition trails & high-altitude pilgrimage journeys',
    bestWindows: 'Apr–May & Sep–Nov (Khumbu) • May–Sep (Kailash Kora)',
    gateways: 'Kathmandu, Lukla',
    image: CLOUDINARY_ASSETS.treks.everest_base_camp,
    featuredPackages: [
      { title: 'Everest Base Camp Trek (5,364 m)', to: '/trekking/everest-base-camp-trek' },
      { title: 'Mount Kailash Kora (5,630 m Dolma La)', to: '/kailash-trek' },
    ],
  },
];

export function getCategoryById(id) {
  return BLOG_CATEGORIES.find((cat) => cat.id === id) || BLOG_CATEGORIES[0];
}

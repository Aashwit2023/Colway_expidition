import { CLOUDINARY_ASSETS } from '../../../utils/cloudinary.js';
import { EDITORIAL_AUTHORS, EDITORIAL_REVIEWERS } from '../categories.js';

export const packingChecklistArticle = {
  id: 'art-03',
  slug: 'ultimate-himalayan-trekking-packing-checklist',
  title: 'The Ultimate Himalayan Trekking Packing Checklist: Layering Systems, Gear Specs, and What to Rent vs. Buy',
  subtitle:
    'Pack light without cutting safety margins. A guide-tested gear blueprint covering clothing layers, high-ankle footwear, two-bag packing, camp sleep systems, first-aid kits, and seasonal adjustments.',
  excerpt:
    'Overpacking ruins your knees; underpacking risks hypothermia. Use our field-verified Himalayan packing checklist—with exact gear specifications, rent-vs-buy economics, and seasonal variations from winter Uttarakhand snow treks to Ladakh 6,000m climbs.',
  category: 'trek-preparation-fitness',
  secondaryCategories: ['travel-planning', 'trekking-guides'],
  regions: ['uttarakhand', 'himachal-pradesh', 'ladakh', 'kashmir', 'nepal'],
  featured: false,
  popular: true,
  difficultyTag: 'Essential Gear Blueprint',
  publishedAt: '2026-12-27',
  updatedAt: '2026-12-27',
  lastReviewedAt: '2026-12-27',
  readingTimeMinutes: 15,
  author: EDITORIAL_AUTHORS.editorialDesk,
  reviewer: EDITORIAL_REVIEWERS.mountainOps,
  coverImage: {
    asset: CLOUDINARY_ASSETS.treks.bali_pass,
    alt: 'High-altitude Himalayan campsite pitched near snow-dusted peaks showing expedition dome tents and alpine weather conditions',
    caption:
      'Every item in a mountain rucksack must earn its weight across sunny afternoon climbs, sudden sleet squalls, and sub-zero nights above 3,200 metres.',
  },
  seo: {
    primaryKeyword: 'trekking packing checklist',
    secondaryKeywords: [
      'things to carry for Himalayan trek',
      'winter trek packing list India',
      'trekking layering system guide',
      'what to rent vs buy for first trek',
    ],
    longTailKeywords: [
      'complete packing list for Kedarkantha Brahmatal and Hampta Pass',
      'how to layer clothes for -10 degree Himalayan winter trek',
      'best backpack size and trekking shoes for multi day trek in India',
      'personal medical kit checklist for high altitude trekking',
    ],
    semanticEntities: [
      'Colway Expedition',
      'Merino wool base layer',
      'down jacket -10C rating',
      'high-ankle waterproof trekking boots',
      'microspikes and gaiters',
      '50-60L rucksack',
      'UV 400 glacier sunglasses',
      'ORS hydration',
      'Leave No Trace hygiene',
    ],
    searchIntent: 'Informational & Pre-Departure Actionable Checklist',
    metaTitle: 'Ultimate Himalayan Trekking Packing Checklist (Gear Specs & List)',
    metaDescription:
      'Field-tested Himalayan trekking packing checklist: clothing layers, boot specs, 50-60L pack setup, sleep gear, first-aid kit, and seasonal gear tables.',
    canonicalPath: '/blog/ultimate-himalayan-trekking-packing-checklist',
  },
  quickAnswer: {
    question: 'What should you pack for a multi-day Himalayan trek without overloading your backpack?',
    summary:
      'Keep your loaded 50–60 L main rucksack between 8 and 10 kg by packing a modular four-layer clothing system (2–3 moisture-wicking synthetic/Merino tops, 2 thermal base sets, 1 fleece mid-layer, 1 -10°C down jacket, and 1 waterproof breathable outer shell), 2–3 quick-dry trekking trousers, broken-in high-ankle waterproof boots with 4–5 pairs of wool/synthetic socks, a 1 L insulated thermos plus 1 L reusable water bottle, a high-lumen LED headlamp, UV-400 sunglasses, SPF 50+ sun protection, and a compact personal medical and blister kit. On guided Colway treks, tents, high-altitude sleeping bags, foam mats, and snow microspikes/gaiters (where required) are provided centrally.',
    bulletPoints: [
      'Target pack weight: 8–10 kg for a self-carried 50–60 L rucksack; 4–5 kg for a 15–25 L daypack if offloading your main bag.',
      'Zero-cotton rule: Cotton absorbs sweat and accelerates heat loss; choose polyester, nylon, or Merino wool next to skin.',
      'Buy vs. Rent: Always buy and break in your own boots, socks, and base layers; rent heavy down jackets, poles, and rucksacks on Trek #1.',
      'Waterproofing inside-out: Line your pack interior with dry-bags in addition to an external rain cover.',
    ],
  },
  sections: [
    {
      id: 'essential-clothing-layering-system',
      heading: '1. Essential Clothing Layers: How the 4-Layer Mountain System Works',
      blocks: [
        {
          type: 'paragraph',
          text: 'New trekkers often pack five thick sweaters and still shiver on summit morning—because warmth at altitude is not about fabric thickness; it is about **managing moisture while trapping dead air and blocking wind**. While climbing uphill from Lohajung toward Bekaltal on the [Brahmatal Snow Trek](/trekking/brahmatal-snow-trek), your body generates intense heat. If sweat soaks into a cotton shirt, water conducts body heat away roughly **25 times faster than dry air** the moment you stop on a breezy saddle.',
        },
        {
          type: 'table',
          caption: 'The 4-Layer Himalayan Clothing Architecture',
          headers: ['Layer', 'Primary Job', 'Recommended Material & Specs', 'When You Wear It'],
          rows: [
            [
              '**1. Base Layer** (Next to Skin)',
              'Wicks sweat off skin so you never chill during rest stops',
              '100% polyester quick-dry tees for daytime hiking + 2 pairs synthetic or Merino wool thermals (top & bottom)',
              'Quick-dry tee all day; dry dedicated thermal set worn from 4:30 PM camp arrival through sleep and pre-dawn summit push',
            ],
            [
              '**2. Active Mid-Layer**',
              'Breathable warmth during cool movement',
              '200–300 GSM full-zip fleece jacket or grid-fleece pullover (avoid heavy cotton hoodies)',
              'Early morning starts (07:30–09:30 AM), shaded forest climbs, and summit ascents',
            ],
            [
              '**3. Static Insulation**',
              'High-loft warmth during camp evenings & sub-zero summit pushes',
              'Hooded down or high-loft synthetic padded jacket rated **-10°C** (winter treks) or **-15°C to -20°C** (5,000m–6,000m expeditions)',
              'Immediately upon reaching camp (before body cools down) and during 3:00 AM summit ridges',
            ],
            [
              '**4. Outer Shell**',
              'Blocks windchill, rain, sleet, and wet snow',
              'Seam-sealed waterproof/windproof breathable shell jacket (10,000 mm+ hydrostatic head) + rain poncho during monsoon/summer crossovers',
              'Exposed ridge winds, afternoon snowfall, or rain showers on routes like [Hampta Pass](/trekking/hampta-pass-trek)',
            ],
          ],
        },
        {
          type: 'paragraph',
          text: 'For your lower body, pack **2 to 3 pairs of articulated quick-dry nylon/elastane trekking pants** (never denim jeans, which chafe, stiffen in cold, and take two days to dry) plus **one waterproof wind-pant or rain trouser** for wet pass crossings. Protect extremities with a **two-glove system** (thin fleece liner gloves for camera/pole dexterity inside waterproof insulated outer gloves), a **warm woollen beanie**, a **sun cap with neck coverage**, and a **multifunctional neck buff** to warm dry cold air before you inhale it.',
        },
      ],
    },
    {
      id: 'trekking-footwear-and-foot-care',
      heading: '2. Trekking Footwear, Socks, and Traction Gear',
      blocks: [
        {
          type: 'paragraph',
          text: 'Your boots carry every kilogram of your body and pack across 30,000 to 60,000 uneven steps on a single trek. Running shoes fail in the Himalayas for three reasons: mesh uppers soak immediately in morning frost or stream splashes, soft EVA midsoles twist sideways on loose moraine rocks, and shallow tread patterns skate dangerously on packed snow or wet tree roots.',
        },
        {
          type: 'bullets',
          items: [
            '**Ankle Support & Waterproofing:** Choose mid-to-high-ankle waterproof trekking boots with a gusseted tongue (which stops snow and scree entering around the laces) and 4–5 mm multi-directional rubber lugs.',
            '**Half-Size Toe-Box Rule:** Feet swell by afternoon and need room on steep descents. Fit boots wearing thick trekking socks: when your heel is locked snugly at the back, your toes should have roughly a thumb-width (1 cm) buffer so toenails never slam the front toe cap descending from [Kedarkantha](/trekking/kedarkantha-winter-trek) or [Rupin Pass](/trekking/rupin-pass-trek).',
            '**The 3-Week Break-In Rule:** Wear new boots on local walks, park trails, and office stairs for 25–30 km before your trip so the ankle collar softens to your bone contours.',
            '**Sock Strategy:** Pack **4–5 pairs of synthetic or Merino-blend cushioned trekking socks** for walking days plus **1–2 thick woollen socks kept bone-dry inside a zip-lock bag exclusively for sleeping**.',
            '**Camp Sandals / Lightweight Floaters:** Carry one ultralight pair of sandals or crocs so your feet can air out comfortably around camp in the afternoon (worn over dry socks).',
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'What About Microspikes, Gaiters, and Technical Mountaineering Boots?',
          content:
            'On Colway winter snow treks (Kedarkantha, Brahmatal, Chopta–Chandrashila, Gulabi Kantha, Kuari Pass), slip-on snow microspikes and ankle gaiters are provided by our mountain team when snow conditions require them. On technical peak expeditions such as Friendship Peak (5,289 m), Mt. Yunam (6,111 m), Kang Yatse II (6,250 m), Deo Tibba (6,001 m), and Mt. Nun (7,135 m), high-altitude snow/double boots, technical crampons, ice axes, harnesses, and helmets are included in your expedition safety kit (note: extreme 7,000m triple boots on Mt. Nun remain personal/specialized gear—verify sizing during briefing).',
        },
      ],
    },
    {
      id: 'backpack-selection-and-packing-architecture',
      heading: '3. Backpack Selection: Main Rucksack vs. Trail Daypack',
      blocks: [
        {
          type: 'paragraph',
          text: 'A well-fitted **50-to-60-litre internal-frame trekking backpack** with a padded hip belt transfers **70% to 80% of pack weight onto your pelvis** rather than hanging painfully off your trapezius muscles. Before walking out of basecamp, loosen all straps, buckle the hip belt squarely over your iliac crest (hip bones, not your stomach), tighten shoulder straps snug, and pull load-lifter straps to a 45-degree angle.',
        },
        {
          type: 'bullets',
          items: [
            '**How to Zone Your Rucksack:** Place soft bulky items (spare camp clothes) at the bottom; heavy dense items (extra food, power bank, toiletry kit) upright against your mid-spine; and rapid-access items (rain shell, headlamp, sunscreen, first-aid pouch, snacks) in the top lid.',
            '**The Daypack Rule (15–25 L):** Even if you carry your main pack between camps, bring a foldable 15–20 L summit daypack for pre-dawn summit pushes from basecamp. If you choose optional mule/porter offloading—or trek on [Everest Base Camp](/trekking/everest-base-camp-trek) where porters carry a 60–70 L duffel up to 12 kg—you *must* carry your own 20–30 L daypack containing your 2 litres of water, rain layer, warm fleece/down, headlamp, personal medications, and camera.',
            '**Double Waterproofing:** External backpack rain covers leave the back harness panel exposed to rain and mud. Always compartmentalise clothes inside 3–4 colour-coded dry-bags or heavy-duty reusable liner bags.',
          ],
        },
      ],
    },
    {
      id: 'sleeping-equipment-and-camp-comfort',
      heading: '4. Sleeping Equipment: What Is Provided vs. What Boosts Warmth',
      blocks: [
        {
          type: 'paragraph',
          text: 'One of the most frequent pre-booking questions is whether trekkers need to buy a sleeping bag. Here is the verified breakdown across Colway Expedition trip categories:',
        },
        {
          type: 'bullets',
          items: [
            '**Indian Himalayan Camping Treks:** High-altitude dome tents (triple sharing), **-10°C rated sleeping bags**, and insulated closed-cell foam mattresses are **included** on all Colway camping treks.',
            '**5,000m–7,000m Peak Expeditions:** Extreme sub-zero sleeping bags (**-15°C to -30°C rated** depending on peak elevation) and dual-layer insulated mats are **included**.',
            '**Everest Base Camp (Teahouse Lodges):** Teahouses provide beds and blankets, while personal sleeping bags (-15°C rated) are recommended for high Khumbu villages above 4,400 m (available to carry or rent in Kathmandu).',
            '**Smart Personal Upgrade:** Carrying a lightweight **fleece or silk/microfiber sleeping bag liner (200–350 g)** adds 3°C–5°C of extra warmth and gives you a fresh personal washable sheet inside shared expedition sleeping bags.',
          ],
        },
      ],
    },
    {
      id: 'hydration-nutrition-hygiene-and-first-aid',
      heading: '5. Hydration, Trail Nutrition, Hygiene, First Aid & Navigation',
      blocks: [
        {
          type: 'subheading',
          id: 'water-and-nutrition-gear',
          text: 'Water, Hydration & Trail Energy',
        },
        {
          type: 'paragraph',
          text: 'Carry **one 1-litre vacuum-insulated stainless steel thermos** (vital on winter summit mornings and 5,000m+ camps when standard plastic bottles freeze solid within an hour) plus **one 1-litre BPA-free wide-mouth reusable bottle** (such as Nalgene, which can double as a tent hot-water bottle inside a woollen sock at night). Leave hydration bladders with exposed rubber hoses at home on sub-zero winter treks—the drinking tube freezes immediately on summit ridges. Pack 6–8 ORS electrolyte packets, mixed nuts, dates, dark chocolate, or energy bars, plus a lightweight steel tiffin box and spoon if you prefer carrying trail lunches neatly.',
        },
        {
          type: 'subheading',
          id: 'personal-hygiene-and-lnt',
          text: 'Personal Hygiene & Zero-Waste Toilet Kit',
        },
        {
          type: 'paragraph',
          text: 'Pack a quick-dry microfiber hand towel, travel toothbrush/paste, SPF 50+ broad-spectrum sunscreen, **SPF 30+ UV lip balm** (high-altitude wind cracks lips severely), cold cream/moisturiser, alcohol hand sanitiser, unperfumed toilet paper roll (core removed inside a zip-lock bag), and **dedicated opaque zip-lock waste bags** to carry every used wet wipe, wrapper, or menstrual hygiene product back down to town disposal.',
        },
        {
          type: 'subheading',
          id: 'first-aid-and-electronics',
          text: 'Personal First-Aid Kit, Headlamp & Documents',
        },
        {
          type: 'paragraph',
          text: 'While every Colway Trek Leader carries a comprehensive group wilderness medical kit, emergency oxygen cylinder, and pulse oximeter, every trekker must carry a **personal pouch** with their own physician-reviewed medications: blister prevention tape (leukotape or hydrocolloid plasters), antiseptic ointment, crepe elastic bandage for ankle/knee support, paracetamol, antacid, anti-diarrhoeal/ORS, any regular prescription medicines (inhalers, thyroid, blood pressure), and altitude prophylaxis (such as Acetazolamide/Diamox *only if discussed with and prescribed by your doctor*, checking for sulfa allergies).',
        },
        {
          type: 'paragraph',
          text: 'For navigation and communication, a **hands-free LED headlamp (200–350+ lumens) with fresh spare batteries** is mandatory—handheld phone torches leave you unable to use trekking poles on 3:30 AM snow climbs. Add a **10,000–20,000 mAh power bank**, charging cables, offline route map downloaded on your phone, an emergency whistle on your sternum strap, and a waterproof document sleeve holding your **Original Government Photo ID + 2–3 photocopies + signed Medical Fitness Certificate** (plus valid Passport, visa photos, and helicopter-evacuation insurance policy for Nepal EBC or IMF peak climbs).',
        },
      ],
    },
    {
      id: 'seasonal-and-rent-vs-buy-matrix',
      heading: '6. Seasonal Adjustments & Rent vs. Buy Decision Table',
      blocks: [
        {
          type: 'table',
          caption: 'Seasonal Gear Adjustments Across Colway Himalayan Regions',
          headers: [
            'Season & Region',
            'Representative Colway Routes',
            'Critical Extra Gear Priorities',
          ],
          rows: [
            [
              '**Winter Snow (Dec–Mar)** — Uttarakhand',
              '[Kedarkantha](/trekking/kedarkantha-winter-trek), [Brahmatal](/trekking/brahmatal-snow-trek), [Dayara Bugyal](/trekking/dayara-bugyal-winter-trek), [Kuari Pass](/trekking/kuari-pass-winter-trek)',
              '-10°C/-15°C down jacket, 1L insulated thermos flask, 2 pairs thermal inners, waterproof outer gloves + fleece liners, UV-400 wrap sunglasses, balaclava.',
            ],
            [
              '**Pre-Monsoon / Autumn Passes (May–Jun & Sep–Oct)** — Himachal & Uttarakhand',
              '[Buran Ghati](/trekking/buran-ghati-trek), [Rupin Pass](/trekking/rupin-pass-trek), [Bali Pass](/trekking/bali-pass-trek), [Sar Pass](/trekking/sar-pass-trek)',
              'Sturdy trekking poles with snow baskets, ankle gaiters for soft spring snow bridges, high-wind hardshell jacket, blister leukotape for 10-hr pass days.',
            ],
            [
              '**Summer / Monsoon Crossovers (Jul–Sep)** — Himachal & Kashmir',
              '[Hampta Pass](/trekking/hampta-pass-trek), [Kashmir Great Lakes](/trekking/kashmir-great-lakes-trek), [Pin Bhaba Pass](/trekking/pin-bhaba-pass-trek)',
              'Full-coverage trekker rain poncho (covering you + backpack), extra dry-bags, 3 quick-dry synthetic tees, camp sandals for icy stream crossings, anti-chafe balm.',
            ],
            [
              '**High-Altitude Cold Desert & 6,000m Peaks (Jul–Sep / Oct)** — Lahaul, Pir Panjal & Ladakh',
              '[Friendship Peak](/expeditions/friendship-peak), [Mt. Yunam](/expeditions/yunam-peak), [Kang Yatse II](/expeditions/kang-yatse-2), [Mt. Deo Tibba](/expeditions/deo-tibba)',
              'Category 3/4 polarized glacier glasses with side shields, zinc UV nose/lip block, -20°C heavy down parka, Gore-Tex shell trousers, 20,000 mAh power bank.',
            ],
          ],
        },
        {
          type: 'table',
          caption: 'Smart First-Timer Economics: What to Buy vs. What to Rent',
          headers: ['Gear Item', 'Verdict for Trek #1', 'Why Mountain Guides Recommend This'],
          rows: [
            [
              'High-Ankle Waterproof Trekking Boots',
              '**BUY (3+ weeks early)**',
              'Footbeds mold to the previous wearer; un-molded rental boots are the #1 cause of debilitating heel blisters.',
            ],
            [
              'Merino/Synthetic Socks & Thermal Base Layers',
              '**BUY**',
              'Intimate skin-contact hygiene layers you will reuse on every cold-weather trip for years.',
            ],
            [
              'UV-400 Polarized Sunglasses & LED Headlamp',
              '**BUY**',
              'Inexpensive, compact safety essentials critical for eye protection and pre-dawn trail footing.',
            ],
            [
              '50–60L Internal-Frame Rucksack',
              '**RENT (or Buy if trekking 2x/yr)**',
              'Easy to rent locally in Dehradun/Manali; just inspect hip-belt buckles and shoulder stitching at pickup.',
            ],
            [
              '-10°C / -15°C Heavy Down Jacket & Trekking Poles',
              '**RENT on Trek #1**',
              'Saves ₹6,000–₹12,000 upfront until you know whether winter trekking becomes an annual habit.',
            ],
          ],
        },
      ],
    },
    {
      id: 'interactive-master-packing-checklist',
      heading: '7. Interactive Master Himalayan Packing Checklist',
      blocks: [
        {
          type: 'paragraph',
          text: 'Lay everything out on your bedroom floor 48 hours before leaving home and tick each item ONLY as it goes into a dry-bag inside your rucksack.',
        },
        {
          type: 'checklist',
          id: 'master-himalayan-packing-list',
          title: 'Complete Himalayan Trekker Packing Checklist',
          description: 'Saved locally in your browser—use while packing and repacking at basecamp.',
          groups: [
            {
              groupTitle: '1. Clothing & Extremities',
              items: [
                { id: 'pk-tees', label: '3 Quick-dry synthetic / Merino trekking t-shirts (zero cotton)' },
                { id: 'pk-therm', label: '2 Pairs thermal base layers (top & bottom — keep 1 set strictly dry for sleep)' },
                { id: 'pk-fleece', label: '1 Warm fleece mid-layer jacket' },
                { id: 'pk-down', label: '1 Hooded padded / down jacket (-10°C rated; -15°C/-20°C for winter/5000m+)' },
                { id: 'pk-shell', label: '1 Waterproof & windproof outer shell jacket + rain poncho (summer/monsoon)' },
                { id: 'pk-pants', label: '2–3 Quick-dry trekking trousers' },
                { id: 'pk-head', label: '1 Warm woollen beanie + 1 sun cap + 1 neck buff/balaclava' },
                { id: 'pk-gloves', label: '1 Pair waterproof insulated outer gloves + 1 pair thin fleece inner liners' },
                { id: 'pk-socks', label: '4–5 Pairs cushioned trekking socks + 1–2 thick woollen sleeping-only socks' },
              ],
            },
            {
              groupTitle: '2. Footwear, Packs & Trail Hardware',
              items: [
                { id: 'pk-boots', label: 'Broken-in high-ankle waterproof trekking boots' },
                { id: 'pk-sandals', label: '1 Pair lightweight camp sandals / crocs' },
                { id: 'pk-pack', label: '50–60L Rucksack with rain cover + 3–4 internal waterproof dry-bags' },
                { id: 'pk-daypack', label: '15–25L Daypack (mandatory for summit pushes or if offloading main bag)' },
                { id: 'pk-poles', label: '1 Pair adjustable trekking poles with rubber tips & snow baskets' },
                { id: 'pk-lamp', label: 'LED Headlamp (200+ lumens) + extra spare batteries' },
                { id: 'pk-glasses', label: 'UV-400 dark-tint wrap sunglasses (Cat 3/4 for snow & 5000m+ peaks)' },
              ],
            },
            {
              groupTitle: '3. Hydration, Medical, Hygiene & Mandatory Documents',
              items: [
                { id: 'pk-water', label: '1L Insulated thermos flask + 1L reusable BPA-free water bottle' },
                { id: 'pk-snacks', label: '6–8 ORS sachets + trail nuts, dates, or energy bars' },
                { id: 'pk-sun', label: 'Sunscreen SPF 50+, UV lip balm, cold cream, microfiber towel & sanitiser' },
                { id: 'pk-toilet', label: 'Coreless toilet paper roll + opaque zip-lock pack-out waste pouches' },
                { id: 'pk-medkit', label: 'Personal medical & blister kit (leukotape, band-aids, antiseptic, crepe bandage, prescribed meds)' },
                { id: 'pk-power', label: '10,000–20,000 mAh Power bank + cables kept in insulated pouch' },
                { id: 'pk-id', label: 'Original Gov Photo ID + 3 photocopies + signed Doctor Medical Fitness Certificate + ATM cash' },
              ],
            },
          ],
        },
        {
          type: 'packageEmbed',
          title: 'Put Your Packing System to the Test',
          subtitle: 'Every Colway trek page includes a route-specific Carry List tailored to its exact altitude and season.',
          slugs: ['kedarkantha-winter-trek', 'brahmatal-snow-trek', 'everest-base-camp-trek'],
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'Are Decathlon Quechua / Forclaz trekking shoes and jackets sufficient for beginner Himalayan treks?',
      answer:
        'Yes—provided you choose models rated for mountain trekking rather than flat park walking. Look for waterproof mid/high-ankle boots (such as MH100/MH500 or Trek 100 equivalents from reputable outdoor brands like Forclaz, Columbia, Salomon, or Salewa) and a padded down/synthetic jacket explicitly comfort-rated to -5°C / -10°C when layered over a fleece and thermal.',
    },
    {
      question: 'Can I wear prescription spectacles under snow sunglasses?',
      answer:
        'Yes. You can either order prescription UV-400 polarized lenses in a wrap-around frame, wear contact lenses (carry sterile saline drops and keep lens solution inside your sleeping bag overnight so it does not freeze), or use fit-over OTG ("Over-The-Glasses") UV-400 snow goggles.',
    },
    {
      question: 'How much should my fully packed backpack weigh?',
      answer:
        'For a 5-to-8-day guided camping trek where tents, sleeping bags, food, and kitchen gear are carried centrally by the expedition crew, your personal 50–60 L rucksack should weigh between 8 kg and 10 kg (never more than 15% of your body weight).',
    },
    {
      question: 'Why are disposable plastic water bottles discouraged on Himalayan trails?',
      answer:
        'Remote mountain villages have zero industrial recycling infrastructure, and thin disposable bottles crack in sub-zero cold. Carrying two durable 1-litre reusable bottles and refilling with boiled, treated camp water eliminates dozens of plastic bottles per trekker.',
    },
  ],
  references: [
    {
      title: 'UIAA Medical Commission Paper: Prevention and Management of Hypothermia and Frostbite in Mountains',
      publisher: 'International Climbing and Mountaineering Federation (UIAA)',
      url: 'https://www.theuiaa.org/mountain-medicine/',
      note: 'Technical principles on moisture management, windproofing, and extremity protection in cold alpine climates.',
    },
    {
      title: 'Leave No Trace — Dispose of Waste Properly in Alpine Environments',
      publisher: 'Leave No Trace Center for Outdoor Ethics',
      url: 'https://lnt.org/why/7-principles/dispose-of-waste-properly/',
      note: 'Best practices for packing out non-biodegradable hygiene products and protecting high-altitude watersheds.',
    },
  ],
  relatedPackageSlugs: [
    'kedarkantha-winter-trek',
    'brahmatal-snow-trek',
    'hampta-pass-trek',
    'bali-pass-trek',
    'everest-base-camp-trek',
    'friendship-peak',
  ],
  relatedArticleSlugs: [
    'complete-beginners-guide-to-himalayan-trekking',
    'how-to-prepare-physically-for-a-multi-day-trek',
    'best-time-to-go-trekking-in-himalayas-seasonal-guide',
  ],
  cta: {
    heading: 'Questions About Gear Specs or Local Rentals in Manali & Dehradun?',
    body: 'Reach out to our expedition support desk before buying expensive equipment. We are happy to review your gear list for your exact trek and travel month.',
    primaryLabel: 'Ask Our Gear & Route Team',
    primaryTo: '/contact',
    secondaryLabel: 'Browse Guided Himalayan Treks',
    secondaryTo: '/trekking',
  },
};

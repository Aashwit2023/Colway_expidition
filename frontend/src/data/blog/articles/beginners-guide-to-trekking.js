import { CLOUDINARY_ASSETS } from '../../../utils/cloudinary.js';
import { EDITORIAL_AUTHORS, EDITORIAL_REVIEWERS } from '../categories.js';

export const beginnersGuideArticle = {
  id: 'art-01',
  slug: 'complete-beginners-guide-to-himalayan-trekking',
  title: 'The Complete Beginner’s Guide to Himalayan Trekking: How to Plan, Prepare, and Succeed on Your First Trail',
  subtitle:
    'Everything first-time trekkers need to know before stepping onto a multi-day Himalayan trail—from choosing an altitude-safe route and layering clothing to daily camp routines and avoiding common Day 1 mistakes.',
  excerpt:
    'Planning your first multi-day trek in the Himalayas? Learn how to choose a beginner-appropriate route below 4,200 metres, build trail endurance, pack the three-layer clothing system, and navigate camp life with confidence.',
  category: 'trekking-guides',
  secondaryCategories: ['trek-preparation-fitness', 'travel-planning'],
  regions: ['uttarakhand', 'himachal-pradesh'],
  featured: true,
  popular: true,
  difficultyTag: 'First-Time Trekkers',
  publishedAt: '2026-12-27',
  updatedAt: '2026-12-27',
  lastReviewedAt: '2026-12-27',
  readingTimeMinutes: 14,
  author: EDITORIAL_AUTHORS.editorialDesk,
  reviewer: EDITORIAL_REVIEWERS.mountainOps,
  coverImage: {
    asset: CLOUDINARY_ASSETS.treks.trekking1,
    alt: 'Guided group of beginner trekkers walking in single file along a pine-lined Himalayan snow ridge in sunny winter weather',
    caption:
      'Gradual forest approaches below the treeline help first-time trekkers adapt smoothly before emerging onto open alpine ridges above 3,000 metres.',
  },
  seo: {
    primaryKeyword: 'beginner guide to trekking in Himalayas',
    secondaryKeywords: [
      'trekking for beginners India',
      'first Himalayan trek preparation',
      'best beginner treks in Uttarakhand and Himachal',
      'what to expect on a guided trek',
    ],
    longTailKeywords: [
      'how to prepare for first multi day trek in India',
      'which Himalayan trek is best for first timers',
      'daily routine on a guided Himalayan camping trek',
      'common mistakes beginners make on Kedarkantha and Hampta Pass',
    ],
    semanticEntities: [
      'Colway Expedition',
      'Garhwal Himalayas',
      'Kullu and Parvati Valley',
      'Kedarkantha Winter Trek',
      'Dayara Bugyal',
      'Chopta Chandrashila',
      'Hampta Pass',
      'acclimatisation',
      'three-layer clothing system',
      'Govind Wildlife Sanctuary',
    ],
    searchIntent: 'Informational (Early-to-Mid Funnel Research & First-Trek Selection)',
    metaTitle: 'Complete Beginner’s Guide to Himalayan Trekking (2027 Field Guide)',
    metaDescription:
      'A practical field guide for first-time Himalayan trekkers: compare beginner routes, fitness benchmarks, layering gear, camp routines, and pre-trek checklists.',
    canonicalPath: '/blog/complete-beginners-guide-to-himalayan-trekking',
  },
  quickAnswer: {
    question: 'What is the smartest way to start trekking in the Himalayas as a complete beginner?',
    summary:
      'Choose a 4-to-6-day guided trek whose sleeping campsites stay below 3,500 metres and whose highest point remains between 3,600 and 4,200 metres—such as Dayara Bugyal (3,675 m), Kedarkantha (3,810 m), Kuari Pass (3,815 m), Chopta–Chandrashila (4,000 m), or Hampta Pass (4,287 m). Begin cardiovascular and stair-descent training 6 weeks before departure, break in ankle-high waterproof trekking boots at least 3 weeks early, dress in synthetic or wool layers rather than cotton, and maintain slow conversational pacing with 3–4 litres of daily hydration.',
    bulletPoints: [
      'Ideal first-trek ceiling: 4–6 days, 20–33 km total distance, max altitude under ~4,200 m (13,800 ft).',
      'Preparation window: 6 weeks of progressive brisk walking, incline climbing, and leg-strength work.',
      'Non-negotiable gear: Broken-in high-ankle trekking shoes, moisture-wicking base layers, and sun/cold protection.',
      'Guided support advantage: Tents, -10°C sleeping bags, forest permits, hot meals, pulse oximetry, and emergency oxygen are managed by the expedition crew.',
    ],
  },
  sections: [
    {
      id: 'what-himalayan-trekking-actually-means',
      heading: '1. Understanding Himalayan Trekking: Why It Differs From a Weekend Hike',
      blocks: [
        {
          type: 'paragraph',
          text: 'Many first-time visitors confuse hill-station walking or single-day forest trails with Himalayan trekking. On a day hike near a roadhead, you walk for three hours with a water bottle and return to a heated hotel room, mobile connectivity, and hot showers the same evening. Multi-day Himalayan trekking operates by an entirely different set of rules.',
        },
        {
          type: 'paragraph',
          text: 'Once you leave a base village such as **Sankri** (1,950 m), **Raithal** (2,250 m), **Joshimath** (2,050 m), or **Jobra** outside Manali, paved roads disappear. For the next four to six days, you move entirely on foot across forest singletrack, rocky river moraines, high alpine meadows (*bugyals* in Uttarakhand, *thaches* in Himachal Pradesh), and seasonal snowfields. Nights are spent in high-altitude dome tents pitched at remote clearings where temperatures routinely swing by 20°C between sunny midday marches and sub-zero starry nights.',
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'You Do Not Need Athlete Genetics—You Need Consistency',
          content:
            'Trekking is an endurance rhythm, not a sprint. First-timers aged 12 to 65 complete beginner Himalayan routes every season when they respect three fundamentals: choosing an appropriate first route, training their legs for consecutive days on uneven slopes, and pacing slowly enough to talk in full sentences while climbing.',
        },
      ],
    },
    {
      id: 'selecting-your-first-trek',
      heading: '2. How to Select Your First Himalayan Trek (Without Falling for Instagram Traps)',
      blocks: [
        {
          type: 'paragraph',
          text: 'The single most common booking mistake we see at our Manali advisory desk is choosing a route solely from dramatic reel footage without checking its **sleeping-altitude jumps**, **pass-day duration**, or **terrain exposure**. A knife-edge glaciated pass like [Bali Pass Trek](/trekking/bali-pass-trek) (16,207 ft) or a technical rappelling crossover like [Buran Ghati Trek](/trekking/buran-ghati-trek) (15,000 ft) looks irresistible online, yet jumping straight into 10-hour high-pass days without prior camp experience turns adventure into survival.',
        },
        {
          type: 'paragraph',
          text: 'A true beginner-friendly Himalayan trek shares four structural traits: **4 to 6 days total itinerary**, **daily walking distances of 4 to 8 kilometres**, **gradual forest approaches on Days 1 and 2** that give your body 48 hours below 3,200 metres to adjust, and **well-established evacuation paths** back to the base village if weather turns.',
        },
        {
          type: 'table',
          caption: 'Verified Colway Expedition Beginner-Friendly Treks Compared',
          headers: [
            'Trek Route & Region',
            'Duration & Distance',
            'Max Altitude',
            'Best Season',
            'Terrain Character & Who It Suits Best',
          ],
          rows: [
            [
              '[Chopta–Tungnath–Chandrashila](/trekking/chopta-tungnath-chandrashila-trek) (Uttarakhand)',
              '4 Days / 20 km',
              '4,000 m (13,123 ft)',
              'Nov–Apr (Snow) / Year-round',
              'Shortest schedule; sacred Deoriatal lake, historic Tungnath temple trail, and 360° summit sunrise. Ideal for time-constrained beginners and families.',
            ],
            [
              '[Dayara Bugyal Winter Trek](/trekking/dayara-bugyal-winter-trek) (Uttarakhand)',
              '5 Days / 22 km',
              '3,675 m (12,057 ft)',
              'Nov to April',
              'Wide, rolling alpine snow meadows above Raithal with gentle gradients and close Bandarpoonch views. Lowest maximum altitude among winter classics.',
            ],
            [
              '[Kedarkantha Winter Trek](/trekking/kedarkantha-winter-trek) (Uttarakhand)',
              '5 Days / 20 km',
              '3,810 m (12,500 ft)',
              'Oct to April',
              'Classic pine-forest camps, frozen Juda Ka Talab, and a true pre-dawn snow-ridge summit push. Requires good windproofing and leg stamina on Day 4.',
            ],
            [
              '[Gulabi Kantha Winter Trek](/trekking/gulabi-kantha-winter-trek) (Uttarakhand)',
              '5 Days / 22 km',
              '3,810 m (12,500 ft)',
              'Nov to April',
              'Secluded Yamuna Valley snow ridge starting from Hanuman Chatti. Comparable difficulty to Kedarkantha with far quieter campsites.',
            ],
            [
              '[Kuari Pass Winter Trek](/trekking/kuari-pass-winter-trek) (Uttarakhand)',
              '6 Days / 33 km',
              '3,815 m (12,516 ft)',
              'Nov to April',
              'Historic Lord Curzon Trail through oak-rhododendron forests and Gorson Bugyal facing Mt. Nanda Devi (7,816 m). Great for beginners wanting an extra camp night.',
            ],
            [
              '[Sar Pass Trek](/trekking/sar-pass-trek) (Himachal Pradesh)',
              '5 Days / 25 km',
              '4,200 m (13,800 ft)',
              'May to October',
              'Parvati Valley pine woods, Min Thach meadows, and an energetic pass day from Nagaru. Best for active young trekkers in late spring or early summer.',
            ],
            [
              '[Hampta Pass Trek](/trekking/hampta-pass-trek) (Himachal Pradesh)',
              '5 Days / 28 km',
              '4,287 m (14,065 ft)',
              'June to October',
              'Dramatic crossover from lush Kullu Valley into arid Lahaul-Spiti near Chandratal. Ideal summer debut for fit beginners.',
            ],
          ],
        },
        {
          type: 'packageEmbed',
          title: 'Recommended First Himalayan Treks',
          subtitle:
            'Explore verified itineraries, fixed departure dates, and inclusions for our top entry-level routes.',
          slugs: [
            'dayara-bugyal-winter-trek',
            'kedarkantha-winter-trek',
            'hampta-pass-trek',
          ],
        },
      ],
    },
    {
      id: 'understanding-difficulty-levels',
      heading: '3. Understanding Trekking Difficulty Levels Before You Book',
      blocks: [
        {
          type: 'paragraph',
          text: 'Every Himalayan operator assigns grades such as *Easy-Moderate*, *Moderate*, *Moderate-Difficult*, and *Difficult*. For a newcomer, those words can sound vague. Even an **Easy-Moderate** Himalayan trail still requires walking uphill for four to six hours on uneven dirt, roots, rock steps, or packed snow at altitudes where air holds roughly 25% to 35% fewer oxygen molecules per breath than at sea level.',
        },
        {
          type: 'bullets',
          items: [
            '**Easy-Moderate (3,600 m – 4,280 m | 4–6 days):** Well-defined forest and meadow trails with one big summit or pass day (6–8 hours). Suitable for prepared first-timers (e.g., Dayara Bugyal, Chopta–Chandrashila, Kedarkantha, Kuari Pass, Hampta Pass).',
            '**Moderate (3,700 m – 4,900 m | 6–7 days):** Longer daily mileage, sustained boulder fields, or multi-lake high camps above 3,500 m (e.g., [Brahmatal Snow Trek](/trekking/brahmatal-snow-trek), [Kashmir Great Lakes Trek](/trekking/kashmir-great-lakes-trek), [Pin Bhaba Pass Trek](/trekking/pin-bhaba-pass-trek)). Accessible to very fit beginners or second-time trekkers.',
            '**Moderate-Difficult & Difficult (4,550 m – 5,550 m | 7–12 days):** Steep snow gullies, rope-assisted descents, glacial moraines, or multi-week cumulative altitude above 4,500 m (e.g., [Rupin Pass](/trekking/rupin-pass-trek), [Buran Ghati](/trekking/buran-ghati-trek), [Bali Pass](/trekking/bali-pass-trek), [Everest Base Camp](/trekking/everest-base-camp-trek)). Prior high-altitude trekking experience strongly recommended.',
          ],
        },
        {
          type: 'paragraph',
          text: 'For a full framework on matching your current fitness and trail résumé to the right tier, read our dedicated guide: [How to Choose the Right Himalayan Trek Based on Your Fitness and Experience](/blog/how-to-choose-the-right-trek-by-fitness-and-experience).',
        },
      ],
    },
    {
      id: 'physical-preparation-essentials',
      heading: '4. Physical Preparation: Building Legs and Lungs That Enjoy the Climb',
      blocks: [
        {
          type: 'paragraph',
          text: 'Physical conditioning determines whether you spend your trek looking up at snow-fluted peaks like Swargarohini and Nanda Devi—or staring exhausted at your boot laces. Start preparing **at least 6 weeks before your reporting date**.',
        },
        {
          type: 'subheading',
          id: 'cardio-and-leg-benchmarks',
          text: 'Three Pillars of First-Trek Conditioning',
        },
        {
          type: 'steps',
          title: '6-Week Beginner Conditioning Focus',
          items: [
            {
              title: 'Steady Aerobic Endurance (3–4 sessions/week)',
              detail:
                'Build toward briskly jogging or power-walking 5 km in 32–38 minutes—or sustaining 60 minutes of incline walking—while breathing comfortably enough to hold a conversation.',
            },
            {
              title: 'Downhill Knee & Quad Resilience (2 sessions/week)',
              detail:
                'Uphill taxes your lungs, while downhill taxes your quadriceps and knees. Include slow step-downs, lunges, squats, calf raises, and real staircase climbing.',
            },
            {
              title: 'Loaded Daypack Practice (Weekends in Weeks 3–5)',
              detail:
                'Walk for 90–120 minutes wearing your actual broken-in trekking shoes and a 4–5 kg daypack so your shoulders, hips, and heels adapt before Day 1.',
            },
          ],
        },
        {
          type: 'paragraph',
          text: 'If you have any history of cardiovascular conditions, asthma, uncontrolled blood pressure, or recent joint injuries, consult a physician before starting vigorous training. Note that Colway Expedition requires a signed **Medical Fitness Certificate from a registered doctor** at basecamp check-in. See our complete training progression in [How to Prepare Physically for a Multi-Day Himalayan Trek](/blog/how-to-prepare-physically-for-a-multi-day-trek).',
        },
      ],
    },
    {
      id: 'clothing-footwear-and-essential-gear',
      heading: '5. Clothing, Footwear, and Essential Equipment',
      blocks: [
        {
          type: 'paragraph',
          text: 'Mountain weather shifts faster than any city forecast. At 11:00 AM on the climb from Sankri to Juda Ka Talab, direct sunshine can make you warm in a single t-shirt; ten minutes later, entering shaded pine forest or catching ridge wind drops skin temperature sharply. Instead of wearing one bulky winter coat, experienced trekkers dress in **adjustable layers**.',
        },
        {
          type: 'bullets',
          items: [
            '**Base Layer (Moisture Control):** Synthetic polyester or Merino wool t-shirts while hiking, plus a dedicated clean thermal top-and-bottom set reserved strictly for camp nights. Never hike in 100% cotton—cotton holds sweat against your skin and chills you rapidly when you stop for rest breaks.',
            '**Mid-Layer (Active Warmth):** A breathable full-zip fleece jacket or grid-fleece pullover that traps warm air during chilly morning starts and cool afternoon ascents.',
            '**Insulation Layer (Camp & Summit Warmth):** A packable padded or down jacket rated to -10°C (or -15°C on mid-winter summit treks) worn immediately once you reach camp and during pre-dawn summit pushes.',
            '**Outer Shell (Wind & Precipitation Barrier):** A waterproof, windproof shell jacket or reliable trekker poncho that blocks freezing ridge gusts, rain, and wet snow.',
            '**High-Ankle Waterproof Trekking Footwear:** Choose sturdy ankle-supporting trekking boots with deep rubber lugs—not smooth-soled running sneakers. Break them in over 25–30 km of local walking at least three weeks prior to travel.',
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'Renting vs. Buying on Your First Trek',
          content:
            'Invest in personal items that touch your skin and feet: well-fitted trekking boots, moisture-wicking socks (4–5 pairs), base layers, and UV-400 sunglasses. Expensive hardware you may only use once or twice a year—such as a 50–60 L rucksack, -10°C down jacket, and adjustable trekking poles—can be rented affordably in Dehradun, Rishikesh, or Manali. On Colway winter treks, central camping gear (dome tents, -10°C sleeping bags, foam mats, and snow microspikes/gaiters where needed) is already included.',
        },
        {
          type: 'paragraph',
          text: 'Before packing your bag, bookmark and tick off every item in [The Ultimate Himalayan Trekking Packing Checklist](/blog/ultimate-himalayan-trekking-packing-checklist).',
        },
      ],
    },
    {
      id: 'food-water-and-trail-nutrition',
      heading: '6. Food, Hydration, and Energy Management at Altitude',
      blocks: [
        {
          type: 'paragraph',
          text: 'At high altitude, cold air and accelerated breathing pull moisture out of your lungs far faster than at sea level, yet cold temperatures suppress your natural thirst reflex. Dehydration thickens blood volume, triggers throbbing afternoon headaches, and mimics early Acute Mountain Sickness (AMS).',
        },
        {
          type: 'bullets',
          items: [
            '**Target 3 to 4 Litres of Fluid Daily:** Carry two 1-litre reusable bottles (including one insulated thermos flask on winter snow treks so your water does not freeze on summit morning). Sip 150–200 ml every 25–30 minutes on the trail rather than chugging a whole litre at camp.',
            '**Use Boiled & Filtered Camp Water:** To keep mountain streams free of single-use plastic bottles, Colway camp kitchens boil and treat spring water daily for trekkers to refill reusable bottles, supplemented by hot ginger-lemon tea and evening soup.',
            '**Eat Carbohydrates Even When Appetite Drops:** Above 3,000 metres, mild appetite suppression is common. Freshly cooked camp vegetarian meals—porridge, parathas, dal, rice, seasonal vegetables, pasta, and hot soups—are formulated for easy digestion and steady glycogen replenishment. Inform our team during booking if you have food allergies, vegan, or gluten-free needs.',
            '**Electrolyte Balance:** Carry 4–6 WHO-formula ORS sachets for sunny climbs or heavy-sweat days, and pack compact trail snacks (roasted almonds, dates, peanut chikki, or energy bars) in your hip-belt pocket.',
          ],
        },
      ],
    },
    {
      id: 'what-to-expect-on-a-guided-trek',
      heading: '7. What to Expect During a Guided Colway Trek: Hour-by-Hour Camp Life',
      blocks: [
        {
          type: 'paragraph',
          text: 'Knowing the daily rhythm removes 90% of first-trek anxiety. While summit day starts before dawn (around 3:00–3:30 AM on [Kedarkantha](/trekking/kedarkantha-winter-trek) or [Chopta–Chandrashila](/trekking/chopta-tungnath-chandrashila-trek)), a standard trail day follows a calm, structured mountain schedule:',
        },
        {
          type: 'table',
          caption: 'A Typical Guided Camp Day in the Indian Himalayas',
          headers: ['Time Window', 'Camp & Trail Activity', 'What You Need to Know'],
          rows: [
            [
              '06:00 – 06:30 AM',
              'Wake-up call & hot bed-tea outside tents',
              'Warm water is provided for brushing and washing up. Pack your sleeping bag and rucksack before breakfast so tents can be struck cleanly.',
            ],
            [
              '07:30 – 08:15 AM',
              'Hot breakfast, bottle refills & trail briefing',
              'Your Trek Leader reviews the day’s elevation gain, terrain hazards, water points, and turnaround times, and hands out packed trail lunches if needed.',
            ],
            [
              '08:30 AM – 01:30 PM',
              'Steady trail march with lead & sweep guides',
              'A certified lead guide sets a steady pace up front while a sweep marshal walks behind the slowest trekker—nobody is ever left behind.',
            ],
            [
              '01:30 – 03:30 PM',
              'Arrival at new campsite, hot lunch & rest',
              'Avoid immediately crawling into your tent to sleep! Staying upright, walking gently around camp, and hydrating aids daytime acclimatisation.',
            ],
            [
              '04:30 – 05:30 PM',
              'Evening tea, hot snacks & sunset acclimatisation walk',
              'A short 15-minute stroll to a nearby ridge ("climb high, sleep low") helps your body adapt to the new camp elevation before temperatures drop.',
            ],
            [
              '06:30 – 08:00 PM',
              'Warm soup, dinner & daily pulse-oximeter checkup',
              'In the dining tent, the Trek Leader logs every participant’s oxygen saturation (SpO₂), resting pulse, and symptom check before early lights-out at 08:30–09:00 PM.',
            ],
          ],
        },
        {
          type: 'callout',
          variant: 'safety',
          title: 'Toilet Tents & Mountain Hygiene',
          content:
            'Established Himalayan campsites use dedicated enclosed dry-pit or bio-toilet tents positioned away from water sources. Always carry biodegradable toilet paper (or a small wash bottle), hand sanitiser, and a zip-lock pouch to pack out every sanitary wrapper—wet wipes and sanitary pads never decompose in frozen alpine soil.',
        },
      ],
    },
    {
      id: 'eight-common-beginner-mistakes',
      heading: '8. Eight Costly Beginner Mistakes (And How to Avoid Every One)',
      blocks: [
        {
          type: 'bullets',
          items: [
            '**1. Wearing brand-new boots out of the box on Day 1:** Stiff heel cups cause raw blisters within five kilometres. Walk at least 25–30 km in your trek boots and trek socks during the month before departure.',
            '**2. Starting too fast in the first hour:** Adrenaline at the trailhead tempts beginners to race ahead, burning glycogen and spiking heart rate. Lock into a slow, rhythmic mountain step from minute one.',
            '**3. Hiding a headache or nausea from the Trek Leader:** Pride has no place above 3,000 metres. Early altitude headaches respond well to rest, fluids, and guide monitoring; concealed symptoms escalate into dangerous emergencies. Read [Understanding Altitude and Mountain Safety Before Trekking](/blog/understanding-altitude-sickness-and-mountain-safety).',
            '**4. Overstuffing your personal backpack beyond 9–10 kg:** Packing four pairs of jeans and extra shoes crushes your lower back. Stick strictly to the trek carry list; if you offload your main pack to mule/porter support, keep your personal daypack under 4–5 kg (water, rain layer, fleece, headlamp, personal meds).',
            '**5. Letting batteries freeze overnight:** Lithium phone, camera, and power-bank batteries drain rapidly at -5°C. Keep electronics inside an inner jacket pocket by day and inside your sleeping bag overnight.',
            '**6. Relying solely on UPI / digital payments:** Mobile data and electricity frequently cut out in base villages like Sankri, Raithal, Lohajung, Janglik, and Dhundi. Withdraw sufficient cash at the last major city ATM (Dehradun, Rishikesh, Shimla, or Manali).',
            '**7. Skipping UV sunglasses on snow:** Fresh snow reflects up to 80% of ultraviolet radiation, causing painful snow blindness (photokeratitis) even on overcast days. Always wear wrap-around UV-400 sunglasses on snowfields.',
            '**8. Treating summit arrival as the finish line:** Half your energy belongs to the descent, when tired legs are most prone to slips. Keep trekking poles extended slightly longer on downhill sections to absorb knee impact.',
          ],
        },
      ],
    },
    {
      id: 'pre-trek-checklist',
      heading: '9. Interactive First-Timer Pre-Trek Countdown Checklist',
      blocks: [
        {
          type: 'paragraph',
          text: 'Use this interactive countdown checklist as you prepare. Your progress is saved automatically in your browser so you can return as departure approaches.',
        },
        {
          type: 'checklist',
          id: 'beginner-countdown-checklist',
          title: 'First Himalayan Trek Readiness Checklist',
          description: 'Tick items off from 6 weeks out right up to basecamp reporting day.',
          groups: [
            {
              groupTitle: '4 to 6 Weeks Before Departure',
              items: [
                {
                  id: 'bg-route',
                  label: 'Confirm trek route, reporting city, and arrival buffer times',
                  note: 'Book trains/flights to reach Dehradun, Rishikesh, or Manali early enough for morning basecamp drives.',
                },
                {
                  id: 'bg-train',
                  label: 'Begin 4–5 days/week aerobic + stair/squat training program',
                  note: 'Focus on conversational pace endurance and slow eccentric step-downs.',
                },
                {
                  id: 'bg-boots',
                  label: 'Purchase high-ankle waterproof trekking boots and start breaking them in',
                  note: 'Test with the exact Merino or synthetic trekking socks you will wear on trail.',
                },
              ],
            },
            {
              groupTitle: '2 Weeks Before Departure',
              items: [
                {
                  id: 'bg-med',
                  label: 'Complete physician health check and obtain signed Medical Fitness Certificate',
                  note: 'Mandatory document for Colway Expedition basecamp registration.',
                },
                {
                  id: 'bg-rent',
                  label: 'Reserve any rental gear (down jacket, trekking poles, 50–60L rucksack) if not buying',
                  note: 'Verify zippers, rain cover, and pole locking clips.',
                },
                {
                  id: 'bg-packtest',
                  label: 'Complete one 2-hour practice hike wearing broken-in boots and loaded daypack',
                  note: 'Identify and tape any hot-spot friction zones early.',
                },
              ],
            },
            {
              groupTitle: '48 Hours Before Basecamp Drive',
              items: [
                {
                  id: 'bg-docs',
                  label: 'Pack Original Government Photo ID + 2–3 photocopies + Medical Certificate in waterproof pouch',
                  note: 'Required at forest checkposts (e.g., Govind Wildlife Sanctuary in Sankri).',
                },
                {
                  id: 'bg-cash',
                  label: 'Withdraw sufficient cash in Dehradun / Rishikesh / Manali + share emergency guide contact with family',
                  note: 'Expect zero mobile connectivity once you leave the base village.',
                },
                {
                  id: 'bg-waterproof',
                  label: 'Line main backpack interior with dry-bags and test headlamp with fresh spare batteries',
                  note: 'Keep rain shell, fleece, water, ORS, and personal meds accessible in top/daypack.',
                },
              ],
            },
          ],
        },
        {
          type: 'callout',
          variant: 'field-note',
          title: 'Editorial & Guide Field Note',
          content:
            'Trailhead road conditions, forest entry timings, and early/late-season snowlines vary year to year across Uttarkashi, Chamoli, and Kullu districts. Before departing for your reporting point, review the live pre-departure WhatsApp briefing issued by your assigned Colway Trek Leader 5–7 days prior to batch start.',
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'Can I join a Himalayan trek as a solo first-time traveller?',
      answer:
        'Yes. Most participants on Colway Expedition fixed departures join solo or in pairs. Fixed-departure batches bring together small groups of 10 to 18 trekkers led by certified trek leaders, camp cooks, and local mountain guides, making solo joining safe and welcoming.',
    },
    {
      question: 'Do I need to know swimming or rock climbing for a beginner Himalayan trek?',
      answer:
        'No. Beginner-graded treks such as Dayara Bugyal, Kedarkantha, Kuari Pass, Chopta–Chandrashila, Sar Pass, and Hampta Pass are non-technical walking trails. Where winter snow patches occur, our guides conduct a practical snow-walking and microspike briefing at camp before summit day.',
    },
    {
      question: 'What is the age limit for a beginner trekker?',
      answer:
        'On easy-moderate routes, healthy participants from ages 10–12 up to 62–65 trek regularly, provided they meet basic cardiovascular readiness and carry medical clearance from a physician. Families with children or senior trekkers can also request tailored pacing via our callback advisory.',
    },
    {
      question: 'Will there be mobile network or charging points during the trek?',
      answer:
        'Mobile networks generally fade out shortly after leaving base villages like Sankri, Lohajung, Raithal, or Jobra, and mountain campsites have no grid electricity. Carry a 10,000–20,000 mAh power bank, keep your phone on airplane mode for photography, and inform your family in advance that you will reconnect upon descending to the base village.',
    },
    {
      question: 'Should a beginner offload their main backpack?',
      answer:
        'Carrying your own well-packed 8–9 kg backpack builds self-reliance and true mountain skill. However, if you are recovering from a minor back issue or struggling unexpectedly with altitude fatigue at basecamp, optional mule/porter offloading is available as an add-on—just ensure you still carry a light 15–20 L daypack with your water, rain jacket, warm fleece, headlamp, and personal medicines.',
    },
  ],
  references: [
    {
      title: 'CDC Yellow Book: High-Altitude Travel and Altitude Illness',
      publisher: 'U.S. Centers for Disease Control and Prevention',
      url: 'https://wwwnc.cdc.gov/travel/yellowbook/2024/environmental-hazards-risks/high-altitude-travel-and-altitude-illness',
      note: 'Authoritative guidance on staged ascent, sleeping elevation thresholds, and hydration for unacclimatised travellers.',
    },
    {
      title: 'UIAA Mountain Medicine Advice and Recommendations for Trekkers',
      publisher: 'International Climbing and Mountaineering Federation (UIAA)',
      url: 'https://www.theuiaa.org/mountain-medicine/',
      note: 'International mountaineering medical commission standards on cold protection, eye protection, and high-altitude trekking.',
    },
    {
      title: 'Leave No Trace Seven Principles for Backcountry Travel',
      publisher: 'Leave No Trace Center for Outdoor Ethics',
      url: 'https://lnt.org/why/7-principles/',
      note: 'Global standard for waste pack-out, campsite discipline, and protecting alpine watersheds.',
    },
  ],
  relatedPackageSlugs: [
    'dayara-bugyal-winter-trek',
    'kedarkantha-winter-trek',
    'chopta-tungnath-chandrashila-trek',
    'kuari-pass-winter-trek',
    'hampta-pass-trek',
    'sar-pass-trek',
  ],
  relatedArticleSlugs: [
    'how-to-choose-the-right-trek-by-fitness-and-experience',
    'ultimate-himalayan-trekking-packing-checklist',
    'how-to-prepare-physically-for-a-multi-day-trek',
  ],
  cta: {
    heading: 'Unsure Which First Trek Fits Your Dates and Fitness?',
    body: 'Speak directly with a Colway Trek Advisor in Manali. Share your fitness background and travel month, and we will help you compare beginner routes honestly—without sales pressure.',
    primaryLabel: 'Talk to Our Trekking Team',
    primaryTo: '/enquire',
    secondaryLabel: 'Explore Beginner-Friendly Treks',
    secondaryTo: '/trekking',
  },
};

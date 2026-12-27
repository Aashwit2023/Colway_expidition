# Colway Expeditions — Editorial Governance, Fact-Checking & Organic Growth Playbook

---

## 1. Editorial Standards & Fact-Checking Protocol (Deliverable 15)

Because high-altitude trekking and mountaineering carry real physiological and environmental risks, every current and future article on `colwayexpedition.com/blog` must pass this 10-point editorial checklist prior to publication:

1. **Primary Authority Verification:**
   - *Altitude & Wilderness Medicine:* Cross-check all symptom definitions, sleeping-altitude thresholds, and descent rules against the **Wilderness Medical Society (WMS)** Clinical Practice Guidelines, **CDC Yellow Book**, and **UIAA Medical Commission** consensus papers. Never prescribe medication dosages without directing readers to a licensed physician, and never suggest ascending with active AMS symptoms.
   - *Permits & Protected Areas:* Verify forest entry fees, checkpost rules, and peak royalties against official authorities: **Uttarakhand Forest Department** (e.g., Govind Pashu Vihar Wildlife Sanctuary at Sankri/Naitwar, Kedarnath Wildlife Sanctuary), **Himachal Pradesh Forest Department & Tourism**, **LAHDC Leh (`lahdclehpermit.in`) / Hemis National Park**, **Indian Mountaineering Foundation (`indmount.org`)**, and **Nepal Tourism Board / Khumbu Pasang Lhamu Rural Municipality**.
   - *Weather & Trail Advisories:* Distinguish multi-year climatological norms from live 7-day forecasts issued by the **India Meteorological Department (`mausam.imd.gov.in`)** and district disaster management authorities.
2. **Zero Manufactured Claims:** Never invent trekker testimonials, summit percentages, guide certifications, prices, or departure dates. Pull package specs dynamically via `resolvePackagesBySlugs()` so route cards always reflect `src/data/treks.js` and `src/data/expeditions.js`.
3. **Visible Timestamps & Review Cadence:** Display `Published` and `Last updated` dates (`<time dateTime="...">`) on every article. Re-audit permit fees, highway approaches, and seasonal dates **twice annually** (March pre-summer audit; September pre-autumn/winter audit).
4. **Guide Field-Input Notes:** Whenever first-hand trail nuances change seasonally (e.g., snowline shifts on Kedarkantha in November, Atal Tunnel/Baralacha La opening dates, or bridge conditions on Rupin Pass), request structured voice-note input from returning Colway Trek Leaders using the prompt template below:
   - *What changed on the trail this season (water points, snowline, roadhead)?*
   - *What gear item were trekkers happiest they brought—or regretted forgetting?*
   - *Which section required the tightest pacing or turnaround discipline?*

---

## 2. Recommended Publishing Cadence & 6-Month Content Calendar (Phase Nine)

Prioritise **depth and field accuracy over high-volume publishing**. A sustainable, high-authority cadence for Colway Expeditions is **2 substantial, guide-reviewed articles per month** (24 pillar/cluster articles per year), timed 8–10 weeks ahead of each regional booking window so organic searchers discover them while researching leave dates:

| Month | Seasonal Booking Window Targeted | Scheduled Articles (From Prioritised Backlog) |
| :--- | :--- | :--- |
| **Month 1 (Jan)** | Late-Winter Snow & Spring/Pre-Monsoon Pass Research | **P1-01:** Kedarkantha vs. Brahmatal vs. Dayara Bugyal<br>**P1-05:** How to Break In Trekking Boots & Prevent Blisters |
| **Month 2 (Feb)** | May–Jun Crossover Passes & April–May Nepal EBC | **P1-02:** Buran Ghati vs. Rupin Pass Comparison<br>**P1-08:** Everest Base Camp Planning Guide for Indian Trekkers |
| **Month 3 (Mar)** | Pre-Monsoon 5,000m–6,000m Peaks & Garhwal High Passes | **P1-04:** First 5,000m–6,000m Peak (Friendship vs. Yunam vs. Kang Yatse II)<br>**P2-12:** Bali Pass (16,207 ft) Preparation Manual |
| **Month 4 (Apr)** | July–Sept Monsoon Rain-Shadow Research (Ladakh, Kashmir, Spiti) | **P1-03:** Best Monsoon Treks in Ladakh, Kashmir & Himachal<br>**P2-11:** Kashmir Great Lakes Complete Planning Guide |
| **Month 5 (May)** | July–Sept Trans-Himalayan Crossovers & Expedition Insurance | **P1-07:** Hampta Pass vs. Pin Bhaba Pass Comparison<br>**P2-16:** High-Altitude Trekking & Helicopter Evacuation Insurance |
| **Month 6 (Jun)** | Peak Alpine Expeditions & Autumn Post-Monsoon Early Research | **P2-15:** Snow Craft 101 (Microspikes, Crampons & Ice-Axe Basics)<br>**P2-09:** Forest Permits & IMF Peak Clearances in India Explained |

---

## 3. Multi-Channel Content Repurposing Playbook

Every single 2,500-word article on `/blog` should power 5–7 native distribution assets without extra research cost:

1. **Instagram (`@colwayhimalayanexpedition`):**
   - Convert comparison tables (e.g., *5-Tier Progression Matrix* or *4-Layer Clothing System*) into 7-slide saveable educational carousels.
   - Pair 30-second vertical Reels from Manali/Sankri/Lahaul field footage with one single myth-busting takeaway (e.g., *"Why 20.9% oxygen still feels like half a breath at 5,300m"*), pointing to `/blog` in bio.
2. **LinkedIn (Company Page & Founder/Expedition Leader Profiles):**
   - Publish leadership and risk-management essays derived from safety guides (turnaround-time discipline on 6,000m peaks, logistical planning out of Manali, corporate team resilience lessons for `Corporate Trek` enquiries on `/enquire`).
3. **YouTube & YouTube Shorts:**
   - Record 6-to-8-minute Manali gear-room walkthroughs demonstrating how to pack a 55 L rucksack, fit crampons, or test heel lock in trekking boots—embedding the video back into the matching `/blog/:slug` article for richer dwell time.
4. **Pinterest:**
   - Pin vertical infographic summaries of the *12-Month × 5-Region Seasonal Matrix* and *Master Packing Checklist* targeting long-tail seasonal trip planners.
5. **Facebook & Trekking Communities (Reddit `r/trekkingIndia`, `r/SoloTravel_India`, Indiamike, Quora):**
   - Answer genuine first-timer questions on footwear break-in, November vs. January snow expectations, and Leh acclimatisation directly and thoroughly in-thread—linking a relevant guide only when it genuinely solves the poster's planning table need (never spam promotional links).

---

## 4. Meaningful Performance & Conversion KPIs (GSC + GA4 Framework)

Do not judge content marketing by raw pageviews alone. Track a **4-stage Search-to-Expedition Funnel** in Google Search Console (GSC) and Google Analytics 4 (GA4):

1. **Visibility & Topical Authority (GSC):**
   - Non-branded organic impressions and clicks segmented by topic cluster (`/blog/*` vs. `/trekking/*` vs. `/expeditions/*`).
   - Query growth across high-intent informational modifiers (`packing checklist`, `best time`, `difficulty`, `vs`, `altitude sickness`, `first 6000m peak`).
2. **Editorial Engagement Quality (GA4):**
   - Engaged sessions (>60s dwell or 50%/75% scroll depth) and `InteractiveChecklist` interaction events.
3. **Internal Journey & Package Assisted Visits (GA4 Path Exploration):**
   - **Blog-to-Package Click-Through Rate:** Percentage of `/blog/:slug` readers clicking into `/trekking/:slug`, `/expeditions/:slug`, or `/dates` modals.
4. **Genuine Enquiry & Booking Conversions (Primary Business North Star):**
   - **Assisted & Direct Callback Submissions** on `/enquire` (tracking which specific concern—`Fitness`, `Gear`, `Altitude`—correlates with prior blog reading).
   - Direct contact form submissions (`/contact`), WhatsApp/phone click-to-call events, and completed departure date bookings initiated from sessions that entered via `/blog`.
   - AI-assisted referral sessions in GA4 (`source` matching `chatgpt.com`, `perplexity.ai`, `gemini.google.com`, `copilot.microsoft.com`) landing on `/blog/:slug` and navigating to route pages.

export type PageId = 'home' | 'routes' | 'safety' | 'about' | 'blog' | 'contact';

export interface RouteCorridor {
  id: string;
  corridor: string;
  shortLabel: string;
  region: 'Gujarat' | 'Maharashtra';
  distanceKm: number;
  capacityHome: string;
  capacityShort: string;
  spec: string;
  specShort: string;
  transit: string;
  featuredOnHome: boolean;
  defaultQuoteText: string;
}

export interface SafetyStandard {
  id: string;
  title: string;
  description: string;
  tone: 'crimson' | 'navy';
  icon: 'shield' | 'satellite' | 'badge' | 'alert';
}

export interface BlogArticle {
  id: string;
  slug: string;
  seoTitle: string;
  metaDescription: string;
  mainKeyword: string;
  relatedKeywords: [string, string];
  faqQuestion: string;
  title: string;
  category: 'Fleet Engineering' | 'Compliance' | 'Telemetry' | 'Corridors' | 'Maintenance';
  date: string;
  readTime: string;
  excerpt: string;
  featured?: boolean;
  image?: string;
  imageAlt?: string;
  highlights: string[];
  body: string[];
}

export const HERO_TANKER_IMAGE = '/src/assets/images/hero-chemical-tanker.webp';
export const BLOG_VALVE_IMAGE = '/src/assets/images/ss316l-tanker-manifold.webp';

export const NAV_ITEMS: { id: PageId; label: string; path: string; title: string }[] = [
  { id: 'home', label: 'Home', path: '/', title: 'SSV Logistics Chemical Tanker Home' },
  {
    id: 'routes',
    label: 'Routes',
    path: '/chemical-tanker-routes',
    title: 'Chemical Tanker Routes and Capacity',
  },
  {
    id: 'safety',
    label: 'Safety',
    path: '/chemical-transport-safety',
    title: 'Chemical Transport Safety and PESO Standards',
  },
  {
    id: 'about',
    label: 'About',
    path: '/about-ssv-logistics',
    title: 'About SSV Logistics Bulk Chemical Carrier',
  },
  {
    id: 'blog',
    label: 'Blog',
    path: '/chemical-logistics-blog',
    title: 'Chemical Logistics Blog and Fleet Guides',
  },
  {
    id: 'contact',
    label: 'Contact',
    path: '/contact-dispatch',
    title: 'Contact SSV Logistics Dispatch Hub',
  },
];

export const ROUTE_CORRIDORS: RouteCorridor[] = [
  {
    id: 'jnpt-dahej',
    corridor: 'Mumbai (JNPT / Taloja) — Dahej GIDC',
    shortLabel: 'Taloja to Dahej',
    region: 'Gujarat',
    distanceKm: 365,
    capacityHome: '24 KL / 28 KL',
    capacityShort: '24 / 28 KL',
    spec: 'SS-316L Insulated',
    specShort: 'SS-316L Insulated',
    transit: '8–10 hrs',
    featuredOnHome: true,
    defaultQuoteText: 'Taloja to Dahej • 24 KL (SS-316L Insulated)',
  },
  {
    id: 'mumbai-ankleshwar',
    corridor: 'Mumbai — Ankleshwar / Bharuch',
    shortLabel: 'Mumbai to Ankleshwar',
    region: 'Gujarat',
    distanceKm: 330,
    capacityHome: '20 KL / 25 KL',
    capacityShort: '20 / 25 KL',
    spec: 'SS-316L Multi-Compartment',
    specShort: 'SS-316L Multi-Comp.',
    transit: '7–9 hrs',
    featuredOnHome: true,
    defaultQuoteText: 'Mumbai to Ankleshwar • 25 KL (Multi-Comp.)',
  },
  {
    id: 'ttc-vapi',
    corridor: 'Navi Mumbai (TTC) — Vapi GIDC',
    shortLabel: 'TTC to Vapi',
    region: 'Gujarat',
    distanceKm: 175,
    capacityHome: '18 KL / 24 KL',
    capacityShort: '18 / 24 KL',
    spec: 'SS-304 / SS-316L',
    specShort: 'SS-304 / SS-316L',
    transit: '4–5 hrs',
    featuredOnHome: true,
    defaultQuoteText: 'Navi Mumbai (TTC) to Vapi • 18 KL',
  },
  {
    id: 'mumbai-pune',
    corridor: 'Mumbai — Pune (Chakan / Kurkumbh)',
    shortLabel: 'Mumbai to Pune',
    region: 'Maharashtra',
    distanceKm: 155,
    capacityHome: '16 KL / 22 KL',
    capacityShort: '16 / 22 KL',
    spec: 'SS-316L Rubber-Lined',
    specShort: 'SS-316L Rubber-Lined',
    transit: '4–6 hrs',
    featuredOnHome: true,
    defaultQuoteText: 'Mumbai to Pune (Kurkumbh) • 22 KL',
  },
  {
    id: 'mumbai-hazira',
    corridor: 'Mumbai — Hazira / Surat',
    shortLabel: 'Mumbai to Hazira',
    region: 'Gujarat',
    distanceKm: 295,
    capacityHome: '25 KL / 30 KL',
    capacityShort: '25 / 30 KL',
    spec: 'SS-316L Pressurized',
    specShort: 'SS-316L Pressurized',
    transit: '6–8 hrs',
    featuredOnHome: true,
    defaultQuoteText: 'Mumbai to Hazira • 25 KL (Pressurized)',
  },
  {
    id: 'taloja-tarapur',
    corridor: 'Taloja MIDC — Tarapur / Boisar',
    shortLabel: 'Taloja to Tarapur',
    region: 'Maharashtra',
    distanceKm: 135,
    capacityHome: '18 KL / 24 KL',
    capacityShort: '18 / 24 KL',
    spec: 'SS-316L Standard',
    specShort: 'SS-316L Standard',
    transit: '3–4 hrs',
    featuredOnHome: false,
    defaultQuoteText: 'Taloja to Tarapur • 18 KL',
  },
  {
    id: 'jnpt-mahad',
    corridor: 'JNPT — Mahad / Roha MIDC',
    shortLabel: 'JNPT to Mahad / Roha',
    region: 'Maharashtra',
    distanceKm: 140,
    capacityHome: '16 KL / 20 KL',
    capacityShort: '16 / 20 KL',
    spec: 'SS-316L Acid-Grade',
    specShort: 'SS-316L Acid-Grade',
    transit: '3–5 hrs',
    featuredOnHome: false,
    defaultQuoteText: 'JNPT to Mahad / Roha • 20 KL (Acid-Grade)',
  },
];

export const SAFETY_STANDARDS: SafetyStandard[] = [
  {
    id: 'hydrostatic',
    title: 'Hydrostatic & Valve Testing',
    description:
      'Annual PESO hydrostatic certification, ultrasonic thickness checks, spark arrestors, and emergency bottom-discharge shut-off valves.',
    tone: 'crimson',
    icon: 'shield',
  },
  {
    id: 'telemetry',
    title: '24/7 GPS & Geofencing',
    description:
      'Dual-SIM satellite tracking, speed-governor enforcement, route deviation alarms, and live shareable tracking links for plant teams.',
    tone: 'navy',
    icon: 'satellite',
  },
  {
    id: 'drivers',
    title: 'Hazmat-Certified Drivers',
    description:
      'RTO hazardous-goods endorsed drivers carrying cargo-specific TREM cards, MSDS sheets, and mandatory rest-interval logs.',
    tone: 'crimson',
    icon: 'badge',
  },
  {
    id: 'spill',
    title: 'Spill & PPE Readiness',
    description:
      'Every cab carries chemical-resistant PPE suits, eyewash kits, dry-chemical fire extinguishers, and direct Vashi emergency dispatch.',
    tone: 'navy',
    icon: 'alert',
  },
];

export const INSPECTION_STEPS = [
  {
    step: '01',
    title: 'Barrel & Seal Integrity',
    detail:
      'Verify current PESO hydrostatic certificate, dome-lid gaskets, and bottom-discharge valve seals before bay entry.',
  },
  {
    step: '02',
    title: 'Wash & Purity Verification',
    detail:
      'Confirm Taloja wash-bay steaming certificate or nitrogen purge log matches previous-cargo compatibility.',
  },
  {
    step: '03',
    title: 'TREM, MSDS & Safety Kit',
    detail:
      'Check cargo-specific hazmat placards, TREM card, MSDS folder, chemical PPE suit, eyewash, and spark arrestor.',
  },
  {
    step: '04',
    title: 'Telemetry & Geofence Lock',
    detail:
      'Activate dual-SIM GPS tracker, share plant receiving ETA link, and arm corridor deviation alerts on NH-48 or Expressway.',
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'ss316l-vs-rubber-lined',
    slug: 'ss-316l-vs-rubber-lined-chemical-tankers',
    seoTitle: 'SS-316L vs Rubber-Lined Tankers | SSV Logistics',
    metaDescription:
      'Compare SS-316L insulated and rubber-lined chemical tankers by reactivity, loading temperature, and unloading pressure for Mumbai to Dahej routes.',
    mainKeyword: 'SS-316L chemical tanker',
    relatedKeywords: ['rubber-lined tanker', 'Mumbai to Dahej tanker'],
    faqQuestion: 'When should shippers choose SS-316L insulated vs rubber-lined chemical tankers?',
    title: 'Choosing Between SS-316L Insulated and Rubber-Lined Tankers',
    category: 'Fleet Engineering',
    date: 'Dec 12, 2026',
    readTime: '4 min read',
    excerpt:
      'How cargo reactivity, loading temperature, and unloading pressure dictate barrel selection for Mumbai-to-Dahej chemical runs.',
    featured: true,
    image: BLOG_VALVE_IMAGE,
    imageAlt: 'SSV Logistics polished SS-316L chemical tanker pressure manifold and valves',
    highlights: [
      'Match steel metallurgy or elastomeric lining to cargo pH, chloride concentration, and free moisture.',
      'Use insulated SS-316L barrels with glass-wool cladding when maintaining viscosity above ambient night temperatures on NH-48.',
      'Specify rubber-lined vessels for strong mineral acids such as hydrochloric acid or ferric chloride.',
    ],
    body: [
      'Choose an SS-316L insulated chemical tanker for specialty solvents, organic intermediates, and temperature-sensitive monomers, and choose a rubber-lined tanker for strong mineral acids such as hydrochloric acid or ferric chloride.',
      'Dispatching bulk liquid chemicals between JNPT, Taloja MIDC, and Gujarat manufacturing clusters starts with pairing barrel metallurgy to the exact chemical specification. Picking an unsuitable vessel risks corrosion contamination, unloading delays, or rejected batches at the receiving plant gate.',
      'Molybdenum content in SS-316L resists pitting corrosion while external cladding minimizes thermal drift across an 8 to 10 hour overnight run to Dahej GIDC. Rubber-lined vessels provide an inert barrier inspected via spark testing before loading.',
      'When submitting a freight inquiry, sharing exact product grade, specific gravity, loading temperature, and nitrogen-blanketing requirements allows Vashi dispatch to assign the right vessel class immediately.',
    ],
  },
  {
    id: 'peso-trem-checklist',
    slug: 'peso-trem-card-checklist-acid-dispatch',
    seoTitle: 'PESO & TREM Card Acid Checklist | SSV Logistics',
    metaDescription:
      'Use this PESO and TREM card checklist for bulk acid dispatch covering hydrostatic certificates, hazard placards, and JNPT terminal audits.',
    mainKeyword: 'PESO TREM card checklist',
    relatedKeywords: ['bulk acid dispatch', 'JNPT terminal compliance'],
    faqQuestion: 'Which documents are mandatory on a PESO and TREM card checklist for acid dispatch?',
    title: 'PESO & TREM Card Checklist for Bulk Acid Dispatch',
    category: 'Compliance',
    date: 'Dec 04, 2026',
    readTime: '3 min read',
    excerpt:
      'Essential pre-loading documentation and emergency valve inspections required at Taloja MIDC and JNPT terminals.',
    highlights: [
      'Carry updated PESO license, hydrostatic test certificate, and calibrated pressure relief documentation in the cab binder.',
      'Verify cargo-specific TREM card and UN hazard diamonds match the exact consignment manifest.',
      'Complete driver RTO hazardous endorsement and emergency contact sheet verification prior to gate release.',
    ],
    body: [
      'Every bulk acid dispatch requires a valid PESO license, annual hydrostatic test report, ultrasonic thickness certificate, cargo-specific TREM card, MSDS sheet, and the driver’s RTO hazardous-goods endorsement.',
      'Terminal security teams at JNPT Nhava Sheva and major MIDC chemical plants enforce strict documentary audits before authorizing loading. A single missing renewal date or mismatched hazard placard can stall a tanker for an entire shift.',
      'Before leaving the Taloja staging yard, SSV Logistics dispatchers cross-check the consignment’s UN number against the onboard TREM card, MSDS sheet, and spill-neutralization kit so drivers and plant safety officers share one emergency protocol.',
    ],
  },
  {
    id: 'geofencing-jnpt-delays',
    slug: 'geofencing-jnpt-tanker-turnaround-delays',
    seoTitle: 'Geofencing Cuts JNPT Tanker Delays | SSV Logistics',
    metaDescription:
      'See how dual-SIM GPS geofencing cuts JNPT port turnaround delays by sending 25 km and 5 km arrival alerts to chemical plant receiving teams.',
    mainKeyword: 'GPS geofencing tankers',
    relatedKeywords: ['JNPT port turnaround', 'chemical delivery ETA'],
    faqQuestion: 'How does GPS geofencing reduce JNPT port turnaround delays for chemical tankers?',
    title: 'How Geofencing Cuts JNPT Port Turnaround Delays',
    category: 'Telemetry',
    date: 'Nov 26, 2026',
    readTime: '5 min read',
    excerpt:
      'Automated gate-arrival alerts help plant receiving teams schedule hose hookups before the tanker reaches the bay.',
    highlights: [
      'Shareable dual-SIM GPS links give receiving plants live ETA updates without repeated dispatch phone calls.',
      'Automated 25 km and 5 km approach geofences allow hose crews and lab sampling teams to stage ahead of arrival.',
      'Corridor deviation alerts flag unscheduled highway halts immediately at the Vashi operations desk.',
    ],
    body: [
      'GPS geofencing reduces JNPT port turnaround delays by sending automated 25 km and 5 km arrival alerts so plant crews prepare hose hookups and sampling jars before the tanker reaches the receiving bay.',
      'Port-to-plant liquid logistics often loses more time waiting outside terminal gates and weighbridges than moving on the highway. When receiving teams lack predictable arrival visibility, tank farms defer preparation until gate-in.',
      'With dual-SIM satellite trackers configured around JNPT liquid berths, Taloja MIDC, and Gujarat GIDC zones, SSV Logistics triggers live arrival milestones directly to plant coordinators.',
    ],
  },
  {
    id: 'night-window-nh48',
    slug: 'night-window-scheduling-nh48-vapi-ankleshwar',
    seoTitle: 'NH-48 Night Chemical Dispatch Guide | SSV Logistics',
    metaDescription:
      'Learn how night-window scheduling on NH-48 avoids Thane congestion and keeps 24 KL deliveries to Vapi and Ankleshwar on predictable 7–9 hour runs.',
    mainKeyword: 'NH-48 chemical transport',
    relatedKeywords: ['Vapi Ankleshwar tanker', 'night-window dispatch'],
    faqQuestion: 'Why is night-window scheduling faster for NH-48 chemical transport to Gujarat?',
    title: 'Night-Window Scheduling on NH-48 to Vapi & Ankleshwar',
    category: 'Corridors',
    date: 'Nov 18, 2026',
    readTime: '4 min read',
    excerpt:
      'Avoiding daytime urban congestion around Thane and Vasai keeps 24 KL chemical deliveries within predictable 7–9 hour windows.',
    highlights: [
      'Evening departures from Taloja and TTC clear Thane and Vasai creek bottlenecks ahead of morning commuter peaks.',
      'Mandatory driver rest stops are pre-mapped inside lit, secure parking plazas along the Gujarat highway corridor.',
      'Early-morning GIDC gate positioning lets receiving plants start daylight unloading without idle demurrage.',
    ],
    body: [
      'Night-window scheduling keeps NH-48 chemical transport on predictable 7 to 9 hour transit times by clearing Thane, Ghodbunder, and Vasai traffic before daytime congestion begins.',
      'For continuous-process plants in Vapi, Bharuch, and Ankleshwar, transit variance directly impacts batch scheduling and reduces thermal drift inside insulated SS-316L barrels.',
      'Timed departures position 20 KL and 25 KL tankers outside GIDC gates right after morning shift handover so sampling, weighment, and unloading happen cleanly in daylight.',
    ],
  },
  {
    id: 'steaming-nitrogen-purging',
    slug: 'tanker-steaming-nitrogen-purging-protocol',
    seoTitle: 'Tanker Steaming & Nitrogen Purging | SSV Logistics',
    metaDescription:
      'Explore our Taloja wash bay protocol for steaming, drying, and nitrogen purging between incompatible chemical cargos for zero-contamination loads.',
    mainKeyword: 'tanker nitrogen purging',
    relatedKeywords: ['chemical tanker cleaning', 'Taloja wash bay'],
    faqQuestion: 'How does steaming and nitrogen purging prevent chemical cargo contamination?',
    title: 'Steaming & Nitrogen Purging Between Incompatible Cargos',
    category: 'Maintenance',
    date: 'Nov 09, 2026',
    readTime: '6 min read',
    excerpt:
      'Inside our Taloja wash bay protocol for zero-contamination turnarounds between solvents, resins, and specialty intermediates.',
    highlights: [
      'Controlled hot-water rinsing and live steaming strip residual films from barrel walls, baffles, and manifold piping.',
      'Nitrogen purging removes residual moisture and oxygen prior to loading hydroscopic or flammable intermediates.',
      'Every turnaround receives a written wash and cleanliness certificate inspected at the shipper’s loading bay.',
    ],
    body: [
      'Steaming removes residual resin or solvent films from tanker walls and valves, while dry nitrogen purging displaces moisture and oxygen to prevent cross-contamination or reaction with sensitive chemical cargos.',
      'At our Taloja MIDC staging bay, tankers undergo segregated wash cycles matched to the outgoing product group using high-pressure rotary heads, live steaming, and hot-air drying.',
      'Every cleaned tanker leaves the yard with a signed cleanliness and purge log ready for quality-control inspection at the shipper’s loading bay.',
    ],
  },
  {
    id: 'receiving-bay-unloading-guide',
    slug: 'chemical-tanker-unloading-safety-checklist',
    seoTitle: 'Bulk Chemical Tanker Unloading Guide | SSV Logistics',
    metaDescription:
      'Follow this chemical tanker unloading safety checklist covering earthing clamps, nitrogen pressure checks, PPE zones, and sampling at receiving bays.',
    mainKeyword: 'chemical tanker unloading',
    relatedKeywords: ['unloading safety checklist', 'bulk chemical receiving bay'],
    faqQuestion: 'How should plants prepare a receiving bay for safe chemical tanker unloading?',
    title: 'Preparing Plant Receiving Bays for Safe Bulk Tanker Unloading',
    category: 'Compliance',
    date: 'Dec 18, 2026',
    readTime: '4 min read',
    excerpt:
      'A step-by-step unloading safety checklist covering grounding, hose inspection, lab sampling, and emergency eyewash readiness at plant bays.',
    highlights: [
      'Wheel-chock the tanker, switch off the engine master kill, and attach a verified earthing clamp before opening dome seals.',
      'Confirm receiving tank ullage, valve lineup, and compatible hose coupling gaskets prior to starting pump or nitrogen unloading.',
      'Maintain a clear PPE exclusion zone with functional eyewash and dry-chemical extinguishers during active transfer.',
    ],
    body: [
      'Prepare a bulk chemical receiving bay for safe chemical tanker unloading by wheel-chocking the vehicle, verifying static earthing, confirming receiving tank ullage, checking hose coupling compatibility, and clearing the PPE exclusion zone before opening any valve.',
      'Most minor liquid transfer delays and spill risks happen during the first ten minutes after gate-in, when hose connections, dip samples, and valve lineups are rushed to free up the bay. Following a consistent unloading safety checklist keeps drivers and plant operators aligned.',
      'Before pressurizing or pumping, operators should verify the tanker seal numbers against the dispatch manifest, draw the quality-control sample in compatible glassware, and pressure-test flexible transfer hoses for flange weeping.',
      'Once discharge is complete, purge transfer lines cleanly before uncoupling, record final weighbridge tare weights, and sign the proof-of-delivery copy so the tanker can depart on schedule for its next turnaround at Taloja MIDC or JNPT.',
    ],
  },
];

export const INQUIRY_PRESETS = [
  {
    title: 'Spot Tanker Booking',
    detail: 'Same-day or next-day SS-316L dispatch from JNPT or Taloja.',
    prefill: 'Spot Booking: Taloja to Dahej • 24 KL',
  },
  {
    title: 'Annual Rate Contract',
    detail: 'Fixed corridor pricing for recurring plant-to-plant chemical runs.',
    prefill: 'Annual Contract: Mumbai–Gujarat Corridor • Monthly Volume TBD',
  },
  {
    title: 'Dedicated Fleet Allocation',
    detail: 'Exclusive 16–30 KL tankers locked to a single chemical grade.',
    prefill: 'Dedicated Fleet: SS-316L Insulated • 24/28 KL',
  },
  {
    title: 'Consignment Tracking Support',
    detail: 'Live GPS share link, gate ETA, or POD copy for an active load.',
    prefill: 'Tracking Inquiry: LR / Vehicle Number',
  },
];

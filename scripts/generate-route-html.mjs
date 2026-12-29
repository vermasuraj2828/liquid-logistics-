import fs from 'node:fs';
import path from 'node:path';

const ORIGIN = 'https://ssv-logistics.vercel.app';
const HERO_IMG = `${ORIGIN}/src/assets/images/hero-chemical-tanker.webp`;
const HERO_ALT =
  'SSV Logistics SS-316L stainless-steel chemical tanker truck for liquid chemical transport near JNPT port';
const MANIFOLD_IMG = `${ORIGIN}/src/assets/images/ss316l-tanker-manifold.webp`;
const MANIFOLD_ALT =
  'SSV Logistics polished SS-316L chemical tanker pressure manifold and valves';

const distDir = path.resolve(process.cwd(), 'dist');
const templatePath = path.join(distDir, 'index.html');

if (!fs.existsSync(templatePath)) {
  console.error('Missing dist/index.html. Run vite build first.');
  process.exit(1);
}

const template = fs.readFileSync(templatePath, 'utf8');

const NAV_LINKS = [
  { href: `${ORIGIN}/`, label: 'SSV Logistics Chemical Tanker Home' },
  { href: `${ORIGIN}/chemical-tanker-routes`, label: 'Chemical Tanker Routes & Capacity' },
  { href: `${ORIGIN}/chemical-transport-safety`, label: 'Chemical Transport Safety & PESO' },
  { href: `${ORIGIN}/about-ssv-logistics`, label: 'About SSV Logistics Bulk Chemical Carrier' },
  { href: `${ORIGIN}/chemical-logistics-blog`, label: 'Chemical Logistics Blog & Fleet Guides' },
  { href: `${ORIGIN}/contact-dispatch`, label: 'Contact Vashi Dispatch Hub' },
];

const BLOG_LINKS = [
  {
    href: `${ORIGIN}/chemical-logistics-blog/chemical-tanker-unloading-safety-checklist`,
    label: 'Bulk Chemical Tanker Unloading Safety Checklist',
  },
  {
    href: `${ORIGIN}/chemical-logistics-blog/ss-316l-vs-rubber-lined-chemical-tankers`,
    label: 'Choosing Between SS-316L Insulated and Rubber-Lined Tankers',
  },
  {
    href: `${ORIGIN}/chemical-logistics-blog/peso-trem-card-checklist-acid-dispatch`,
    label: 'PESO & TREM Card Checklist for Bulk Acid Dispatch',
  },
  {
    href: `${ORIGIN}/chemical-logistics-blog/geofencing-jnpt-tanker-turnaround-delays`,
    label: 'How Geofencing Cuts JNPT Port Turnaround Delays',
  },
  {
    href: `${ORIGIN}/chemical-logistics-blog/night-window-scheduling-nh48-vapi-ankleshwar`,
    label: 'Night-Window Scheduling on NH-48 to Vapi & Ankleshwar',
  },
  {
    href: `${ORIGIN}/chemical-logistics-blog/tanker-steaming-nitrogen-purging-protocol`,
    label: 'Steaming & Nitrogen Purging Between Incompatible Cargos',
  },
];

const sharedOverview = [
  'SSV Logistics operates from our 24/7 dispatch office in Vashi, Navi Mumbai and our dedicated staging yard at Taloja MIDC near JNPT Nhava Sheva. Our 16 to 30 KL stainless-steel fleet supports chemical manufacturers, port terminals, and specialty intermediate shippers across Maharashtra and Gujarat with predictable scheduling, transparent GPS visibility, and complete PESO safety compliance.',
  'Every liquid chemical dispatch undergoes documented pre-loading checks including hydrostatic test certificate verification, dome gasket and bottom-discharge valve inspection, steaming or dry nitrogen purge verification, cargo-specific TREM card and MSDS placement, and dual-SIM satellite telemetry activation.',
];

const routes = [
  {
    path: '/',
    ogType: 'website',
    title: 'Chemical Tanker Logistics Western India | SSV Logistics',
    description:
      'SSV Logistics provides PESO-approved SS-316L chemical tanker logistics and liquid chemical transport from JNPT and Taloja to Gujarat and Pune. Request a quote.',
    keywords: 'chemical tanker logistics, liquid chemical transport, SS-316L tanker fleet',
    image: HERO_IMG,
    imageAlt: HERO_ALT,
    h1: 'Dedicated Chemical Tanker Logistics Across Western India',
    intro:
      'SSV Logistics provides PESO-approved SS-316L tanker fleet capacity for safe liquid chemical transport linking JNPT Nhava Sheva and Taloja MIDC to Gujarat and Pune.',
    sections: [
      {
        h2: 'How do you track chemical tankers live?',
        p: 'Every dispatch runs dual-SIM satellite GPS telemetry with geofenced plant arrival alerts so receiving teams can schedule hose hookups, weighment, and lab sampling in advance without repeated phone calls. Automated corridor deviation monitoring keeps our Vashi dispatch team informed throughout every Gujarat and Maharashtra trip.',
      },
      {
        h2: 'Are your tankers PESO safety compliant?',
        p: 'Yes. Our SS-316L tanker fleet carries valid PESO licenses, annual hydrostatic test certificates, ultrasonic thickness logs, emergency bottom-discharge shut-off valves, spark arrestors, and TREM-equipped drivers endorsed by the RTO for hazardous goods transport.',
      },
      {
        h2: 'Which chemical tanker routes and capacities are available daily?',
        p: 'Daily scheduled corridors link Mumbai (JNPT and Taloja) to Dahej GIDC (24 KL / 28 KL, 8–10 hrs), Ankleshwar and Bharuch (20 KL / 25 KL, 7–9 hrs), Vapi GIDC (18 KL / 24 KL, 4–5 hrs), Pune Chakan and Kurkumbh (16 KL / 22 KL, 4–6 hrs), Hazira and Surat (25 KL / 30 KL, 6–8 hrs), Tarapur, and Mahad MIDC.',
      },
      ...sharedOverview.map((p, i) => ({
        h2:
          i === 0
            ? 'Why choose SSV Logistics for Western India chemical transport?'
            : 'What pre-loading checks happen before every dispatch?',
        p,
      })),
    ],
    faqs: [
      {
        question: 'Which chemical tanker logistics routes does SSV Logistics cover?',
        answer:
          'SSV Logistics operates daily liquid chemical transport connecting JNPT Nhava Sheva, Taloja MIDC, and Navi Mumbai TTC to Dahej, Ankleshwar, Vapi, Hazira, and Pune industrial belts.',
      },
      {
        question: 'How does SSV Logistics keep liquid chemical transport safe and on time?',
        answer:
          'Every SS-316L tanker fleet vehicle runs with live GPS telemetry, geofenced plant arrival alerts, PESO-certified hydrostatic testing, and TREM-equipped hazmat drivers.',
      },
    ],
  },
  {
    path: '/chemical-tanker-routes',
    ogType: 'website',
    title: 'Chemical Tanker Routes & Capacity | SSV Logistics',
    description:
      'Explore daily chemical tanker routes, capacities, and transit times on JNPT to Dahej, Vapi, and Pune bulk chemical transport corridors. Get a quote.',
    keywords: 'chemical tanker routes, JNPT to Dahej tanker, bulk chemical transport corridors',
    image: HERO_IMG,
    imageAlt: HERO_ALT,
    h1: 'Chemical Tanker Routes & Fleet Capacity',
    intro:
      'Daily scheduled chemical tanker routes and JNPT to Dahej tanker service operating out of JNPT Nhava Sheva, Taloja MIDC, and Navi Mumbai TTC across bulk chemical transport corridors.',
    sections: [
      {
        h2: 'Where do tankers load at the port?',
        p: 'Direct liquid berth staging at JNPT Nhava Sheva speeds up JNPT to Dahej tanker turnarounds while reducing idle demurrage and wait times outside terminal gates.',
      },
      {
        h2: 'Which daily chemical tanker routes cover Gujarat and Maharashtra?',
        p: 'We operate 7 daily bulk chemical transport corridors: Mumbai (JNPT / Taloja) to Dahej GIDC (365 km, 24/28 KL SS-316L Insulated, 8–10 hrs), Mumbai to Ankleshwar / Bharuch (330 km, 20/25 KL Multi-Compartment, 7–9 hrs), Navi Mumbai TTC to Vapi GIDC (175 km, 18/24 KL SS-304/SS-316L, 4–5 hrs), Mumbai to Pune Chakan and Kurkumbh (155 km, 16/22 KL Rubber-Lined, 4–6 hrs), Mumbai to Hazira / Surat (295 km, 25/30 KL Pressurized, 6–8 hrs), Taloja MIDC to Tarapur / Boisar (135 km, 18/24 KL, 3–4 hrs), and JNPT to Mahad / Roha MIDC (140 km, 16/20 KL Acid-Grade, 3–5 hrs).',
      },
      {
        h2: 'What tanker sizes can you book across Western India?',
        p: 'Our 16–30 KL fleet matches specific cargo reactivity, temperature retention, and unloading pressure across SS-316L insulated, multi-compartment, rubber-lined, acid-grade, and pressurized barrels.',
      },
      {
        h2: 'How do shippers reserve a recurring corridor slot?',
        p: sharedOverview[0],
      },
    ],
    faqs: [
      {
        question: 'Which daily chemical tanker routes operate from JNPT and Taloja?',
        answer:
          'We run 7 daily bulk chemical transport corridors including JNPT to Dahej tanker service, Ankleshwar, Vapi, Hazira, Pune (Chakan and Kurkumbh), Tarapur, and Mahad.',
      },
      {
        question: 'What tanker capacities are available across Western India corridors?',
        answer:
          'Fleet capacities range from 16 KL to 30 KL across SS-316L insulated, multi-compartment, rubber-lined, acid-grade, and pressurized tanker vessels.',
      },
    ],
  },
  {
    path: '/chemical-transport-safety',
    ogType: 'website',
    title: 'Chemical Transport Safety & PESO | SSV Logistics',
    description:
      'Review our chemical transport safety standards using PESO approved tankers, hydrostatic valve testing, TREM kits, and live GPS tanker tracking.',
    keywords: 'chemical transport safety, PESO approved tankers, GPS tanker tracking',
    image: MANIFOLD_IMG,
    imageAlt: MANIFOLD_ALT,
    h1: 'Chemical Transport Safety & PESO Telemetry Standards',
    intro:
      'Our chemical transport safety program combines PESO approved tankers, hydrostatic valve certification, and continuous GPS tanker tracking before and during every run.',
    sections: [
      {
        h2: 'How are PESO approved tankers tested for leaks?',
        p: 'Every barrel completes annual PESO hydrostatic certification, ultrasonic shell thickness checks, calibrated pressure-relief valve testing, spark arrestor verification, and emergency bottom-discharge shut-off valve inspection.',
      },
      {
        h2: 'How does live GPS tanker tracking protect cargo?',
        p: 'Dual-SIM satellite tracking, speed-governor enforcement, automated route deviation alarms, and live shareable ETA links allow receiving plants and our Vashi dispatch team to monitor every kilometer.',
      },
      {
        h2: 'Are drivers certified for hazardous chemical transport?',
        p: 'All drivers hold valid RTO hazardous-goods endorsements, carry cargo-specific TREM cards and MSDS sheets, follow mandatory rest intervals on NH-48 and the Expressway, and maintain emergency PPE readiness including chemical suits, eyewash kits, and dry-chemical fire extinguishers.',
      },
      {
        h2: 'What pre-dispatch checks occur before a tanker leaves Taloja?',
        p: sharedOverview[1],
      },
    ],
    faqs: [
      {
        question: 'How does SSV Logistics enforce chemical transport safety standards?',
        answer:
          'We operate PESO approved tankers verified with annual hydrostatic testing, ultrasonic thickness checks, spark arrestors, emergency shut-off valves, and RTO-endorsed hazmat drivers.',
      },
      {
        question: 'What pre-dispatch checks happen before a tanker leaves Taloja?',
        answer:
          'Dispatch teams complete a four-step audit covering barrel seal integrity, steaming or nitrogen purge logs, TREM and MSDS binders, and active GPS tanker tracking.',
      },
    ],
  },
  {
    path: '/about-ssv-logistics',
    ogType: 'website',
    title: 'About Our Bulk Chemical Carrier Fleet | SSV Logistics',
    description:
      'Meet SSV Logistics, a bulk chemical carrier delivering Navi Mumbai chemical logistics from Vashi and our Taloja MIDC tanker fleet with 16–30 KL capacity.',
    keywords: 'bulk chemical carrier, Navi Mumbai chemical logistics, Taloja MIDC tanker fleet',
    image: MANIFOLD_IMG,
    imageAlt: MANIFOLD_ALT,
    h1: 'Bulk Chemical Carrier Delivering Navi Mumbai Chemical Logistics',
    intro:
      'Operating from our Vashi dispatch hub and Taloja MIDC tanker fleet staging yard, SSV Logistics serves industrial plants across Western India with dedicated PESO-approved stainless-steel chemical tankers.',
    sections: [
      {
        h2: 'Where does SSV Logistics operate from?',
        p: 'Centralized 24/7 dispatch operates from Plot 42, Sector 19C, Vashi, Navi Mumbai 400705, paired with our dedicated wash-bay steaming and staging yard at Plot J-18, Taloja MIDC near JNPT Nhava Sheva.',
      },
      {
        h2: 'What cargo does this bulk chemical carrier haul?',
        p: 'Our 16–30 KL fleet handles bulk liquid chemicals, mineral acids, specialty solvents, organic intermediates, resins, and industrial monomers exclusively with segregated cleanliness logs between incompatible cargos.',
      },
      {
        h2: 'Which tanker configurations are maintained in our 16–30 KL fleet?',
        p: 'We maintain SS-316L insulated tankers (24/28 KL), SS-316L multi-compartment tankers (20/25 KL), SS-304 and SS-316L standard tankers (18/24 KL), and rubber-lined or pressurized acid-grade vessels (16–30 KL).',
      },
      {
        h2: 'Why trust our Navi Mumbai chemical logistics team?',
        p: sharedOverview[1],
      },
    ],
    faqs: [
      {
        question: 'Who is SSV Logistics and where do our operations run?',
        answer:
          'SSV Logistics is a bulk chemical carrier providing Navi Mumbai chemical logistics from our 24/7 Vashi dispatch hub and Taloja MIDC tanker fleet staging yard near JNPT.',
      },
      {
        question: 'What stainless-steel tanker configurations does the fleet maintain?',
        answer:
          'Our 16–30 KL fleet includes SS-316L insulated, multi-compartment, SS-304/SS-316L standard, acid-grade rubber-lined, and pressurized liquid chemical tankers.',
      },
    ],
  },
  {
    path: '/chemical-logistics-blog',
    ogType: 'website',
    title: 'Chemical Logistics Blog & Fleet Guides | SSV Logistics',
    description:
      'Read the SSV Logistics chemical logistics blog for practical tanker fleet operations tips, PESO compliance guides, and Western India route intelligence.',
    keywords: 'chemical logistics blog, tanker fleet operations, PESO compliance guides',
    image: MANIFOLD_IMG,
    imageAlt: MANIFOLD_ALT,
    h1: 'Chemical Logistics Blog & Tanker Fleet Operations',
    intro:
      'Practical tanker fleet operations guides, PESO compliance guides, and route intelligence from our Vashi chemical logistics desk.',
    sections: [
      {
        h2: 'What topics are covered in the SSV Logistics chemical logistics blog?',
        p: 'Our operations desk publishes field briefings on SS-316L insulated versus rubber-lined tanker selection, PESO and TREM card audit checklists for bulk acid dispatch, plant receiving bay unloading safety, dual-SIM GPS geofencing at JNPT Nhava Sheva, NH-48 night-window dispatch planning to Vapi and Ankleshwar, and Taloja wash-bay steaming and nitrogen purging protocols.',
      },
      {
        h2: 'Who writes these tanker fleet operations briefings?',
        p: 'Every guide reflects day-to-day chemical transport procedures used by our Vashi dispatch coordinators and Taloja MIDC staging supervisors supporting Gujarat and Maharashtra manufacturing clusters.',
      },
      {
        h2: 'How do these guides help chemical shippers reduce delays?',
        p: sharedOverview[0],
      },
    ],
    faqs: [
      {
        question: 'What topics are covered in the SSV Logistics chemical logistics blog?',
        answer:
          'Our field briefings cover tanker fleet operations, SS-316L barrel engineering, PESO compliance guides, GPS geofencing, NH-48 night scheduling, and wash bay purity protocols.',
      },
    ],
  },
  {
    path: '/chemical-logistics-blog/chemical-tanker-unloading-safety-checklist',
    ogType: 'article',
    title: 'Bulk Chemical Tanker Unloading Guide | SSV Logistics',
    description:
      'Follow this chemical tanker unloading safety checklist covering earthing clamps, nitrogen pressure checks, PPE zones, and sampling at receiving bays.',
    keywords: 'chemical tanker unloading, unloading safety checklist, bulk chemical receiving bay',
    image: HERO_IMG,
    imageAlt: HERO_ALT,
    h1: 'Preparing Plant Receiving Bays for Safe Bulk Tanker Unloading',
    intro:
      'A step-by-step unloading safety checklist covering grounding, hose inspection, lab sampling, and emergency eyewash readiness at plant bays.',
    sections: [
      {
        h2: 'How should plants prepare a receiving bay for safe chemical tanker unloading?',
        p: 'Prepare a bulk chemical receiving bay for safe chemical tanker unloading by wheel-chocking the vehicle, switching off the master engine kill switch, attaching a verified static earthing clamp, confirming receiving tank ullage, checking hose coupling compatibility, and clearing the PPE exclusion zone before opening any dome seal or bottom-discharge valve.',
      },
      {
        h2: 'What checks prevent transfer delays during the first ten minutes?',
        p: 'Most minor liquid transfer delays and spill risks happen right after gate-in when hose connections, dip samples, and valve lineups are rushed. Operators should match seal numbers against the dispatch manifest, draw quality-control samples in compatible glassware, and pressure-test flexible hoses for flange weeping prior to pumping or nitrogen unloading.',
      },
      {
        h2: 'How should teams finish unloading and release the tanker?',
        p: 'Once discharge is complete, purge transfer lines cleanly before uncoupling, confirm valve caps are secured, record final weighbridge tare weights, and sign the proof-of-delivery copy so the tanker departs on schedule for its next turnaround at Taloja MIDC or JNPT. Maintaining clear eyewash stations and dry-chemical fire extinguishers throughout active transfer ensures rapid emergency readiness.',
      },
    ],
    faqs: [
      {
        question: 'How should plants prepare a receiving bay for safe chemical tanker unloading?',
        answer:
          'Wheel-chock the tanker, switch off the engine master kill, verify static earthing, confirm receiving tank ullage and compatible hoses, and clear the PPE exclusion zone before opening valves.',
      },
    ],
  },
  {
    path: '/chemical-logistics-blog/ss-316l-vs-rubber-lined-chemical-tankers',
    ogType: 'article',
    title: 'SS-316L vs Rubber-Lined Tankers | SSV Logistics',
    description:
      'Compare SS-316L insulated and rubber-lined chemical tankers by reactivity, loading temperature, and unloading pressure for Mumbai to Dahej routes.',
    keywords: 'SS-316L chemical tanker, rubber-lined tanker, Mumbai to Dahej tanker',
    image: MANIFOLD_IMG,
    imageAlt: MANIFOLD_ALT,
    h1: 'Choosing Between SS-316L Insulated and Rubber-Lined Tankers',
    intro:
      'How cargo reactivity, loading temperature, and unloading pressure dictate barrel selection for Mumbai-to-Dahej chemical runs.',
    sections: [
      {
        h2: 'When should shippers choose SS-316L insulated vs rubber-lined chemical tankers?',
        p: 'Choose an SS-316L insulated chemical tanker for specialty solvents, organic intermediates, and temperature-sensitive monomers, and choose a rubber-lined tanker for strong mineral acids such as hydrochloric acid or ferric chloride that attack stainless steel.',
      },
      {
        h2: 'Why does metallurgy matter on Mumbai to Dahej routes?',
        p: 'Molybdenum content in SS-316L resists pitting corrosion while external glass-wool cladding minimizes thermal drift across an 8 to 10 hour overnight run to Dahej GIDC. Selecting the wrong vessel risks corrosion contamination, unloading delays, or rejected batches at plant receiving gates.',
      },
      {
        h2: 'What cargo details help dispatch assign the correct barrel?',
        p: 'Share exact product grade, pH and chloride concentration, specific gravity, loading temperature, and nitrogen-blanketing requirements when requesting a quote. Rubber-lined tankers also undergo spark testing before dispatch to verify zero pinholes or flange seepage.',
      },
      {
        h2: 'How quickly can SSV Logistics match vessel metallurgy to your load?',
        p: 'Our Vashi dispatch hub reviews MSDS compatibility records and assigns the right 16 to 30 KL stainless-steel or rubber-lined tanker from Taloja MIDC within two hours, complete with prior-cargo wash certificates, dual-SIM GPS tracking links, and PESO-verified valves before loading begins.',
      },
    ],
    faqs: [
      {
        question: 'When should shippers choose SS-316L insulated vs rubber-lined chemical tankers?',
        answer:
          'Use SS-316L insulated tankers for solvents and temperature-sensitive organic intermediates, and specify rubber-lined vessels for strong mineral acids like hydrochloric acid.',
      },
    ],
  },
  {
    path: '/chemical-logistics-blog/peso-trem-card-checklist-acid-dispatch',
    ogType: 'article',
    title: 'PESO & TREM Card Acid Checklist | SSV Logistics',
    description:
      'Use this PESO and TREM card checklist for bulk acid dispatch covering hydrostatic certificates, hazard placards, and JNPT terminal audits.',
    keywords: 'PESO TREM card checklist, bulk acid dispatch, JNPT terminal compliance',
    image: MANIFOLD_IMG,
    imageAlt: MANIFOLD_ALT,
    h1: 'PESO & TREM Card Checklist for Bulk Acid Dispatch',
    intro:
      'Essential pre-loading documentation and emergency valve inspections required at Taloja MIDC and JNPT terminals.',
    sections: [
      {
        h2: 'Which documents are mandatory on a PESO and TREM card checklist for acid dispatch?',
        p: 'Every bulk acid dispatch requires a valid PESO license, annual hydrostatic test report, ultrasonic thickness certificate, calibrated pressure-relief documentation, cargo-specific TREM card, MSDS sheet, and the driver’s RTO hazardous-goods endorsement.',
      },
      {
        h2: 'Why do JNPT and MIDC terminals audit hazard placards before loading?',
        p: 'Terminal security teams at JNPT Nhava Sheva and major MIDC plants enforce documentary and placard audits before authorizing bulk acid loading. A single expired renewal date or mismatched UN hazard diamond can stall a tanker for an entire shift.',
      },
      {
        h2: 'How does SSV Logistics prepare each vehicle before leaving Taloja?',
        p: 'Before leaving the Taloja staging yard, dispatchers cross-check the consignment UN number against the onboard TREM card, MSDS binder, emergency contact sheet, and cab spill-neutralization kit so drivers and receiving safety officers share one emergency protocol.',
      },
      {
        h2: 'What safety equipment stays onboard throughout transit?',
        p: 'Every acid-grade tanker carries calibrated dry-chemical fire extinguishers, portable eyewash bottles, full chemical-resistant PPE suits, wheel chocks, spark arrestors, and emergency bottom-discharge shut-off valves. Digital certificate copies are shared with plant gates prior to arrival to speed up security clearance.',
      },
    ],
    faqs: [
      {
        question: 'Which documents are mandatory on a PESO and TREM card checklist for acid dispatch?',
        answer:
          'Carry a valid PESO license, hydrostatic test report, ultrasonic thickness log, matching UN hazard diamonds, TREM card, MSDS sheet, and RTO hazmat driver endorsement.',
      },
    ],
  },
  {
    path: '/chemical-logistics-blog/geofencing-jnpt-tanker-turnaround-delays',
    ogType: 'article',
    title: 'Geofencing Cuts JNPT Tanker Delays | SSV Logistics',
    description:
      'See how dual-SIM GPS geofencing cuts JNPT port turnaround delays by sending 25 km and 5 km arrival alerts to chemical plant receiving teams.',
    keywords: 'GPS geofencing tankers, JNPT port turnaround, chemical delivery ETA',
    image: HERO_IMG,
    imageAlt: HERO_ALT,
    h1: 'How Geofencing Cuts JNPT Port Turnaround Delays',
    intro:
      'Automated gate-arrival alerts help plant receiving teams schedule hose hookups before the tanker reaches the bay.',
    sections: [
      {
        h2: 'How does GPS geofencing reduce JNPT port turnaround delays for chemical tankers?',
        p: 'GPS geofencing reduces JNPT port turnaround delays by sending automated 25 km and 5 km arrival alerts so plant crews prepare hose hookups, clear bay traffic, and stage lab sampling jars before the tanker reaches the receiving bay.',
      },
      {
        h2: 'Why do port-to-plant chemical deliveries lose time outside gates?',
        p: 'Liquid logistics often loses more hours waiting outside terminal gates and weighbridges than moving on the highway. When receiving teams lack predictable arrival visibility, tank farms defer preparation until gate-in.',
      },
      {
        h2: 'What telemetry visibility do SSV Logistics customers receive?',
        p: 'Dual-SIM satellite trackers configured around JNPT liquid berths, Taloja MIDC, and Gujarat GIDC zones share live ETA links directly with plant coordinators while alerting the Vashi operations desk to any unscheduled highway halt or corridor deviation.',
      },
      {
        h2: 'How do shippers act on automated arrival alerts?',
        p: 'Dispatch coordinators receive browser-based ETA updates at dispatch, midway along NH-48 or the Mumbai-Pune Expressway, and within 25 km and 5 km of the receiving gate. This eliminates repeated status phone calls, lowers detention billing, and keeps continuous chemical plants running on schedule.',
      },
    ],
    faqs: [
      {
        question: 'How does GPS geofencing reduce JNPT port turnaround delays for chemical tankers?',
        answer:
          'Automated 25 km and 5 km approach geofences notify plant coordinators ahead of arrival so hose hookups, weighbridges, and QC sampling teams are ready on gate-in.',
      },
    ],
  },
  {
    path: '/chemical-logistics-blog/night-window-scheduling-nh48-vapi-ankleshwar',
    ogType: 'article',
    title: 'NH-48 Night Chemical Dispatch Guide | SSV Logistics',
    description:
      'Learn how night-window scheduling on NH-48 avoids Thane congestion and keeps 24 KL deliveries to Vapi and Ankleshwar on predictable 7–9 hour runs.',
    keywords: 'NH-48 chemical transport, Vapi Ankleshwar tanker, night-window dispatch',
    image: HERO_IMG,
    imageAlt: HERO_ALT,
    h1: 'Night-Window Scheduling on NH-48 to Vapi & Ankleshwar',
    intro:
      'Avoiding daytime urban congestion around Thane and Vasai keeps 24 KL chemical deliveries within predictable 7–9 hour windows.',
    sections: [
      {
        h2: 'Why is night-window scheduling faster for NH-48 chemical transport to Gujarat?',
        p: 'Night-window scheduling keeps NH-48 chemical transport on predictable 7 to 9 hour transit times by clearing Thane, Ghodbunder, and Vasai creek traffic before daytime urban congestion begins.',
      },
      {
        h2: 'How do evening departures improve product quality and plant scheduling?',
        p: 'Lower ambient night temperatures reduce idling thermal gain inside insulated SS-316L barrels, helping temperature-sensitive monomers and solvents arrive in spec for continuous-process plants in Vapi, Bharuch, and Ankleshwar.',
      },
      {
        h2: 'How are driver rest and unloading safety managed on night runs?',
        p: 'Drivers depart rested with mandatory stops pre-mapped inside lit, secure parking plazas along the corridor for tire, valve, and placard checks, arriving outside GIDC gates shortly after morning shift handover for daylight sampling and unloading.',
      },
      {
        h2: 'Which Gujarat corridors benefit most from evening departures?',
        p: 'Overnight dispatch windows deliver the strongest reliability gains on Mumbai to Dahej GIDC (365 km), Ankleshwar and Bharuch (330 km), Hazira and Surat (295 km), and Vapi GIDC (175 km). Shippers booking recurring weekly slots can lock dedicated SS-316L tanker departure windows directly with our Vashi desk.',
      },
    ],
    faqs: [
      {
        question: 'Why is night-window scheduling faster for NH-48 chemical transport to Gujarat?',
        answer:
          'Evening departures clear Thane and Vasai congestion early, keeping 20 KL and 25 KL deliveries to Vapi and Ankleshwar on consistent 7 to 9 hour runs with daylight plant unloading.',
      },
    ],
  },
  {
    path: '/chemical-logistics-blog/tanker-steaming-nitrogen-purging-protocol',
    ogType: 'article',
    title: 'Tanker Steaming & Nitrogen Purging | SSV Logistics',
    description:
      'Explore our Taloja wash bay protocol for steaming, drying, and nitrogen purging between incompatible chemical cargos for zero-contamination loads.',
    keywords: 'tanker nitrogen purging, chemical tanker cleaning, Taloja wash bay',
    image: MANIFOLD_IMG,
    imageAlt: MANIFOLD_ALT,
    h1: 'Steaming & Nitrogen Purging Between Incompatible Cargos',
    intro:
      'Inside our Taloja wash bay protocol for zero-contamination turnarounds between solvents, resins, and specialty intermediates.',
    sections: [
      {
        h2: 'How does steaming and nitrogen purging prevent chemical cargo contamination?',
        p: 'Steaming removes residual resin or solvent films from tanker walls, baffles, and manifold piping, while dry nitrogen purging displaces moisture and oxygen to prevent cross-contamination or unwanted reactions with sensitive chemical cargos.',
      },
      {
        h2: 'What happens inside the Taloja MIDC wash bay between incompatible loads?',
        p: 'Tankers undergo segregated wash cycles matched to the outgoing chemical group. After internal draining, high-pressure rotary heads clean the dome, shell, baffles, and discharge lines, followed by live steaming and hot-air drying.',
      },
      {
        h2: 'What purity proof does the shipper receive at loading?',
        p: 'Every cleaned tanker departs our Taloja staging yard with a signed wash, dryness, and purge log ready for quality-control inspection before loading hydroscopic or flammable intermediates.',
      },
      {
        h2: 'When should shippers request dedicated single-grade tanker allocation?',
        p: 'High-purity monomers, pharma-grade solvents, and reactive resins benefit from dedicated single-product SS-316L tankers that eliminate repeated solvent changeovers and wash-bay downtime. Our dispatch team structures monthly or annual dedicated fleet contracts tailored to recurring JNPT, Taloja, Pune, and Gujarat plant production schedules.',
      },
    ],
    faqs: [
      {
        question: 'How does steaming and nitrogen purging prevent chemical cargo contamination?',
        answer:
          'Controlled steaming strips residual films from barrel surfaces and lines, and dry nitrogen purging lowers moisture and oxygen before sensitive chemical loading.',
      },
    ],
  },
  {
    path: '/contact-dispatch',
    ogType: 'website',
    title: 'Chemical Tanker Freight Quote Mumbai | SSV Logistics',
    description:
      'Get a chemical tanker freight quote in 2 hours. Contact our Vashi dispatch hub or Taloja yard for bulk chemical transport booking and annual contracts.',
    keywords: 'chemical tanker freight quote, Vashi dispatch hub, bulk chemical transport booking',
    image: HERO_IMG,
    imageAlt: HERO_ALT,
    h1: 'Request a Chemical Tanker Freight Quote in Mumbai',
    intro:
      'Contact our Vashi dispatch hub or Taloja MIDC yard for bulk chemical transport booking, annual rate contracts, and live consignment tracking.',
    sections: [
      {
        h2: 'How do I reach the Vashi dispatch hub?',
        p: 'Our head office is located at Plot 42, Sector 19C, Vashi, Navi Mumbai, Maharashtra 400705. Call +91 22 4890 3140 or email dispatch@svlogistics.in for spot tanker bookings, rate quotes, and annual contract inquiries with a 2-hour dispatch response.',
      },
      {
        h2: 'Where is the Taloja MIDC and JNPT staging yard?',
        p: 'Our 24/7 fleet staging and cleaning yard operates at Plot J-18, Taloja Industrial Area, Panvel, Navi Mumbai 410208. Call the yard desk directly at +91 22 4890 3199 for bay turnarounds, wash certificates, and active gate status.',
      },
      {
        h2: 'How do I start bulk chemical transport booking or tracking?',
        p: 'Share your company name, phone or email, route corridor, chemical grade, and required tanker capacity (16–30 KL). Our Vashi dispatch team confirms barrel availability, PESO compliance paperwork, and estimated transit time within 2 hours.',
      },
      {
        h2: 'Which inquiry types does the dispatch desk handle daily?',
        p: 'We support same-day spot tanker booking from JNPT or Taloja, annual rate contracts for recurring Gujarat and Pune runs, dedicated single-grade SS-316L fleet allocation, and live GPS consignment tracking links for active loads.',
      },
    ],
    faqs: [
      {
        question: 'How fast can I get a chemical tanker freight quote from Mumbai?',
        answer:
          'Our Vashi dispatch hub responds to every chemical tanker freight quote request within 2 hours during day or night operations for spot and contract loads.',
      },
      {
        question: 'How do I reach the Vashi office or Taloja yard for transport booking?',
        answer:
          'Call +91 22 4890 3140 or email dispatch@svlogistics.in for bulk chemical transport booking, or contact the 24/7 Taloja MIDC yard desk at +91 22 4890 3199.',
      },
    ],
  },
];

function escapeAttr(value) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;');
}

function escapeHtml(value) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

function buildStructuredData(route) {
  const canonicalUrl = `${ORIGIN}${route.path}`;
  const organization = {
    '@type': 'Organization',
    '@id': `${ORIGIN}/#organization`,
    name: 'SSV Logistics',
    url: `${ORIGIN}/`,
    logo: HERO_IMG,
    image: HERO_IMG,
    description:
      'SSV Logistics provides PESO-approved SS-316L chemical tanker logistics and liquid chemical transport from JNPT and Taloja to Gujarat and Pune.',
    telephone: '+91-22-4890-3140',
    email: 'dispatch@svlogistics.in',
    areaServed: ['Maharashtra', 'Gujarat', 'India'],
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Plot 42, Sector 19C, Vashi',
      addressLocality: 'Navi Mumbai',
      addressRegion: 'Maharashtra',
      postalCode: '400705',
      addressCountry: 'IN',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+91-22-4890-3140',
      email: 'dispatch@svlogistics.in',
      contactType: 'customer service',
      areaServed: 'IN',
      availableLanguage: ['English', 'Hindi'],
    },
  };

  const graph = [organization];
  if (route.ogType === 'article') {
    graph.push({
      '@type': 'Article',
      headline: route.h1,
      description: route.description,
      image: route.image,
      author: { '@type': 'Organization', name: 'SSV Logistics' },
      publisher: { '@id': `${ORIGIN}/#organization` },
      mainEntityOfPage: canonicalUrl,
      keywords: route.keywords,
    });
  }
  if (route.faqs?.length) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: route.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
}

function buildPrerenderBody(route) {
  const navHtml = NAV_LINKS.map(
    (link) => `<a href="${escapeAttr(link.href)}">${escapeHtml(link.label)}</a>`
  ).join(' ');
  const blogLinksHtml = BLOG_LINKS.map(
    (link) => `<li><a href="${escapeAttr(link.href)}">${escapeHtml(link.label)}</a></li>`
  ).join('');
  const sectionsHtml = route.sections
    .map(
      (section) =>
        `<section><h2>${escapeHtml(section.h2)}</h2><p>${escapeHtml(section.p)}</p></section>`
    )
    .join('');

  return `<header><nav aria-label="Primary navigation">${navHtml}</nav></header><main><h1>${escapeHtml(route.h1)}</h1><p>${escapeHtml(route.intro)}</p><img src="${escapeAttr(route.image)}" alt="${escapeAttr(route.imageAlt)}" width="800" height="600" />${sectionsHtml}<section><h2>Chemical Logistics Field Guides</h2><ul>${blogLinksHtml}</ul></section></main><footer><p>© 2026 SSV Logistics · Plot 42, Sector 19C, Vashi, Navi Mumbai 400705 · <a href="tel:+912248903140">+91 22 4890 3140</a> · <a href="mailto:dispatch@svlogistics.in">dispatch@svlogistics.in</a></p><nav aria-label="Footer navigation">${navHtml}</nav></footer>`;
}

for (const route of routes) {
  const canonicalUrl = `${ORIGIN}${route.path}`;
  const safeTitle = escapeHtml(route.title);
  const safeTitleAttr = escapeAttr(route.title);
  const safeDesc = escapeAttr(route.description);
  const safeKeywords = escapeAttr(route.keywords);
  const safeImage = escapeAttr(route.image);
  const safeImageAlt = escapeAttr(route.imageAlt);
  const jsonLd = buildStructuredData(route);
  const prerenderHtml = buildPrerenderBody(route);

  const html = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
      `<meta name="description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+name="keywords"\s+content="[^"]*"\s*\/>/,
      `<meta name="keywords" content="${safeKeywords}" />`
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
      `<link rel="canonical" href="${escapeAttr(canonicalUrl)}" />`
    )
    .replace(
      /<meta\s+property="og:type"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:type" content="${route.ogType}" />`
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:url" content="${escapeAttr(canonicalUrl)}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:title" content="${safeTitleAttr}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+property="og:image"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:image" content="${safeImage}" />`
    )
    .replace(
      /<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:image:alt" content="${safeImageAlt}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:title" content="${safeTitleAttr}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:image" content="${safeImage}" />`
    )
    .replace(
      /<meta\s+name="twitter:image:alt"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:image:alt" content="${safeImageAlt}" />`
    )
    .replace(
      /<script id="ssv-structured-data" type="application\/ld\+json">[\s\S]*?<\/script>/,
      `<script id="ssv-structured-data" type="application/ld+json">${jsonLd}</script>`
    )
    .replace('<div id="root"></div>', `<div id="root">${prerenderHtml}</div>`);

  const targetFile =
    route.path === '/'
      ? path.join(distDir, 'index.html')
      : path.join(distDir, route.path.replace(/^\/+/, ''), 'index.html');

  fs.mkdirSync(path.dirname(targetFile), { recursive: true });
  fs.writeFileSync(targetFile, html, 'utf8');
}

// Verify sitemap.xml contains every single generated canonical URL
const sitemapPath = path.join(distDir, 'sitemap.xml');
if (fs.existsSync(sitemapPath)) {
  const sitemapXml = fs.readFileSync(sitemapPath, 'utf8');
  const missing = routes
    .map((r) => `${ORIGIN}${r.path}`)
    .filter((url) => !sitemapXml.includes(`<loc>${url}</loc>`));
  if (missing.length > 0) {
    console.error('Sitemap missing routes:', missing);
    process.exit(1);
  }
}

// Generate a clean true 404 page with noindex, follow and no canonical pointing to "/"
const notFoundNavHtml = NAV_LINKS.map(
  (link) => `<a href="${escapeAttr(link.href)}">${escapeHtml(link.label)}</a>`
).join(' ');
const notFoundListHtml = NAV_LINKS.map(
  (link) => `<li><a href="${escapeAttr(link.href)}">${escapeHtml(link.label)}</a></li>`
).join('');
const notFoundBody = `<header><nav aria-label="Primary navigation">${notFoundNavHtml}</nav></header><main><h1>404 — This dispatch route does not exist.</h1><p>The requested SSV Logistics URL could not be found. It may have moved to a clean URL or been mistyped.</p><p><a href="${ORIGIN}/">Return Home</a> · <a href="${ORIGIN}/chemical-tanker-routes">Explore Tanker Routes</a></p><section><h2>Valid SSV Logistics pages</h2><ul>${notFoundListHtml}</ul></section><section><h2>24/7 Dispatch Help</h2><p><a href="tel:+912248903140">+91 22 4890 3140</a> · <a href="mailto:dispatch@svlogistics.in">dispatch@svlogistics.in</a></p></section></main><footer><p>© 2026 SSV Logistics · Plot 42, Sector 19C, Vashi, Navi Mumbai 400705</p></footer>`;
const notFoundDesc =
  'The requested SSV Logistics page URL could not be found. Browse our chemical tanker routes, safety standards, blog guides, or contact dispatch.';
const notFoundHtml = template
  .replace(/<title>[\s\S]*?<\/title>/, '<title>404 — Page Not Found | SSV Logistics</title>')
  .replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
    `<meta name="description" content="${notFoundDesc}" />`
  )
  .replace(/\s*<meta\s+name="keywords"\s+content="[^"]*"\s*\/>/, '')
  .replace(
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/>/,
    '<meta name="robots" content="noindex, follow" />'
  )
  .replace(/\s*<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/, '')
  .replace(/\s*<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/, '')
  .replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
    '<meta property="og:title" content="404 — Page Not Found | SSV Logistics" />'
  )
  .replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:description" content="${notFoundDesc}" />`
  )
  .replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
    '<meta name="twitter:title" content="404 — Page Not Found | SSV Logistics" />'
  )
  .replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:description" content="${notFoundDesc}" />`
  )
  .replace(
    /\s*<script id="ssv-structured-data" type="application\/ld\+json">[\s\S]*?<\/script>/,
    ''
  )
  .replace('<div id="root"></div>', `<div id="root">${notFoundBody}</div>`);

fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf8');

console.log(`Pre-rendered ${routes.length} complete SEO HTML pages + 404.html and verified sitemap parity.`);

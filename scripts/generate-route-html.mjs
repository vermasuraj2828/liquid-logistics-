import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');
const templatePath = path.join(distDir, 'index.html');

if (!fs.existsSync(templatePath)) {
  console.error('Missing dist/index.html. Run vite build first.');
  process.exit(1);
}

const template = fs.readFileSync(templatePath, 'utf8');

const routes = [
  {
    path: '/chemical-tanker-routes',
    title: 'Chemical Tanker Routes & Capacity | SSV Logistics',
    description:
      'Explore daily chemical tanker routes, capacities, and transit times on JNPT to Dahej, Vapi, and Pune bulk chemical transport corridors. Get a quote.',
    keywords: 'chemical tanker routes, JNPT to Dahej tanker, bulk chemical transport corridors',
  },
  {
    path: '/chemical-transport-safety',
    title: 'Chemical Transport Safety & PESO | SSV Logistics',
    description:
      'Review our chemical transport safety standards using PESO approved tankers, hydrostatic valve testing, TREM kits, and live GPS tanker tracking.',
    keywords: 'chemical transport safety, PESO approved tankers, GPS tanker tracking',
  },
  {
    path: '/about-ssv-logistics',
    title: 'About Our Bulk Chemical Carrier Fleet | SSV Logistics',
    description:
      'Meet SSV Logistics, a bulk chemical carrier delivering Navi Mumbai chemical logistics from Vashi and our Taloja MIDC tanker fleet with 16–30 KL capacity.',
    keywords: 'bulk chemical carrier, Navi Mumbai chemical logistics, Taloja MIDC tanker fleet',
  },
  {
    path: '/chemical-logistics-blog',
    title: 'Chemical Logistics Blog & Fleet Guides | SSV Logistics',
    description:
      'Read the SSV Logistics chemical logistics blog for practical tanker fleet operations tips, PESO compliance guides, and Western India route intelligence.',
    keywords: 'chemical logistics blog, tanker fleet operations, PESO compliance guides',
  },
  {
    path: '/chemical-logistics-blog/ss-316l-vs-rubber-lined-chemical-tankers',
    title: 'SS-316L vs Rubber-Lined Tankers | SSV Logistics',
    description:
      'Compare SS-316L insulated and rubber-lined chemical tankers by reactivity, loading temperature, and unloading pressure for Mumbai to Dahej routes.',
    keywords: 'SS-316L chemical tanker, rubber-lined tanker, Mumbai to Dahej tanker',
  },
  {
    path: '/chemical-logistics-blog/peso-trem-card-checklist-acid-dispatch',
    title: 'PESO & TREM Card Acid Checklist | SSV Logistics',
    description:
      'Use this PESO and TREM card checklist for bulk acid dispatch covering hydrostatic certificates, hazard placards, and JNPT terminal audits.',
    keywords: 'PESO TREM card checklist, bulk acid dispatch, JNPT terminal compliance',
  },
  {
    path: '/chemical-logistics-blog/geofencing-jnpt-tanker-turnaround-delays',
    title: 'Geofencing Cuts JNPT Tanker Delays | SSV Logistics',
    description:
      'See how dual-SIM GPS geofencing cuts JNPT port turnaround delays by sending 25 km and 5 km arrival alerts to chemical plant receiving teams.',
    keywords: 'GPS geofencing tankers, JNPT port turnaround, chemical delivery ETA',
  },
  {
    path: '/chemical-logistics-blog/night-window-scheduling-nh48-vapi-ankleshwar',
    title: 'NH-48 Night Chemical Dispatch Guide | SSV Logistics',
    description:
      'Learn how night-window scheduling on NH-48 avoids Thane congestion and keeps 24 KL deliveries to Vapi and Ankleshwar on predictable 7–9 hour runs.',
    keywords: 'NH-48 chemical transport, Vapi Ankleshwar tanker, night-window dispatch',
  },
  {
    path: '/chemical-logistics-blog/tanker-steaming-nitrogen-purging-protocol',
    title: 'Tanker Steaming & Nitrogen Purging | SSV Logistics',
    description:
      'Explore our Taloja wash bay protocol for steaming, drying, and nitrogen purging between incompatible chemical cargos for zero-contamination loads.',
    keywords: 'tanker nitrogen purging, chemical tanker cleaning, Taloja wash bay',
  },
  {
    path: '/chemical-logistics-blog/chemical-tanker-unloading-safety-checklist',
    title: 'Bulk Chemical Tanker Unloading Guide | SSV Logistics',
    description:
      'Follow this chemical tanker unloading safety checklist covering earthing clamps, nitrogen pressure checks, PPE zones, and sampling at receiving bays.',
    keywords: 'chemical tanker unloading, unloading safety checklist, bulk chemical receiving bay',
  },
  {
    path: '/contact-dispatch',
    title: 'Chemical Tanker Freight Quote Mumbai | SSV Logistics',
    description:
      'Get a chemical tanker freight quote in 2 hours. Contact our Vashi dispatch hub or Taloja yard for bulk chemical transport booking and annual contracts.',
    keywords: 'chemical tanker freight quote, Vashi dispatch hub, bulk chemical transport booking',
  },
];

function escapeAttr(value) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;');
}

for (const route of routes) {
  const safeTitle = route.title.replaceAll('&', '&amp;');
  const safeTitleAttr = escapeAttr(route.title);
  const safeDesc = escapeAttr(route.description);
  const safeKeywords = escapeAttr(route.keywords);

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
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:title" content="${safeTitleAttr}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:title" content="${safeTitleAttr}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:description" content="${safeDesc}" />`
    );

  const outDir = path.join(distDir, route.path.replace(/^\/+/, ''));
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
}

console.log(`Generated ${routes.length} unique route HTML pages in dist/.`);

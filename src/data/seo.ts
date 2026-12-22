import type { BlogArticle, PageId } from './logistics';

export const SITE_ORIGIN = 'https://ssv-logistics.vercel.app';
export const DEFAULT_OG_IMAGE = `${SITE_ORIGIN}/src/assets/images/hero-chemical-tanker.webp`;
export const DEFAULT_OG_IMAGE_ALT =
  'SSV Logistics SS-316L stainless-steel chemical tanker truck for liquid chemical transport near JNPT port';

export interface FaqItem {
  question: string;
  answer: string;
}

export interface PageSeoConfig {
  id: PageId;
  path: string;
  title: string;
  description: string;
  mainKeyword: string;
  relatedKeywords: [string, string];
  image?: string;
  imageAlt?: string;
  faqs: FaqItem[];
}

export interface ResolvedRoute {
  page: PageId;
  articleSlug: string | null;
  canonicalPath: string;
  isNotFound: boolean;
}

export const PAGE_PATHS: Record<PageId, string> = {
  home: '/',
  routes: '/chemical-tanker-routes',
  safety: '/chemical-transport-safety',
  about: '/about-ssv-logistics',
  blog: '/chemical-logistics-blog',
  contact: '/contact-dispatch',
};

export const PAGE_SEO: Record<PageId, PageSeoConfig> = {
  home: {
    id: 'home',
    path: PAGE_PATHS.home,
    title: 'Chemical Tanker Logistics Western India | SSV Logistics',
    description:
      'SSV Logistics provides PESO-approved SS-316L chemical tanker logistics and liquid chemical transport from JNPT and Taloja to Gujarat and Pune. Request a quote.',
    mainKeyword: 'chemical tanker logistics',
    relatedKeywords: ['liquid chemical transport', 'SS-316L tanker fleet'],
    image: DEFAULT_OG_IMAGE,
    imageAlt: DEFAULT_OG_IMAGE_ALT,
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
  routes: {
    id: 'routes',
    path: PAGE_PATHS.routes,
    title: 'Chemical Tanker Routes & Capacity | SSV Logistics',
    description:
      'Explore daily chemical tanker routes, capacities, and transit times on JNPT to Dahej, Vapi, and Pune bulk chemical transport corridors. Get a quote.',
    mainKeyword: 'chemical tanker routes',
    relatedKeywords: ['JNPT to Dahej tanker', 'bulk chemical transport corridors'],
    image: DEFAULT_OG_IMAGE,
    imageAlt: DEFAULT_OG_IMAGE_ALT,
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
  safety: {
    id: 'safety',
    path: PAGE_PATHS.safety,
    title: 'Chemical Transport Safety & PESO | SSV Logistics',
    description:
      'Review our chemical transport safety standards using PESO approved tankers, hydrostatic valve testing, TREM kits, and live GPS tanker tracking.',
    mainKeyword: 'chemical transport safety',
    relatedKeywords: ['PESO approved tankers', 'GPS tanker tracking'],
    image: `${SITE_ORIGIN}/src/assets/images/ss316l-tanker-manifold.webp`,
    imageAlt: 'SSV Logistics polished SS-316L chemical tanker pressure manifold and valves',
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
  about: {
    id: 'about',
    path: PAGE_PATHS.about,
    title: 'About Our Bulk Chemical Carrier Fleet | SSV Logistics',
    description:
      'Meet SSV Logistics, a bulk chemical carrier delivering Navi Mumbai chemical logistics from Vashi and our Taloja MIDC tanker fleet with 16–30 KL capacity.',
    mainKeyword: 'bulk chemical carrier',
    relatedKeywords: ['Navi Mumbai chemical logistics', 'Taloja MIDC tanker fleet'],
    image: `${SITE_ORIGIN}/src/assets/images/ss316l-tanker-manifold.webp`,
    imageAlt: 'SSV Logistics Taloja MIDC tanker fleet stainless-steel valves and pressure manifold',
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
  blog: {
    id: 'blog',
    path: PAGE_PATHS.blog,
    title: 'Chemical Logistics Blog & Fleet Guides | SSV Logistics',
    description:
      'Read the SSV Logistics chemical logistics blog for practical tanker fleet operations tips, PESO compliance guides, and Western India route intelligence.',
    mainKeyword: 'chemical logistics blog',
    relatedKeywords: ['tanker fleet operations', 'PESO compliance guides'],
    image: `${SITE_ORIGIN}/src/assets/images/ss316l-tanker-manifold.webp`,
    imageAlt: 'SSV Logistics SS-316L chemical tanker valves and manifold engineering guide',
    faqs: [
      {
        question: 'What topics are covered in the SSV Logistics chemical logistics blog?',
        answer:
          'Our field briefings cover tanker fleet operations, SS-316L barrel engineering, PESO compliance guides, GPS geofencing, NH-48 night scheduling, and wash bay purity protocols.',
      },
    ],
  },
  contact: {
    id: 'contact',
    path: PAGE_PATHS.contact,
    title: 'Chemical Tanker Freight Quote Mumbai | SSV Logistics',
    description:
      'Get a chemical tanker freight quote in 2 hours. Contact our Vashi dispatch hub or Taloja yard for bulk chemical transport booking and annual contracts.',
    mainKeyword: 'chemical tanker freight quote',
    relatedKeywords: ['Vashi dispatch hub', 'bulk chemical transport booking'],
    image: DEFAULT_OG_IMAGE,
    imageAlt: DEFAULT_OG_IMAGE_ALT,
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
};

export function buildOrganizationSchema() {
  return {
    '@type': 'Organization',
    '@id': `${SITE_ORIGIN}/#organization`,
    name: 'SSV Logistics',
    url: `${SITE_ORIGIN}/`,
    logo: DEFAULT_OG_IMAGE,
    image: DEFAULT_OG_IMAGE,
    description: PAGE_SEO.home.description,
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
}

export function getPagePath(page: PageId, articleSlug?: string | null): string {
  if (page === 'blog' && articleSlug) {
    return `${PAGE_PATHS.blog}/${articleSlug.toLowerCase()}`;
  }
  return PAGE_PATHS[page];
}

export function normalizePathname(pathname: string): string {
  const collapsed = pathname.replace(/\/{2,}/g, '/').toLowerCase();
  return collapsed.length > 1 ? collapsed.replace(/\/+$/, '') : collapsed || '/';
}

export function resolveRoute(pathname: string, validBlogSlugs: string[]): ResolvedRoute {
  const cleanPath = normalizePathname(pathname);

  if (cleanPath === PAGE_PATHS.blog) {
    return {
      page: 'blog',
      articleSlug: null,
      canonicalPath: PAGE_PATHS.blog,
      isNotFound: false,
    };
  }

  if (cleanPath.startsWith(`${PAGE_PATHS.blog}/`)) {
    const slug = cleanPath.slice(PAGE_PATHS.blog.length + 1);
    if (validBlogSlugs.includes(slug)) {
      return {
        page: 'blog',
        articleSlug: slug,
        canonicalPath: getPagePath('blog', slug),
        isNotFound: false,
      };
    }
    return {
      page: 'blog',
      articleSlug: null,
      canonicalPath: cleanPath,
      isNotFound: true,
    };
  }

  const matchedEntry = (Object.entries(PAGE_PATHS) as [PageId, string][]).find(
    ([, path]) => path === cleanPath
  );
  if (matchedEntry) {
    return {
      page: matchedEntry[0],
      articleSlug: null,
      canonicalPath: matchedEntry[1],
      isNotFound: false,
    };
  }

  return {
    page: 'home',
    articleSlug: null,
    canonicalPath: cleanPath,
    isNotFound: cleanPath !== '/',
  };
}

function setMetaTag(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attribute, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function applyDocumentSeo(
  page: PageId,
  article?: BlogArticle | null,
  isNotFound = false
) {
  if (isNotFound) {
    document.title = 'Page Not Found | SSV Logistics';
    setMetaTag('meta[name="robots"]', 'name', 'robots', 'noindex, follow');
    setMetaTag(
      'meta[name="description"]',
      'name',
      'description',
      'The requested SSV Logistics page URL could not be found. Browse our chemical tanker routes, safety standards, blog guides, or contact dispatch.'
    );
    const existingCanonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (existingCanonical) {
      existingCanonical.remove();
    }
    return;
  }

  setMetaTag('meta[name="robots"]', 'name', 'robots', 'index, follow');

  const baseSeo = PAGE_SEO[page];
  const path = getPagePath(page, article?.slug);
  const title = article ? article.seoTitle : baseSeo.title;
  const description = article ? article.metaDescription : baseSeo.description;
  const keywords = article
    ? [article.mainKeyword, ...article.relatedKeywords].join(', ')
    : [baseSeo.mainKeyword, ...baseSeo.relatedKeywords].join(', ');
  const canonicalUrl = `${SITE_ORIGIN}${path}`;
  const ogImage = article?.image
    ? `${SITE_ORIGIN}${article.image}`
    : baseSeo.image ?? DEFAULT_OG_IMAGE;
  const ogImageAlt = article?.imageAlt ?? baseSeo.imageAlt ?? DEFAULT_OG_IMAGE_ALT;

  document.title = title;
  setMetaTag('meta[name="description"]', 'name', 'description', description);
  setMetaTag('meta[name="keywords"]', 'name', 'keywords', keywords);
  setMetaTag('meta[property="og:type"]', 'property', 'og:type', article ? 'article' : 'website');
  setMetaTag('meta[property="og:site_name"]', 'property', 'og:site_name', 'SSV Logistics');
  setMetaTag('meta[property="og:locale"]', 'property', 'og:locale', 'en_IN');
  setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
  setMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
  setMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
  setMetaTag('meta[property="og:image"]', 'property', 'og:image', ogImage);
  setMetaTag('meta[property="og:image:width"]', 'property', 'og:image:width', '800');
  setMetaTag('meta[property="og:image:height"]', 'property', 'og:image:height', '600');
  setMetaTag('meta[property="og:image:alt"]', 'property', 'og:image:alt', ogImageAlt);
  setMetaTag('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
  setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title);
  setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description);
  setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', ogImage);
  setMetaTag('meta[name="twitter:image:alt"]', 'name', 'twitter:image:alt', ogImageAlt);

  let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', canonicalUrl);

  const organization = buildOrganizationSchema();
  const structuredData = article
    ? {
        '@context': 'https://schema.org',
        '@graph': [
          organization,
          {
            '@type': 'Article',
            headline: article.title,
            description: article.metaDescription,
            image: ogImage,
            author: { '@type': 'Organization', name: 'SSV Logistics' },
            publisher: { '@id': `${SITE_ORIGIN}/#organization` },
            mainEntityOfPage: canonicalUrl,
            keywords,
          },
          {
            '@type': 'FAQPage',
            mainEntity: [
              {
                '@type': 'Question',
                name: article.faqQuestion,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: article.body[0],
                },
              },
            ],
          },
        ],
      }
    : {
        '@context': 'https://schema.org',
        '@graph': [
          organization,
          {
            '@type': 'FAQPage',
            mainEntity: baseSeo.faqs.map((faq) => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
              },
            })),
          },
        ],
      };

  let script = document.getElementById('ssv-structured-data') as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = 'ssv-structured-data';
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(structuredData);
}

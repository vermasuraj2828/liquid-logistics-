import { useCallback, useEffect, useMemo, useState, type MouseEvent } from 'react';
import { AboutPage } from './components/AboutPage';
import { BlogPage } from './components/BlogPage';
import { ContactPage } from './components/ContactPage';
import { DispatchRail } from './components/DispatchRail';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { NotFoundPage } from './components/NotFoundPage';
import type { QuoteSubmission } from './components/QuoteForm';
import { RoutesPage } from './components/RoutesPage';
import { SafetyPage } from './components/SafetyPage';
import { BLOG_ARTICLES, type PageId } from './data/logistics';
import { applyDocumentSeo, getPagePath, PAGE_PATHS, resolveRoute } from './data/seo';

const STORAGE_KEY = 'sv_logistics_last_quote';
const VALID_BLOG_SLUGS = BLOG_ARTICLES.map((article) => article.slug);

function getStoredQuote(): QuoteSubmission | null {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved ? (JSON.parse(saved) as QuoteSubmission) : null;
  } catch {
    return null;
  }
}

const LEGACY_HASH_PAGES: Record<string, PageId> = {
  home: 'home',
  routes: 'routes',
  safety: 'safety',
  about: 'about',
  blog: 'blog',
  contact: 'contact',
};

function resolveInitialRoute() {
  const hashKey = window.location.hash.replace(/^#\/?/, '').trim().toLowerCase();
  if (window.location.pathname === '/' && hashKey in LEGACY_HASH_PAGES) {
    const targetPage = LEGACY_HASH_PAGES[hashKey];
    const targetPath = getPagePath(targetPage);
    return {
      page: targetPage,
      articleSlug: null,
      canonicalPath: targetPath,
      isNotFound: false,
    };
  }
  return resolveRoute(window.location.pathname, VALID_BLOG_SLUGS);
}

export default function App() {
  const [routeState, setRouteState] = useState(resolveInitialRoute);
  const [prefillRoute, setPrefillRoute] = useState('');
  const [prefillTrigger, setPrefillTrigger] = useState(0);
  const [confirmation, setConfirmation] = useState<QuoteSubmission | null>(getStoredQuote);

  const activeArticle = useMemo(() => {
    if (routeState.isNotFound || routeState.page !== 'blog' || !routeState.articleSlug) {
      return null;
    }
    return BLOG_ARTICLES.find((a) => a.slug === routeState.articleSlug) ?? null;
  }, [routeState]);

  // Keep browser URL clean without trailing slashes, uppercase letters, or # fragments
  useEffect(() => {
    if (
      !routeState.isNotFound &&
      (window.location.pathname !== routeState.canonicalPath || window.location.hash)
    ) {
      window.history.replaceState(null, '', routeState.canonicalPath);
    }
  }, [routeState]);

  useEffect(() => {
    applyDocumentSeo(routeState.page, activeArticle, routeState.isNotFound);
  }, [routeState.page, activeArticle, routeState.isNotFound]);

  useEffect(() => {
    function handlePopState() {
      setRouteState(resolveRoute(window.location.pathname, VALID_BLOG_SLUGS));
    }
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = useCallback((page: PageId, articleSlug?: string | null) => {
    const nextPath = getPagePath(page, articleSlug);
    setRouteState({
      page,
      articleSlug: articleSlug ?? null,
      canonicalPath: nextPath,
      isNotFound: false,
    });
    if (window.location.pathname !== nextPath) {
      window.history.pushState(null, '', nextPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleQuotePrefill = useCallback((routeText: string) => {
    setPrefillRoute(routeText);
    setPrefillTrigger((count) => count + 1);
    if (window.innerWidth < 768) {
      const formSection = document.getElementById('contact-form');
      if (formSection) {
        formSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }, []);

  const handleQuoteConfirm = useCallback((submission: QuoteSubmission) => {
    setConfirmation(submission);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(submission));
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
  }, []);

  function handleBrandClick(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    handleNavigate('home');
  }

  function handleMobileQuoteClick(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    handleQuotePrefill('Taloja to Dahej • 24 KL');
  }

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink font-body">
      <header className="md:hidden sticky top-0 z-30 bg-tile border-b border-stroke px-4 h-16 flex items-center justify-between gap-4">
        <a
          href="/"
          onClick={handleBrandClick}
          className="font-display font-bold text-lg text-navy tracking-tight whitespace-nowrap shrink-0"
        >
          SSV Logistics
        </a>
        <a
          href={PAGE_PATHS.contact}
          onClick={handleMobileQuoteClick}
          className="px-4 py-2 rounded-xl bg-crimson text-tile text-xs font-semibold hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
        >
          Get Freight Quote
        </a>
      </header>

      <div className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-6 py-5 grid grid-cols-1 md:grid-cols-[270px_minmax(0,1fr)] lg:grid-cols-[320px_minmax(0,1fr)] gap-5 items-start">
        <DispatchRail
          activePage={routeState.page}
          onNavigate={handleNavigate}
          prefillRoute={prefillRoute}
          prefillTrigger={prefillTrigger}
          confirmation={confirmation}
          onConfirm={handleQuoteConfirm}
        />

        <main className="order-2 md:order-none min-w-0 flex flex-col gap-5">
          {routeState.isNotFound ? (
            <NotFoundPage onNavigate={handleNavigate} />
          ) : (
            <>
              {routeState.page === 'home' && (
                <HomePage onNavigate={handleNavigate} onQuotePrefill={handleQuotePrefill} />
              )}
              {routeState.page === 'routes' && <RoutesPage onQuotePrefill={handleQuotePrefill} />}
              {routeState.page === 'safety' && <SafetyPage onQuotePrefill={handleQuotePrefill} />}
              {routeState.page === 'about' && (
                <AboutPage onNavigate={handleNavigate} onQuotePrefill={handleQuotePrefill} />
              )}
              {routeState.page === 'blog' && (
                <BlogPage
                  activeArticleSlug={routeState.articleSlug}
                  onNavigate={handleNavigate}
                  onQuotePrefill={handleQuotePrefill}
                />
              )}
              {routeState.page === 'contact' && <ContactPage onQuotePrefill={handleQuotePrefill} />}
            </>
          )}

          <Footer activePage={routeState.page} onNavigate={handleNavigate} />
        </main>
      </div>
    </div>
  );
}

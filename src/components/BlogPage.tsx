import { useMemo, useState, type MouseEvent } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { BLOG_ARTICLES, type PageId } from '../data/logistics';
import { PAGE_PATHS, getPagePath } from '../data/seo';
import { ResilientImage } from './ResilientImage';

interface BlogPageProps {
  activeArticleSlug: string | null;
  onNavigate: (page: PageId, articleSlug?: string | null) => void;
  onQuotePrefill: (routeText: string) => void;
}

const CATEGORIES = [
  'All',
  'Fleet Engineering',
  'Compliance',
  'Telemetry',
  'Corridors',
  'Maintenance',
] as const;

type CategoryFilter = (typeof CATEGORIES)[number];

export function BlogPage({ activeArticleSlug, onNavigate, onQuotePrefill }: BlogPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');

  const activeArticle = useMemo(() => {
    if (!activeArticleSlug) return null;
    return BLOG_ARTICLES.find((a) => a.slug === activeArticleSlug) ?? null;
  }, [activeArticleSlug]);

  const featuredArticle = BLOG_ARTICLES.find((a) => a.featured);
  const regularArticles = useMemo(
    () =>
      BLOG_ARTICLES.filter((article) => {
        if (article.featured && selectedCategory === 'All') return false;
        return selectedCategory === 'All' || article.category === selectedCategory;
      }),
    [selectedCategory]
  );

  function handleArticleClick(event: MouseEvent<HTMLAnchorElement>, slug: string) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate('blog', slug);
  }

  function handleBackToBlog(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate('blog', null);
  }

  function handleQuote(event: MouseEvent<HTMLAnchorElement>, text: string) {
    event.preventDefault();
    onQuotePrefill(text);
  }

  if (activeArticle) {
    return (
      <article className="bg-tile border border-stroke rounded-2xl overflow-hidden flex flex-col">
        <div className="p-6 md:p-8 flex flex-col gap-5">
          <a
            href={PAGE_PATHS.blog}
            onClick={handleBackToBlog}
            className="self-start inline-flex items-center gap-1.5 text-xs font-semibold text-navy hover:text-crimson transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to chemical logistics blog
          </a>

          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted">
            <span className="text-crimson font-medium">{activeArticle.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{activeArticle.date}</span>
            <span aria-hidden="true">·</span>
            <span>{activeArticle.readTime}</span>
          </div>

          <h1 className="font-display font-bold text-2xl md:text-3xl text-navy leading-tight">
            {activeArticle.title}
          </h1>

          {activeArticle.image && (
            <div className="rounded-xl overflow-hidden border border-stroke">
              <ResilientImage
                src={activeArticle.image}
                alt={activeArticle.imageAlt ?? activeArticle.title}
                loading="eager"
                fallbackLabel={activeArticle.category}
                className="w-full h-64 md:h-72 object-cover block"
              />
            </div>
          )}

          <div className="flex flex-col gap-3">
            <h2 className="font-display font-bold text-xl text-navy leading-snug">
              {activeArticle.faqQuestion}
            </h2>
            <div className="flex flex-col gap-4 text-sm md:text-base text-ink/90 leading-relaxed max-w-[68ch]">
              {activeArticle.body.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="pt-5 border-t border-stroke flex flex-col gap-3">
            <h2 className="font-display font-bold text-base text-navy">
              What are the key dispatch takeaways from this guide?
            </h2>
            <ul className="flex flex-col gap-2 text-sm text-muted">
              {activeArticle.highlights.map((item, idx) => (
                <li key={idx} className="flex gap-2.5 items-start">
                  <span className="font-mono text-xs text-crimson tabular-nums pt-0.5 shrink-0">
                    0{idx + 1}.
                  </span>
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-5 border-t border-stroke flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-muted">
              Need tanker specification guidance for your next chemical dispatch?
            </span>
            <a
              href={PAGE_PATHS.contact}
              onClick={(e) => handleQuote(e, `Inquiry: ${activeArticle.category} · 24 KL`)}
              className="px-4 py-2 rounded-xl bg-crimson text-tile text-xs font-semibold hover:opacity-90 transition-opacity whitespace-nowrap"
            >
              Request {activeArticle.category} Quote
            </a>
          </div>
        </div>
      </article>
    );
  }

  return (
    <>
      <section className="bg-tile border border-stroke rounded-2xl p-6 md:p-8 flex flex-col gap-4">
        <div className="flex flex-col gap-3">
          <span className="font-mono text-xs font-medium text-crimson tracking-wide">
            Dispatch notes &amp; industry briefings
          </span>
          <h1 className="font-display font-bold text-3xl text-navy leading-tight">
            Chemical Logistics Blog &amp; Tanker Fleet Operations
          </h1>
          <p className="text-sm md:text-base text-muted leading-relaxed">
            Practical tanker fleet operations guides, PESO compliance guides, and route intelligence
            from our Vashi chemical logistics desk.
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter articles by topic"
          className="flex flex-wrap gap-1.5 pt-1"
        >
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                selectedCategory === category
                  ? 'bg-navy text-tile'
                  : 'bg-canvas text-muted hover:text-navy'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {selectedCategory === 'All' && featuredArticle && (
        <article className="bg-navy text-tile rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 lg:p-8 flex flex-col justify-between gap-4">
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2 font-mono text-xs text-tile/75">
                <span>Featured</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{featuredArticle.date}</span>
              </div>
              <h2 className="font-display font-bold text-2xl leading-snug">
                <a
                  href={getPagePath('blog', featuredArticle.slug)}
                  onClick={(e) => handleArticleClick(e, featuredArticle.slug)}
                  className="hover:underline underline-offset-4"
                >
                  {featuredArticle.faqQuestion}
                </a>
              </h2>
              <p className="text-sm text-tile/80 leading-relaxed">{featuredArticle.excerpt}</p>
            </div>
            <div className="flex items-center justify-between gap-3 pt-1">
              <span className="font-mono text-xs text-crimson-soft">
                {featuredArticle.readTime} · {featuredArticle.category}
              </span>
              <a
                href={getPagePath('blog', featuredArticle.slug)}
                onClick={(e) => handleArticleClick(e, featuredArticle.slug)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-tile hover:text-crimson-soft transition-colors whitespace-nowrap"
              >
                Read SS-316L comparison guide
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="lg:col-span-5 min-h-[14rem] lg:min-h-0">
            {featuredArticle.image && (
              <ResilientImage
                src={featuredArticle.image}
                alt={featuredArticle.imageAlt ?? featuredArticle.title}
                fallbackLabel="SS-316L Engineering"
                className="w-full h-56 lg:h-full object-cover block"
              />
            )}
          </div>
        </article>
      )}

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
        {regularArticles.map((article) => (
          <article
            key={article.id}
            className="bg-tile border border-stroke rounded-2xl p-6 flex flex-col justify-between gap-4 hover:border-navy/40 transition-colors"
          >
            <div className="flex flex-col gap-2.5">
              <div className="flex items-center justify-between gap-2 font-mono text-xs">
                <span className="text-crimson font-medium">{article.category}</span>
                <span className="text-muted tabular-nums">{article.date}</span>
              </div>
              <h2 className="font-display font-bold text-lg text-navy leading-snug">
                <a
                  href={getPagePath('blog', article.slug)}
                  onClick={(e) => handleArticleClick(e, article.slug)}
                  className="hover:text-crimson transition-colors"
                >
                  {article.faqQuestion}
                </a>
              </h2>
              <p className="text-sm text-muted leading-relaxed">{article.excerpt}</p>
            </div>
            <div className="flex items-center justify-between gap-2 pt-2 border-t border-stroke">
              <span className="font-mono text-xs text-muted">{article.readTime}</span>
              <a
                href={getPagePath('blog', article.slug)}
                onClick={(e) => handleArticleClick(e, article.slug)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-navy hover:text-crimson transition-colors whitespace-nowrap"
              >
                Read {article.category.toLowerCase()} guide
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}

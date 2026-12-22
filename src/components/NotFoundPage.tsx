import type { MouseEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { NAV_ITEMS, type PageId } from '../data/logistics';

interface NotFoundPageProps {
  onNavigate: (page: PageId, articleSlug?: string | null) => void;
}

export function NotFoundPage({ onNavigate }: NotFoundPageProps) {
  function handleNav(event: MouseEvent<HTMLAnchorElement>, page: PageId) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(page);
  }

  return (
    <section className="bg-tile border border-stroke rounded-2xl p-6 md:p-8 flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <span className="font-mono text-xs font-medium text-crimson">Error 404</span>
        <h1 className="font-display font-bold text-3xl text-navy leading-tight">
          That page URL does not exist.
        </h1>
        <p className="text-sm md:text-base text-muted leading-relaxed">
          Use one of the clean, valid SSV Logistics URLs below to explore our chemical tanker
          routes, safety standards, blog guides, or Vashi dispatch office.
        </p>
      </div>

      <ul className="divide-y divide-stroke border-t border-stroke">
        {NAV_ITEMS.map((item) => (
          <li key={item.id} className="py-3 flex items-center justify-between gap-4">
            <div className="flex flex-col">
              <a
                href={item.path}
                onClick={(e) => handleNav(e, item.id)}
                className="font-display font-bold text-sm text-navy hover:text-crimson transition-colors"
              >
                {item.title}
              </a>
              <span className="font-mono text-xs text-muted">{item.path}</span>
            </div>
            <a
              href={item.path}
              onClick={(e) => handleNav(e, item.id)}
              aria-label={`Open ${item.title}`}
              className="text-navy hover:text-crimson transition-colors shrink-0"
            >
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

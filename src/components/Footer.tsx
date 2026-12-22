import type { MouseEvent } from 'react';
import { NAV_ITEMS, type PageId } from '../data/logistics';

interface FooterProps {
  activePage: PageId;
  onNavigate: (page: PageId, articleSlug?: string | null) => void;
}

export function Footer({ activePage, onNavigate }: FooterProps) {
  function handleNavClick(event: MouseEvent<HTMLAnchorElement>, page: PageId) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(page);
  }

  return (
    <footer className="bg-tile border border-stroke rounded-2xl px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-muted">
      <span>© 2026 SSV Logistics · Mumbai Bulk Chemical Logistics</span>
      <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-x-5 gap-y-1">
        {NAV_ITEMS.map((item) => (
          <a
            key={item.id}
            href={item.path}
            title={item.title}
            onClick={(e) => handleNavClick(e, item.id)}
            className={`transition-colors whitespace-nowrap shrink-0 ${
              activePage === item.id
                ? 'text-navy font-medium underline underline-offset-4'
                : 'hover:text-navy'
            }`}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </footer>
  );
}

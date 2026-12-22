import type { MouseEvent } from 'react';
import { NAV_ITEMS, type PageId } from '../data/logistics';
import { QuoteForm, type QuoteSubmission } from './QuoteForm';

interface DispatchRailProps {
  activePage: PageId;
  onNavigate: (page: PageId, articleSlug?: string | null) => void;
  prefillRoute: string;
  prefillTrigger: number;
  confirmation: QuoteSubmission | null;
  onConfirm: (submission: QuoteSubmission) => void;
}

export function DispatchRail({
  activePage,
  onNavigate,
  prefillRoute,
  prefillTrigger,
  confirmation,
  onConfirm,
}: DispatchRailProps) {
  function handleNavClick(event: MouseEvent<HTMLAnchorElement>, page: PageId) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(page);
  }

  return (
    <aside className="contents md:flex md:flex-col md:gap-3.5 md:sticky md:top-5 md:self-start md:max-h-[calc(100vh-2.5rem)] md:overflow-y-auto">
      <div className="order-1 md:order-none bg-tile border border-stroke rounded-2xl p-4 lg:p-5 flex flex-col gap-3.5">
        <a
          href="/"
          title="SSV Logistics — Chemical Tanker Logistics Home"
          onClick={(e) => handleNavClick(e, 'home')}
          className="flex items-center gap-3 text-left group"
        >
          <span className="w-10 h-10 rounded-xl bg-navy text-tile font-display font-bold text-sm tracking-tight flex items-center justify-center border-b-4 border-crimson shrink-0">
            SSV
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display font-bold text-lg text-navy tracking-tight group-hover:text-crimson transition-colors">
              SSV Logistics
            </span>
            <span className="font-mono text-[10px] text-muted uppercase tracking-wider">
              Liquid Chemical Specialists
            </span>
          </span>
        </a>

        <nav aria-label="Primary navigation" className="flex flex-wrap gap-1.5 text-xs font-medium">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <a
                key={item.id}
                href={item.path}
                title={item.title}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`px-3 py-1.5 rounded-xl text-center transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-navy text-tile'
                    : 'bg-canvas text-muted hover:text-navy hover:bg-navy-soft/70'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      </div>

      <div className="order-3 md:order-none">
        <QuoteForm
          variant="rail"
          prefillRoute={prefillRoute}
          prefillTrigger={prefillTrigger}
          confirmation={confirmation}
          onConfirm={onConfirm}
        />
      </div>
    </aside>
  );
}

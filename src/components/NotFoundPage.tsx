import type { MouseEvent } from 'react';
import { ArrowRight, Mail, MapPinOff, Phone } from 'lucide-react';
import { NAV_ITEMS, type PageId } from '../data/logistics';
import { PAGE_PATHS } from '../data/seo';

interface NotFoundPageProps {
  onNavigate: (page: PageId, articleSlug?: string | null) => void;
}

export function NotFoundPage({ onNavigate }: NotFoundPageProps) {
  const missingPath = typeof window !== 'undefined' ? window.location.pathname : '';

  function handleNav(event: MouseEvent<HTMLAnchorElement>, page: PageId) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(page);
  }

  return (
    <>
      <section className="bg-tile border border-stroke rounded-2xl overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 md:p-8 flex flex-col justify-center gap-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-crimson-soft text-crimson flex items-center justify-center shrink-0">
                <MapPinOff className="w-4.5 h-4.5" aria-hidden="true" />
              </div>
              <span className="font-mono text-xs font-medium text-crimson tracking-wide">
                Error 404 · Route not found
              </span>
            </div>

            <div className="flex flex-col gap-2">
              <p
                aria-hidden="true"
                className="font-display font-bold text-6xl lg:text-7xl text-navy leading-none tabular-nums"
              >
                404
              </p>
              <h1 className="font-display font-bold text-2xl lg:text-3xl text-navy leading-tight">
                This dispatch route does not exist.
              </h1>
            </div>

            <p className="text-sm md:text-base text-muted leading-relaxed">
              The URL{' '}
              <span className="font-mono text-xs text-ink bg-canvas border border-stroke rounded-md px-1.5 py-0.5 break-all">
                {missingPath || '/unknown'}
              </span>{' '}
              could not be found. It may have moved to a clean URL or been mistyped.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={PAGE_PATHS.home}
                onClick={(e) => handleNav(e, 'home')}
                className="px-5 py-2.5 rounded-xl bg-crimson text-tile font-semibold text-sm hover:opacity-90 transition-opacity whitespace-nowrap"
              >
                Return Home
              </a>
              <a
                href={PAGE_PATHS.routes}
                onClick={(e) => handleNav(e, 'routes')}
                className="px-5 py-2.5 rounded-xl bg-navy-soft text-navy font-semibold text-sm hover:opacity-90 transition-opacity whitespace-nowrap"
              >
                Explore Tanker Routes
              </a>
            </div>
          </div>

          <aside className="lg:col-span-5 bg-navy text-tile p-6 md:p-8 flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-2">
              <span className="font-mono text-xs text-tile/70">24/7 Dispatch Help</span>
              <h2 className="font-display font-bold text-xl leading-snug">
                Need a tanker or live consignment update?
              </h2>
              <p className="text-xs md:text-sm text-tile/80 leading-relaxed">
                Reach our Vashi dispatch hub or Taloja MIDC yard desk directly for bookings, route
                schedules, and quotes.
              </p>
            </div>

            <div className="flex flex-col gap-3 border-t border-tile/15 pt-4 text-sm">
              <a
                href="tel:+912248903140"
                className="flex items-center gap-2.5 text-tile hover:text-tile/80 transition-colors"
              >
                <Phone className="w-4 h-4 shrink-0 text-tile/70" aria-hidden="true" />
                <span className="font-mono tabular-nums">+91 22 4890 3140</span>
              </a>
              <a
                href="mailto:dispatch@svlogistics.in"
                className="flex items-center gap-2.5 text-tile hover:text-tile/80 transition-colors break-all"
              >
                <Mail className="w-4 h-4 shrink-0 text-tile/70" aria-hidden="true" />
                <span className="font-mono text-xs md:text-sm">dispatch@svlogistics.in</span>
              </a>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-tile border border-stroke rounded-2xl p-6 flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="font-display font-bold text-lg text-navy">
            Valid SSV Logistics pages
          </h2>
          <p className="text-xs md:text-sm text-muted leading-relaxed">
            Jump straight to any active section below.
          </p>
        </div>

        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={item.path}
                onClick={(e) => handleNav(e, item.id)}
                className="h-full border border-stroke rounded-xl p-4 flex items-center justify-between gap-3 hover:bg-canvas/70 hover:border-navy/30 transition-colors group"
              >
                <div className="flex flex-col gap-0.5 min-w-0">
                  <span className="font-display font-bold text-sm text-navy group-hover:text-crimson transition-colors">
                    {item.title}
                  </span>
                  <span className="font-mono text-xs text-muted truncate">{item.path}</span>
                </div>
                <ArrowRight
                  className="w-4 h-4 text-navy group-hover:text-crimson transition-colors shrink-0"
                  aria-hidden="true"
                />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

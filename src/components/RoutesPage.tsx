import { useMemo, useState, type MouseEvent } from 'react';
import { Search, X } from 'lucide-react';
import { ROUTE_CORRIDORS } from '../data/logistics';
import { PAGE_PATHS } from '../data/seo';

interface RoutesPageProps {
  onQuotePrefill: (routeText: string) => void;
}

type RegionFilter = 'All' | 'Gujarat' | 'Maharashtra';

export function RoutesPage({ onQuotePrefill }: RoutesPageProps) {
  const [region, setRegion] = useState<RegionFilter>('All');
  const [query, setQuery] = useState('');

  const filteredRoutes = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return ROUTE_CORRIDORS.filter((route) => {
      const matchesRegion = region === 'All' || route.region === region;
      if (!matchesRegion) return false;
      if (!normalized) return true;
      return (
        route.corridor.toLowerCase().includes(normalized) ||
        route.spec.toLowerCase().includes(normalized) ||
        route.capacityShort.toLowerCase().includes(normalized)
      );
    });
  }, [region, query]);

  function handleQuote(event: MouseEvent<HTMLAnchorElement>, text: string) {
    event.preventDefault();
    onQuotePrefill(text);
  }

  return (
    <>
      <section className="bg-tile border border-stroke rounded-2xl p-6 md:p-8 flex flex-col gap-3">
        <span className="font-mono text-xs font-medium text-crimson tracking-wide">
          Western India corridors
        </span>
        <h1 className="font-display font-bold text-3xl text-navy leading-tight">
          Chemical Tanker Routes &amp; Fleet Capacity
        </h1>
        <p className="text-sm md:text-base text-muted leading-relaxed">
          Daily scheduled chemical tanker routes and JNPT to Dahej tanker service operating out of
          JNPT Nhava Sheva, Taloja MIDC, and Navi Mumbai TTC across bulk chemical transport
          corridors.
        </p>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch">
        <div className="bg-navy text-tile rounded-2xl p-5 flex flex-col gap-1">
          <span className="font-mono text-xs text-tile/75">Primary Port Hub</span>
          <h2 className="font-display font-bold text-lg">Where do tankers load at the port?</h2>
          <p className="text-xs text-tile/80 mt-1 leading-relaxed">
            Direct liquid berth staging at JNPT Nhava Sheva speeds up JNPT to Dahej tanker
            turnarounds.
          </p>
        </div>
        <div className="bg-tile border border-stroke rounded-2xl p-5 flex flex-col gap-1">
          <span className="font-mono text-xs text-muted">MIDC Yard</span>
          <h2 className="font-display font-bold text-lg text-navy">
            Which yards handle daily dispatch?
          </h2>
          <p className="text-xs text-muted mt-1 leading-relaxed">
            Taloja MIDC and TTC Navi Mumbai handle 24/7 tanker cleaning, steaming, and dispatch.
          </p>
        </div>
        <div className="bg-tile border border-stroke rounded-2xl p-5 flex flex-col gap-1">
          <span className="font-mono text-xs text-muted">Fleet Range</span>
          <h2 className="font-display font-bold text-lg text-navy">
            What tanker sizes can you book?
          </h2>
          <p className="text-xs text-muted mt-1 leading-relaxed">
            <span className="font-mono text-crimson font-medium tabular-nums">16–30 KL</span>{' '}
            SS-316L and SS-304 vessels serve all Western India bulk chemical transport corridors.
          </p>
        </div>
      </section>

      <section className="bg-tile border border-stroke rounded-2xl p-6 flex flex-col gap-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex flex-col gap-1">
            <h2 className="font-display font-bold text-xl text-navy">
              Which daily chemical tanker routes cover Gujarat and Maharashtra?
            </h2>
            <p className="text-xs md:text-sm text-muted leading-relaxed">
              We run <span className="font-mono tabular-nums">{filteredRoutes.length}</span> of{' '}
              <span className="font-mono tabular-nums">{ROUTE_CORRIDORS.length}</span> daily bulk
              chemical transport corridors with fixed SS-316L barrel specifications and transit
              windows.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              role="group"
              aria-label="Filter corridors by destination state"
              className="flex items-center gap-1 p-1 bg-canvas rounded-xl"
            >
              {(['All', 'Gujarat', 'Maharashtra'] as RegionFilter[]).map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setRegion(option)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    region === option
                      ? 'bg-tile text-navy shadow-sm'
                      : 'text-muted hover:text-navy'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>

            <div className="relative">
              <Search
                className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter route or spec"
                aria-label="Filter chemical tanker route or barrel specification"
                className="pl-9 pr-8 py-1.5 rounded-xl border border-stroke bg-canvas text-xs text-ink placeholder:text-muted/70 focus:border-navy focus:outline-none focus:ring-1 focus:ring-navy w-44 sm:w-52"
              />
              {query && (
                <button
                  type="button"
                  aria-label="Clear route search"
                  onClick={() => setQuery('')}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-muted hover:text-navy cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>

        {filteredRoutes.length === 0 ? (
          <div className="rounded-xl border border-stroke bg-canvas/50 px-6 py-10 text-center flex flex-col items-center gap-2">
            <p className="text-sm font-medium text-navy">No corridors match your current filter.</p>
            <button
              type="button"
              onClick={() => {
                setRegion('All');
                setQuery('');
              }}
              className="text-xs font-semibold text-crimson hover:text-navy transition-colors cursor-pointer"
            >
              Reset route filters
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-stroke">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-navy text-tile font-mono text-xs">
                  <th scope="col" className="px-4 py-3 font-medium">
                    Route Corridor
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium">
                    Dist.
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium">
                    Capacity
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium">
                    Spec
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium">
                    Transit
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium text-right">
                    Book Quote
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stroke text-sm">
                {filteredRoutes.map((route) => (
                  <tr key={route.id} className="hover:bg-canvas/60 transition-colors">
                    <td className="px-4 py-3.5 font-medium text-ink">{route.corridor}</td>
                    <td className="px-4 py-3.5 font-mono text-muted tabular-nums whitespace-nowrap">
                      {route.distanceKm} km
                    </td>
                    <td className="px-4 py-3.5 font-mono text-crimson tabular-nums whitespace-nowrap">
                      {route.capacityShort}
                    </td>
                    <td className="px-4 py-3.5 text-muted">{route.specShort}</td>
                    <td className="px-4 py-3.5 font-mono tabular-nums whitespace-nowrap">
                      {route.transit}
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <a
                        href={PAGE_PATHS.contact}
                        onClick={(e) => handleQuote(e, route.defaultQuoteText)}
                        className="text-xs font-semibold text-navy hover:text-crimson transition-colors whitespace-nowrap"
                      >
                        Quote {route.shortLabel}
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}

import type { MouseEvent } from 'react';
import { ArrowRight, Clock, Satellite, ShieldCheck } from 'lucide-react';
import { HERO_TANKER_IMAGE, ROUTE_CORRIDORS, type PageId } from '../data/logistics';
import { PAGE_PATHS } from '../data/seo';
import { ResilientImage } from './ResilientImage';

interface HomePageProps {
  onNavigate: (page: PageId, articleSlug?: string | null) => void;
  onQuotePrefill: (routeText: string) => void;
}

export function HomePage({ onNavigate, onQuotePrefill }: HomePageProps) {
  const homeRoutes = ROUTE_CORRIDORS.filter((route) => route.featuredOnHome);

  function handleNav(event: MouseEvent<HTMLAnchorElement>, page: PageId) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(page);
  }

  function handleQuote(event: MouseEvent<HTMLAnchorElement>, text: string) {
    event.preventDefault();
    onQuotePrefill(text);
  }

  return (
    <>
      <section id="home" className="bg-tile border border-stroke rounded-2xl overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 lg:p-8 flex flex-col justify-center gap-4">
            <span className="font-mono text-xs font-medium text-crimson tracking-wide">
              Specialist in liquid chemicals
            </span>
            <h1 className="font-display font-bold text-3xl lg:text-4xl text-navy leading-tight">
              Dedicated Chemical Tanker Logistics Across Western India.
            </h1>
            <p className="text-sm lg:text-base text-muted leading-relaxed">
              SSV Logistics provides PESO-approved SS-316L tanker fleet capacity for safe liquid
              chemical transport linking JNPT and Taloja MIDC to Gujarat and Pune.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={PAGE_PATHS.contact}
                onClick={(e) => handleQuote(e, 'Taloja to Dahej • 24 KL')}
                className="px-5 py-2.5 rounded-xl bg-crimson text-tile font-semibold text-sm hover:opacity-90 transition-opacity whitespace-nowrap"
              >
                Request Tanker Quote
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
          <div className="lg:col-span-5 min-h-[16rem] lg:min-h-0">
            <ResilientImage
              src={HERO_TANKER_IMAGE}
              alt="SSV Logistics SS-316L stainless-steel chemical tanker truck for liquid chemical transport near JNPT port"
              loading="eager"
              fallbackLabel="SS-316L Chemical Tanker"
              className="w-full h-64 lg:h-full object-cover block"
            />
          </div>
        </div>
      </section>

      <section
        aria-label="How liquid chemical transport safety works"
        className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch"
      >
        <article className="bg-tile border border-stroke rounded-2xl p-5 flex flex-col gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-crimson-soft text-crimson flex items-center justify-center shrink-0">
            <Satellite className="w-5 h-5" aria-hidden="true" />
          </div>
          <h2 className="font-display font-bold text-base text-navy leading-snug">
            How do you track chemical tankers live?
          </h2>
          <p className="text-xs md:text-sm text-muted leading-relaxed">
            Every dispatch runs dual-SIM satellite GPS telemetry with geofenced plant arrival
            alerts so receiving teams can schedule hose hookups in advance.
          </p>
        </article>

        <article className="bg-tile border border-stroke rounded-2xl p-5 flex flex-col gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-navy-soft text-navy flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5" aria-hidden="true" />
          </div>
          <h2 className="font-display font-bold text-base text-navy leading-snug">
            Are your tankers PESO safety compliant?
          </h2>
          <p className="text-xs md:text-sm text-muted leading-relaxed">
            Yes. Our SS-316L tanker fleet carries valid PESO licenses, annual hydrostatic testing,
            and TREM-equipped hazmat-endorsed drivers.
          </p>
        </article>

        <article className="bg-tile border border-stroke rounded-2xl p-5 flex flex-col gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-crimson-soft text-crimson flex items-center justify-center shrink-0">
            <Clock className="w-5 h-5" aria-hidden="true" />
          </div>
          <h2 className="font-display font-bold text-base text-navy leading-snug">
            How do you guarantee on-time delivery?
          </h2>
          <p className="text-xs md:text-sm text-muted leading-relaxed">
            Dedicated tanker staging near JNPT Nhava Sheva and Taloja MIDC keeps chemical tanker
            logistics turnarounds predictable for Gujarat and Pune plants.
          </p>
        </article>
      </section>

      <section className="bg-tile border border-stroke rounded-2xl p-6 flex flex-col gap-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="flex flex-col gap-1">
            <h2 className="font-display font-bold text-xl text-navy">
              Which chemical tanker routes and capacities are available daily?
            </h2>
            <p className="text-xs md:text-sm text-muted leading-relaxed">
              SSV Logistics operates 16–30 KL SS-316L and SS-304 liquid chemical transport across
              major Maharashtra and Gujarat industrial corridors.
            </p>
          </div>
          <a
            href={PAGE_PATHS.routes}
            onClick={(e) => handleNav(e, 'routes')}
            className="inline-flex items-center gap-1 text-xs font-medium text-navy hover:text-crimson transition-colors whitespace-nowrap shrink-0 pt-1"
          >
            View all 7 chemical tanker routes
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="overflow-x-auto rounded-xl border border-stroke">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-navy text-tile font-mono text-xs">
                <th scope="col" className="px-4 py-3 font-medium">
                  Route Corridor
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
              {homeRoutes.map((route) => (
                <tr key={route.id} className="hover:bg-canvas/60 transition-colors">
                  <td className="px-4 py-3.5 font-medium text-ink">{route.corridor}</td>
                  <td className="px-4 py-3.5 font-mono text-crimson tabular-nums whitespace-nowrap">
                    {route.capacityHome}
                  </td>
                  <td className="px-4 py-3.5 text-muted">{route.spec}</td>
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
      </section>
    </>
  );
}

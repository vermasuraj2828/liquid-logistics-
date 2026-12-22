import type { MouseEvent } from 'react';
import { ArrowRight, Building2, ShieldCheck, Truck } from 'lucide-react';
import { BLOG_VALVE_IMAGE, type PageId } from '../data/logistics';
import { PAGE_PATHS } from '../data/seo';
import { ResilientImage } from './ResilientImage';

interface AboutPageProps {
  onNavigate: (page: PageId, articleSlug?: string | null) => void;
  onQuotePrefill: (routeText: string) => void;
}

const FLEET_CLASSES = [
  {
    type: 'SS-316L Insulated',
    capacity: '24 KL / 28 KL',
    use: 'Temperature-sensitive monomers, organic intermediates, and specialty solvents on long Gujarat runs.',
  },
  {
    type: 'SS-316L Multi-Compartment',
    capacity: '20 KL / 25 KL',
    use: 'Split-grade industrial shipments requiring segregated discharge manifolds within one dispatch.',
  },
  {
    type: 'SS-304 / SS-316L Standard',
    capacity: '18 KL / 24 KL',
    use: 'Daily scheduled runs connecting Navi Mumbai TTC and Taloja MIDC with Vapi and Tarapur plants.',
  },
  {
    type: 'Rubber-Lined & Pressurized',
    capacity: '16 KL – 30 KL',
    use: 'Dedicated acid-grade and pressurized barrels inspected for Pune, Mahad, and Hazira corridors.',
  },
];

export function AboutPage({ onNavigate, onQuotePrefill }: AboutPageProps) {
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
      <section className="bg-tile border border-stroke rounded-2xl overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 lg:p-8 flex flex-col justify-center gap-3.5">
            <span className="font-mono text-xs font-medium text-crimson tracking-wide">
              About SSV Logistics
            </span>
            <h1 className="font-display font-bold text-3xl text-navy leading-tight">
              Bulk Chemical Carrier Delivering Navi Mumbai Chemical Logistics.
            </h1>
            <p className="text-sm lg:text-base text-muted leading-relaxed">
              Operating from our Vashi dispatch hub and Taloja MIDC tanker fleet staging yard, SSV
              Logistics serves industrial plants across Western India with dedicated PESO-approved
              stainless-steel chemical tankers.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={PAGE_PATHS.routes}
                onClick={(e) => handleNav(e, 'routes')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-navy text-tile text-xs font-semibold hover:opacity-90 transition-opacity whitespace-nowrap"
              >
                Explore chemical tanker routes
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={PAGE_PATHS.safety}
                onClick={(e) => handleNav(e, 'safety')}
                className="px-4 py-2 rounded-xl bg-navy-soft text-navy text-xs font-semibold hover:opacity-90 transition-opacity whitespace-nowrap"
              >
                View safety standards
              </a>
            </div>
          </div>
          <div className="lg:col-span-5 min-h-[14rem] lg:min-h-0">
            <ResilientImage
              src={BLOG_VALVE_IMAGE}
              alt="SSV Logistics Taloja MIDC tanker fleet stainless-steel valves and pressure manifold"
              fallbackLabel="Taloja Staging Bay"
              className="w-full h-56 lg:h-full object-cover block"
            />
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch">
        <article className="bg-navy text-tile rounded-2xl p-5 flex flex-col gap-2">
          <Building2 className="w-5 h-5 text-crimson-soft" aria-hidden="true" />
          <h2 className="font-display font-bold text-base leading-snug">
            Where does SSV Logistics operate from?
          </h2>
          <p className="text-xs md:text-sm text-tile/80 leading-relaxed">
            Centralized 24/7 dispatch runs in Vashi paired with wash-bay steaming and staging at our
            Taloja MIDC tanker fleet yard near JNPT.
          </p>
        </article>

        <article className="bg-tile border border-stroke rounded-2xl p-5 flex flex-col gap-2">
          <Truck className="w-5 h-5 text-crimson" aria-hidden="true" />
          <h2 className="font-display font-bold text-base text-navy leading-snug">
            What cargo does this bulk chemical carrier haul?
          </h2>
          <p className="text-xs md:text-sm text-muted leading-relaxed">
            Our 16–30 KL fleet handles liquid chemicals, mineral acids, specialty solvents, and
            industrial intermediates exclusively.
          </p>
        </article>

        <article className="bg-tile border border-stroke rounded-2xl p-5 flex flex-col gap-2">
          <ShieldCheck className="w-5 h-5 text-navy" aria-hidden="true" />
          <h2 className="font-display font-bold text-base text-navy leading-snug">
            Why trust our Navi Mumbai chemical logistics team?
          </h2>
          <p className="text-xs md:text-sm text-muted leading-relaxed">
            Every trip is backed by PESO licensing, annual hydrostatic verification, TREM cards, and
            dual-SIM GPS telemetry.
          </p>
        </article>
      </section>

      <section className="bg-tile border border-stroke rounded-2xl p-6 flex flex-col gap-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="flex flex-col gap-1">
            <h2 className="font-display font-bold text-xl text-navy">
              Which tanker configurations are maintained in our 16–30 KL fleet?
            </h2>
            <p className="text-xs md:text-sm text-muted leading-relaxed">
              We operate four specialized stainless-steel and rubber-lined vessel classes across
              Maharashtra and Gujarat.
            </p>
          </div>
          <a
            href={PAGE_PATHS.contact}
            onClick={(e) => handleQuote(e, 'Annual Contract: Dedicated SS-316L Fleet')}
            className="text-xs font-semibold text-crimson hover:text-navy transition-colors whitespace-nowrap shrink-0 pt-1"
          >
            Request dedicated fleet allocation
          </a>
        </div>

        <div className="divide-y divide-stroke">
          {FLEET_CLASSES.map((item) => (
            <div
              key={item.type}
              className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-start justify-between gap-2"
            >
              <div className="flex flex-col gap-0.5">
                <h3 className="font-display font-bold text-sm text-navy">{item.type}</h3>
                <p className="text-sm text-muted leading-relaxed max-w-[60ch]">{item.use}</p>
              </div>
              <span className="font-mono text-xs font-medium text-crimson tabular-nums whitespace-nowrap shrink-0 sm:pt-0.5">
                {item.capacity}
              </span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

import type { MouseEvent } from 'react';
import { AlertTriangle, BadgeCheck, Satellite, ShieldCheck } from 'lucide-react';
import { INSPECTION_STEPS, SAFETY_STANDARDS, type SafetyStandard } from '../data/logistics';
import { PAGE_PATHS } from '../data/seo';

interface SafetyPageProps {
  onQuotePrefill: (routeText: string) => void;
}

function StandardIcon({ icon }: { icon: SafetyStandard['icon'] }) {
  switch (icon) {
    case 'shield':
      return <ShieldCheck className="w-5 h-5" aria-hidden="true" />;
    case 'satellite':
      return <Satellite className="w-5 h-5" aria-hidden="true" />;
    case 'badge':
      return <BadgeCheck className="w-5 h-5" aria-hidden="true" />;
    case 'alert':
      return <AlertTriangle className="w-5 h-5" aria-hidden="true" />;
  }
}

const SAFETY_QA_HEADINGS: Record<string, string> = {
  hydrostatic: 'How are PESO approved tankers tested for leaks?',
  telemetry: 'How does live GPS tanker tracking protect cargo?',
  drivers: 'Are drivers certified for hazardous chemical transport?',
  spill: 'What emergency spill and PPE gear rides in every cab?',
};

export function SafetyPage({ onQuotePrefill }: SafetyPageProps) {
  function handleQuote(event: MouseEvent<HTMLAnchorElement>, text: string) {
    event.preventDefault();
    onQuotePrefill(text);
  }

  return (
    <>
      <section className="bg-navy text-tile rounded-2xl p-6 md:p-8 flex flex-col gap-3">
        <span className="font-mono text-xs font-medium text-crimson-soft tracking-wide">
          PESO · ISO 9001 · TREM compliant
        </span>
        <h1 className="font-display font-bold text-3xl leading-tight">
          Chemical Transport Safety &amp; PESO Telemetry Standards
        </h1>
        <p className="text-sm md:text-base text-tile/80 leading-relaxed">
          Our chemical transport safety program combines PESO approved tankers, hydrostatic valve
          certification, and continuous GPS tanker tracking before and during every run.
        </p>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
        {SAFETY_STANDARDS.map((item) => (
          <article
            key={item.id}
            className="bg-tile border border-stroke rounded-2xl p-6 flex flex-col gap-3"
          >
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                item.tone === 'crimson'
                  ? 'bg-crimson-soft text-crimson'
                  : 'bg-navy-soft text-navy'
              }`}
            >
              <StandardIcon icon={item.icon} />
            </div>
            <h2 className="font-display font-bold text-lg text-navy leading-snug">
              {SAFETY_QA_HEADINGS[item.id] ?? item.title}
            </h2>
            <p className="text-sm text-muted leading-relaxed">{item.description}</p>
          </article>
        ))}
      </section>

      <section className="bg-tile border border-stroke rounded-2xl p-6 flex flex-col gap-5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="flex flex-col gap-1">
            <h2 className="font-display font-bold text-xl text-navy">
              What pre-dispatch checks occur before a tanker leaves Taloja?
            </h2>
            <p className="text-xs md:text-sm text-muted leading-relaxed">
              Every vehicle completes a four-point mechanical, purity, document, and GPS tanker
              tracking audit at our Taloja MIDC yard prior to loading.
            </p>
          </div>
          <a
            href={PAGE_PATHS.contact}
            onClick={(e) => handleQuote(e, 'Safety Compliance & PESO Copy Request')}
            className="text-xs font-semibold text-crimson hover:text-navy transition-colors whitespace-nowrap shrink-0 pt-1"
          >
            Request PESO safety dossier
          </a>
        </div>

        <ol className="divide-y divide-stroke">
          {INSPECTION_STEPS.map((entry) => (
            <li key={entry.step} className="py-3.5 first:pt-0 last:pb-0 flex gap-4 items-start">
              <span className="font-mono text-xs font-medium text-crimson tabular-nums pt-0.5 shrink-0">
                {entry.step}.
              </span>
              <div className="flex flex-col gap-1">
                <h3 className="font-display font-bold text-sm text-navy">{entry.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{entry.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}

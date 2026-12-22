import { useState, type MouseEvent } from 'react';
import { Check, Copy, Mail, MapPin, Phone } from 'lucide-react';
import { INQUIRY_PRESETS } from '../data/logistics';
import { PAGE_PATHS } from '../data/seo';

interface ContactPageProps {
  onQuotePrefill: (routeText: string) => void;
}

export function ContactPage({ onQuotePrefill }: ContactPageProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  async function handleCopy(key: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 1800);
    } catch {
      // Clipboard unavailable in restricted context
    }
  }

  function handleQuote(event: MouseEvent<HTMLAnchorElement>, text: string) {
    event.preventDefault();
    onQuotePrefill(text);
  }

  return (
    <>
      <section className="bg-tile border border-stroke rounded-2xl p-6 md:p-8 flex flex-col gap-3">
        <span className="font-mono text-xs font-medium text-crimson tracking-wide">
          24/7 dispatch &amp; contracts
        </span>
        <h1 className="font-display font-bold text-3xl text-navy leading-tight">
          Request a Chemical Tanker Freight Quote in Mumbai
        </h1>
        <p className="text-sm md:text-base text-muted leading-relaxed">
          Contact our Vashi dispatch hub or Taloja MIDC yard for bulk chemical transport booking,
          annual rate contracts, and live consignment tracking.
        </p>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
        <article className="bg-navy text-tile rounded-2xl p-6 flex flex-col justify-between gap-5">
          <div>
            <span className="font-mono text-xs text-tile/75">Head Office</span>
            <h2 className="font-display font-bold text-xl mt-1 leading-snug">
              How do I reach the Vashi dispatch hub?
            </h2>
            <p className="text-sm text-tile/80 mt-2 flex items-start gap-2 leading-relaxed">
              <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-tile/70" aria-hidden="true" />
              <span>Plot 42, Sector 19C, Vashi, Navi Mumbai, Maharashtra 400705</span>
            </p>
          </div>
          <div className="font-mono text-xs flex flex-col gap-2 text-tile/90 pt-3 border-t border-tile/15">
            <div className="flex items-center justify-between gap-2">
              <a
                href="tel:+912248903140"
                title="Call Vashi Dispatch Hub"
                className="inline-flex items-center gap-2 hover:text-crimson-soft transition-colors tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                Call Vashi: +91 22 4890 3140
              </a>
              <button
                type="button"
                onClick={() => handleCopy('vashi-phone', '+91 22 4890 3140')}
                aria-label="Copy Vashi dispatch phone number"
                className="inline-flex items-center gap-1 text-[11px] text-tile/70 hover:text-tile cursor-pointer"
              >
                {copiedKey === 'vashi-phone' ? (
                  <>
                    <Check className="w-3 h-3" aria-hidden="true" /> Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" aria-hidden="true" /> Copy
                  </>
                )}
              </button>
            </div>
            <div className="flex items-center justify-between gap-2">
              <a
                href="mailto:dispatch@svlogistics.in"
                title="Email SSV Logistics Dispatch"
                className="inline-flex items-center gap-2 hover:text-crimson-soft transition-colors"
              >
                <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                dispatch@svlogistics.in
              </a>
              <button
                type="button"
                onClick={() => handleCopy('vashi-mail', 'dispatch@svlogistics.in')}
                aria-label="Copy SSV Logistics dispatch email address"
                className="inline-flex items-center gap-1 text-[11px] text-tile/70 hover:text-tile cursor-pointer"
              >
                {copiedKey === 'vashi-mail' ? (
                  <>
                    <Check className="w-3 h-3" aria-hidden="true" /> Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" aria-hidden="true" /> Copy
                  </>
                )}
              </button>
            </div>
          </div>
        </article>

        <article className="bg-tile border border-stroke rounded-2xl p-6 flex flex-col justify-between gap-5">
          <div>
            <span className="font-mono text-xs text-crimson">Fleet Staging Yard</span>
            <h2 className="font-display font-bold text-xl text-navy mt-1 leading-snug">
              Where is the Taloja MIDC and JNPT staging yard?
            </h2>
            <p className="text-sm text-muted mt-2 flex items-start gap-2 leading-relaxed">
              <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-muted" aria-hidden="true" />
              <span>Plot J-18, Taloja Industrial Area, Panvel, Navi Mumbai 410208</span>
            </p>
          </div>
          <div className="font-mono text-xs flex flex-col gap-2 text-muted pt-3 border-t border-stroke">
            <span>Hours: 24/7 Operations</span>
            <div className="flex items-center justify-between gap-2">
              <a
                href="tel:+912248903199"
                title="Call Taloja MIDC Yard Desk"
                className="inline-flex items-center gap-2 text-ink hover:text-crimson transition-colors tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                Call Yard Desk: +91 22 4890 3199
              </a>
              <button
                type="button"
                onClick={() => handleCopy('yard-phone', '+91 22 4890 3199')}
                aria-label="Copy Taloja yard desk phone number"
                className="inline-flex items-center gap-1 text-[11px] text-muted hover:text-navy cursor-pointer"
              >
                {copiedKey === 'yard-phone' ? (
                  <>
                    <Check className="w-3 h-3" aria-hidden="true" /> Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" aria-hidden="true" /> Copy
                  </>
                )}
              </button>
            </div>
          </div>
        </article>
      </section>

      <section className="bg-tile border border-stroke rounded-2xl p-6 flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="font-display font-bold text-xl text-navy">
            How do I start bulk chemical transport booking or tracking?
          </h2>
          <p className="text-xs md:text-sm text-muted leading-relaxed">
            Choose an inquiry option below to pre-fill the chemical tanker freight quote form in the
            left sidebar; our Vashi dispatch hub replies within 2 hours.
          </p>
        </div>

        <div className="divide-y divide-stroke">
          {INQUIRY_PRESETS.map((preset) => (
            <div
              key={preset.title}
              className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div>
                <h3 className="font-display font-bold text-sm text-navy">{preset.title}</h3>
                <p className="text-xs text-muted mt-0.5">{preset.detail}</p>
              </div>
              <a
                href={PAGE_PATHS.contact}
                onClick={(e) => handleQuote(e, preset.prefill)}
                className="self-start sm:self-center px-3.5 py-2 rounded-xl bg-navy-soft text-navy text-xs font-semibold hover:bg-navy hover:text-tile transition-colors whitespace-nowrap shrink-0"
              >
                Start {preset.title}
              </a>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { CheckCircle2, RotateCcw } from 'lucide-react';

export interface QuoteSubmission {
  refId: string;
  company: string;
  contact: string;
  route: string;
  submittedAt: string;
}

interface QuoteFormProps {
  variant: 'rail' | 'wide';
  prefillRoute: string;
  prefillTrigger: number;
  confirmation: QuoteSubmission | null;
  onConfirm: (submission: QuoteSubmission) => void;
}

function generateRefId(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `SSV-${num}`;
}

function isValidContact(value: string): boolean {
  const trimmed = value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneDigits = trimmed.replace(/\D/g, '');
  return emailPattern.test(trimmed) || phoneDigits.length >= 8;
}

export function QuoteForm({
  variant,
  prefillRoute,
  prefillTrigger,
  confirmation,
  onConfirm,
}: QuoteFormProps) {
  const [company, setCompany] = useState('');
  const [contact, setContact] = useState('');
  const [route, setRoute] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [showNewForm, setShowNewForm] = useState(true);
  const companyInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (prefillTrigger > 0) {
      setRoute(prefillRoute);
      setError(null);
      setShowNewForm(true);
      setTimeout(() => {
        companyInputRef.current?.focus();
      }, 150);
    }
  }, [prefillRoute, prefillTrigger]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedCompany = company.trim();
    const trimmedContact = contact.trim();
    const trimmedRoute = route.trim();

    if (trimmedCompany.length < 2) {
      setError('Please enter your company name.');
      return;
    }
    if (!isValidContact(trimmedContact)) {
      setError('Enter a valid phone number or email address.');
      return;
    }
    if (trimmedRoute.length < 3) {
      setError('Specify a route corridor and required tanker capacity.');
      return;
    }

    const entry: QuoteSubmission = {
      refId: generateRefId(),
      company: trimmedCompany,
      contact: trimmedContact,
      route: trimmedRoute,
      submittedAt: new Date().toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    setError(null);
    setShowNewForm(false);
    setCompany('');
    setContact('');
    setRoute('');
    onConfirm(entry);
  }

  const formContent =
    !showNewForm && confirmation ? (
      <div className="rounded-xl border border-stroke bg-canvas p-4 flex flex-col gap-3">
        <div className="flex items-start gap-2.5">
          <CheckCircle2 className="w-5 h-5 text-navy shrink-0 mt-0.5" aria-hidden="true" />
          <div className="flex flex-col gap-1">
            <span className="font-display font-bold text-sm text-navy">Quote inquiry logged</span>
            <p className="text-xs text-muted leading-relaxed">
              Reference{' '}
              <span className="font-mono text-navy tabular-nums">{confirmation.refId}</span> for{' '}
              <span className="font-medium text-ink">{confirmation.company}</span> (
              {confirmation.route}).
            </p>
            <span className="font-mono text-[11px] text-muted tabular-nums">
              Logged at {confirmation.submittedAt} · Reply to {confirmation.contact}
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            setShowNewForm(true);
            setTimeout(() => companyInputRef.current?.focus(), 80);
          }}
          className="self-start inline-flex items-center gap-1.5 text-xs font-medium text-crimson hover:text-navy transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          Submit another inquiry
        </button>
      </div>
    ) : (
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-2.5">
        <label className="flex flex-col gap-1">
          <span className="text-[11px] font-medium text-muted">Company Name</span>
          <input
            ref={companyInputRef}
            type="text"
            required
            value={company}
            onChange={(e) => {
              setCompany(e.target.value);
              if (error) setError(null);
            }}
            placeholder="Aarti Industries Ltd."
            className="rounded-xl border border-stroke bg-canvas px-3 py-1.5 text-sm text-ink placeholder:text-muted/60 focus:border-navy focus:outline-none focus:ring-1 focus:ring-navy"
          />
        </label>

        <label className="flex flex-col gap-1">
          <span className="text-[11px] font-medium text-muted">Phone or Email</span>
          <input
            type="text"
            required
            value={contact}
            onChange={(e) => {
              setContact(e.target.value);
              if (error) setError(null);
            }}
            placeholder="+91 98201 44510"
            className="rounded-xl border border-stroke bg-canvas px-3 py-1.5 text-sm text-ink placeholder:text-muted/60 focus:border-navy focus:outline-none focus:ring-1 focus:ring-navy"
          />
        </label>

        <label className="flex flex-col gap-1">
          <span className="text-[11px] font-medium text-muted">Route &amp; Capacity</span>
          <input
            type="text"
            required
            value={route}
            onChange={(e) => {
              setRoute(e.target.value);
              if (error) setError(null);
            }}
            placeholder="Taloja to Dahej · 24 KL"
            className="rounded-xl border border-stroke bg-canvas px-3 py-1.5 text-sm text-ink placeholder:text-muted/60 focus:border-navy focus:outline-none focus:ring-1 focus:ring-navy"
          />
        </label>

        {error && (
          <p role="alert" className="text-xs font-medium text-crimson">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="w-full py-2 px-4 rounded-xl bg-crimson text-tile font-semibold text-sm hover:opacity-90 transition-opacity mt-1 cursor-pointer whitespace-nowrap"
        >
          Request Freight Quote
        </button>

        {confirmation && (
          <div className="flex items-center justify-between text-[11px] text-muted pt-0.5">
            <span className="font-mono tabular-nums">Last ref: {confirmation.refId}</span>
            <button
              type="button"
              onClick={() => setShowNewForm(false)}
              className="text-navy hover:underline cursor-pointer"
            >
              View details
            </button>
          </div>
        )}
      </form>
    );

  if (variant === 'wide') {
    return (
      <section
        id="contact-form"
        aria-labelledby="quote-form-heading"
        className="bg-tile border border-stroke rounded-2xl p-6 md:p-8 scroll-mt-20"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          <div className="md:col-span-5 flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-2.5">
              <span className="font-mono text-xs font-medium text-crimson tracking-wide">
                Contact &amp; dispatch
              </span>
              <h2
                id="quote-form-heading"
                className="font-display font-bold text-2xl text-navy leading-tight"
              >
                Request a Freight Quote
              </h2>
              <p className="text-sm text-muted leading-relaxed">
                Share your route corridor, cargo grade, and required tanker capacity. Our Mumbai
                dispatch team responds within 2 hours.
              </p>
            </div>

            <div className="pt-4 border-t border-stroke font-mono text-xs text-muted flex flex-col gap-1.5">
              <span className="text-navy font-medium">Vashi Dispatch Hub</span>
              <span>Vashi, Navi Mumbai 400705</span>
              <a
                href="tel:+912248903140"
                className="hover:text-navy transition-colors tabular-nums"
              >
                +91 22 4890 3140
              </a>
            </div>
          </div>

          <div className="md:col-span-7 flex flex-col justify-center">{formContent}</div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="contact-form"
      aria-labelledby="quote-form-heading"
      className="bg-tile border border-stroke rounded-2xl p-4 lg:p-5 flex flex-col gap-3 scroll-mt-20"
    >
      <div>
        <h2 id="quote-form-heading" className="font-display font-bold text-base lg:text-lg text-navy">
          Request a Freight Quote
        </h2>
        <p className="text-[11px] text-muted mt-0.5">Mumbai dispatch responds within 2 hours.</p>
      </div>

      {formContent}

      <div className="pt-2.5 border-t border-stroke font-mono text-[11px] text-muted flex flex-col gap-0.5">
        <span>Vashi, Navi Mumbai 400705</span>
        <a href="tel:+912248903140" className="hover:text-navy transition-colors tabular-nums">
          +91 22 4890 3140
        </a>
      </div>
    </section>
  );
}

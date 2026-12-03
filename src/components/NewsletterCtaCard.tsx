import React, { useId, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Mail,
  Sparkles,
} from 'lucide-react';

const NEWSLETTER_URL = 'https://www.levlhealth.com/newsletter/';
const STORAGE_KEY = 'levl_newsletter_subscribed_email';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface NewsletterCtaCardProps {
  source?: string;
  headingLevel?: 'h2' | 'h3';
  variant?: 'default' | 'compact';
  eyebrow?: string;
  heading?: string;
  description?: string;
}

function getSubscribeEndpoint(): string {
  if (typeof window !== 'undefined') {
    const host = window.location.hostname.toLowerCase();
    if (host === 'www.levlhealth.com' || host === 'levlhealth.com') {
      return '/api/newsletter/subscribe/';
    }
  }
  return 'https://www.levlhealth.com/api/newsletter/subscribe/';
}

export const NewsletterCtaCard: React.FC<NewsletterCtaCardProps> = ({
  source = 'research_hub_cta',
  headingLevel = 'h2',
  variant = 'default',
  eyebrow = 'Outpace Aging • Free Weekly Briefing',
  heading = 'Get New Longevity Studies Decoded Every Thursday',
  description = 'Join readers getting the 5 most consequential peer-reviewed aging papers, 1 evidence-backed protocol, and 1 actionable modality—distilled by the LEVL science team.',
}) => {
  const headingId = useId();
  const inputId = useId();
  const hintId = useId();
  const feedbackId = useId();
  const inputRef = useRef<HTMLInputElement>(null);

  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(() => {
    if (typeof window === 'undefined') return null;
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch {
      return null;
    }
  });
  const [email, setEmail] = useState('');
  const [hasBlurred, setHasBlurred] = useState(false);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const HeadingTag = headingLevel;

  const validateEmail = (value: string) => {
    const trimmed = value.trim();
    if (!trimmed) {
      return 'Enter your email address to subscribe.';
    }
    if (!EMAIL_PATTERN.test(trimmed)) {
      return 'Enter a valid email address (for example, you@domain.com).';
    }
    return '';
  };

  const handleBlur = () => {
    const trimmed = email.trim();
    if (!trimmed) {
      setHasBlurred(false);
      setErrorMessage('');
      return;
    }
    setHasBlurred(true);
    setErrorMessage(validateEmail(trimmed));
  };

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const next = e.target.value;
    setEmail(next);
    if (errorMessage && (!next.trim() || EMAIL_PATTERN.test(next.trim()))) {
      setErrorMessage('');
    }
    if (status === 'error') {
      setStatus('idle');
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim().toLowerCase();
    const validationError = validateEmail(trimmed);
    if (validationError) {
      setHasBlurred(true);
      setErrorMessage(validationError);
      setStatus('error');
      inputRef.current?.focus();
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    try {
      const res = await fetch(getSubscribeEndpoint(), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: trimmed,
          source,
          issueSlug: 'latest',
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.ok === false) {
        throw new Error(data.message || 'Could not complete signup. Please try again.');
      }

      try {
        localStorage.setItem(STORAGE_KEY, trimmed);
      } catch {
        // Ignore storage errors
      }
      setSubscribedEmail(trimmed);
      setStatus('success');
      setEmail('');
      setHasBlurred(false);
    } catch (err: unknown) {
      setStatus('error');
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Could not complete signup. Please try again.'
      );
      inputRef.current?.focus();
    }
  };

  const isSubscribed = Boolean(subscribedEmail) || status === 'success';
  const isCompact = variant === 'compact';

  return (
    <article
      aria-labelledby={headingId}
      className={`newsletter-cta-card relative overflow-hidden border border-emerald-400/25 bg-gradient-to-br from-emerald-950/35 via-[#0B1220]/95 to-cyan-950/30 shadow-2xl ${
        isCompact
          ? 'rounded-2xl p-4 sm:px-6 sm:py-5'
          : 'rounded-3xl p-6 sm:p-8 md:p-10'
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-cyan-500/15 blur-3xl"
      />

      <header className={`relative z-10 ${isCompact ? 'space-y-1.5' : 'space-y-3'}`}>
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-emerald-300">
          <Sparkles className="h-3 w-3 shrink-0" aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>
        <HeadingTag
          id={headingId}
          className={`font-bold tracking-tight text-white leading-tight mb-0 ${
            isCompact ? 'text-lg sm:text-xl' : 'text-2xl sm:text-3xl'
          }`}
        >
          {heading}
        </HeadingTag>
      </header>

      <p
        className={`relative z-10 text-gray-300 leading-relaxed max-w-[65ch] ${
          isCompact ? 'text-xs sm:text-sm' : 'text-sm sm:text-base'
        }`}
      >
        {description}
      </p>

      <footer className="relative z-10 newsletter-cta-card__actions">
        {isSubscribed ? (
          <div
            role="status"
            aria-live="polite"
            className="rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-4 space-y-3"
          >
            <div className="flex items-start gap-2.5">
              <CheckCircle2
                className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div className="space-y-1">
                <p className="text-sm font-bold text-white">
                  You&apos;re subscribed to Outpace Aging
                  {subscribedEmail && subscribedEmail !== 'subscriber@beehiiv'
                    ? ` (${subscribedEmail})`
                    : ''}
                  .
                </p>
                <p className="text-xs text-gray-300">
                  New peer-reviewed briefings arrive every Thursday.
                </p>
              </div>
            </div>

            <a
              href={NEWSLETTER_URL}
              className="newsletter-cta-card__btn inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-5 py-3 text-sm font-extrabold text-slate-950 hover:opacity-95 transition-opacity"
            >
              <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Browse Outpace Aging</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        ) : (
          <form
            method="POST"
            action="https://www.levlhealth.com/api/newsletter/subscribe/"
            onSubmit={handleSubmit}
            noValidate
            aria-labelledby={headingId}
            className="space-y-3"
          >
            <input type="hidden" name="source" value={source} />
            <input type="hidden" name="issueSlug" value="latest" />

            <div className="space-y-1.5">
              <label
                htmlFor={inputId}
                className="block text-sm font-semibold text-white"
              >
                Email address{' '}
                <span className="text-emerald-300" aria-hidden="true">
                  *
                </span>
              </label>
              <p id={hintId} className="text-xs text-gray-400">
                Free every Thursday. Unsubscribe anytime.
              </p>
              <input
                ref={inputRef}
                id={inputId}
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                spellCheck={false}
                autoCorrect="off"
                autoCapitalize="none"
                enterKeyHint="done"
                required
                value={email}
                onChange={handleInput}
                onBlur={handleBlur}
                aria-invalid={Boolean(errorMessage) && hasBlurred}
                aria-describedby={errorMessage ? `${hintId} ${feedbackId}` : hintId}
                placeholder="you@domain.com"
                className={`newsletter-cta-card__input w-full rounded-xl border bg-slate-950/90 px-4 py-3 text-white placeholder:text-slate-500 transition-colors ${
                  errorMessage
                    ? 'border-rose-400'
                    : 'border-white/20 hover:border-white/35'
                }`}
              />
            </div>

            <div id={feedbackId} aria-live="polite" className="min-h-[1rem]">
              {errorMessage && (
                <p className="flex items-center gap-1.5 text-xs font-semibold text-rose-400">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errorMessage}</span>
                </p>
              )}
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="newsletter-cta-card__btn flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-5 py-3 text-sm font-extrabold text-slate-950 shadow-lg hover:opacity-95 disabled:opacity-60 transition-opacity cursor-pointer"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{status === 'submitting' ? 'Subscribing...' : 'Subscribe Free'}</span>
              </button>

              <a
                href={NEWSLETTER_URL}
                className="newsletter-cta-card__btn inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-semibold text-white hover:bg-white/10 hover:border-white/30 transition-colors whitespace-nowrap"
              >
                <span>Browse Outpace Aging</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </form>
        )}
      </footer>
    </article>
  );
};

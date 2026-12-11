import { useState, type FormEvent } from 'react';

/**
 * Subscribe band — homepage, directly under the sticky header.
 *
 * Posts natively to Kit (ConvertKit): the form's action is the Kit form's
 * HTML-embed URL and the response lands in a hidden iframe, so the reader
 * never leaves the page. A browser form POST is not subject to CORS, which is
 * why no Worker or API key is involved. While SUBSCRIBE_ENDPOINT is empty the
 * form validates the address but reports that subscriptions are not connected
 * — it never pretends an address was saved.
 *
 * The input's name must stay `email_address` (what Kit's endpoint reads), and
 * SUBSCRIBE_ENDPOINT is the form's action URL from Kit's HTML embed (form
 * id 10169839); probe-verified against the live endpoint: 302 → /forms/success.
 */
const SUBSCRIBE_ENDPOINT = 'https://app.kit.com/forms/10169839/subscriptions';

type Status = { kind: 'idle' | 'invalid' | 'unconnected' | 'success'; message: string };

const IDLE: Status = { kind: 'idle', message: '' };

/** Status tones live in index.css (.subscribe-status…) with the band's
 *  hand-written `.dark` rules keyed to the html.dark toggle; Tailwind
 *  `dark:` now follows that toggle via `@custom-variant` (index.css:3). */
const STATUS_MODIFIER: Record<Status['kind'], string> = {
  idle: '',
  unconnected: '',
  invalid: ' subscribe-status--error',
  success: ' subscribe-status--success',
};

export const SubscribeSection = ({ id, variant = 'band' }: { id?: string; variant?: 'band' | 'inline' }) => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<Status>(IDLE);

  // The id prefix keeps every label/input/frame reference unique when the
  // band and an inline moment share one page (duplicate ids are invalid;
  // the two hidden frames may share a target name pattern but each form
  // posts to its own frame).
  const prefix = variant === 'inline' ? 'subscribe-inline' : 'subscribe';

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    const value = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      event.preventDefault();
      setStatus({ kind: 'invalid', message: 'That address does not look right — check it and try again.' });
      return;
    }
    if (!SUBSCRIBE_ENDPOINT) {
      event.preventDefault();
      setStatus({ kind: 'unconnected', message: 'Subscriptions are not connected yet — the form goes live with the mailing list.' });
      return;
    }
    // Valid: let the native POST proceed to the hidden iframe. The address is
    // deliberately NOT cleared — React state updates race the browser's form
    // serialization, and clearing could submit an empty field.
    setStatus({ kind: 'success', message: 'Check your inbox to confirm — one click and you\'re on the list.' });
  };

  const formId = `${prefix}-email`;
  const frameName = `ot-kit-${prefix}`;

  const form = (
    <>
      <form
        action={SUBSCRIBE_ENDPOINT}
        method="post"
        target={frameName}
        onSubmit={handleSubmit}
        className={variant === 'inline' ? 'subscribe-inline-form' : 'mt-3 flex flex-col sm:flex-row gap-3'}
        noValidate
      >
        <label htmlFor={formId} className="sr-only">
          Email address
        </label>
        <input
          id={formId}
          type="email"
          name="email_address"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (status.kind !== 'idle') setStatus(IDLE);
          }}
          placeholder="Enter your email"
          autoComplete="email"
          className={variant === 'inline' ? 'input-brutalist subscribe-inline-input' : 'input-brutalist w-full px-4 py-3 text-base'}
        />
        <button type="submit" className="btn-brutalist shrink-0">
          Subscribe
        </button>
      </form>
      {/* Kit's response (302 → success page) lands here so the reader stays
          on the page; the endpoint's ALLOWALL framing header was verified. */}
      <iframe
        name={frameName}
        title="Subscription confirmation"
        className="hidden"
        aria-hidden="true"
        tabIndex={-1}
      />
      <p
        role="status"
        aria-live="polite"
        className={`subscribe-status${STATUS_MODIFIER[status.kind]} mt-3 min-h-4 text-xs font-bold uppercase tracking-widest`}
      >
        {status.message}
      </p>
    </>
  );

  // Inline moment (Task 2.3): one compact form near the midpoint of long
  // articles. Cadence-neutral copy — no schedule is promised (Step 1: no
  // fixed Kit cadence). No id: anchors stay unique to the homepage band.
  if (variant === 'inline') {
    return (
      <aside aria-label="Subscribe" className="subscribe-inline">
        <p className="subscribe-inline-label">Deep dives, by email</p>
        {form}
      </aside>
    );
  }

  return (
    <section aria-label="Subscribe" className="subscribe-band" id={id}>
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-6">
        <div className="max-w-3xl mx-auto text-center">
          <p className="subscribe-band-label text-xs font-bold uppercase tracking-widest">
            New deep dives, by email
          </p>
          {form}
        </div>
      </div>
    </section>
  );
};

import { useRef, useState, type FormEvent } from 'react';
import { portfolio } from '../data/portfolio';
type Fields = { name: string; email: string; phone: string; message: string; website: string };
export default function ContactForm() {
  const [fields, setFields] = useState<Fields>({
    name: '',
    email: '',
    phone: '',
    message: '',
    website: '',
  });
  const [errors, setErrors] = useState<Partial<Fields>>({});
  const [state, setState] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [notice, setNotice] = useState('');
  const inFlight = useRef(false);
  const hosted = import.meta.env.VITE_CONTACT_MODE === 'formsubmit';
  function update(key: keyof Fields, value: string) {
    setFields((previous) => ({ ...previous, [key]: value }));
    setErrors((previous) => ({ ...previous, [key]: undefined }));
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;
    const next: Partial<Fields> = {};
    if (fields.name.trim().length < 2) next.name = 'Please enter at least 2 characters.';
    if (!/^(?!.*\.\.)[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim()))
      next.email = 'Please enter a valid email address.';
    if (
      fields.phone.trim() &&
      (!/^[+()\d .-]+$/.test(fields.phone) || !/^\d{7,15}$/.test(fields.phone.replace(/\D/g, '')))
    )
      next.phone = 'Please enter a valid phone number, including country code.';
    if (fields.message.trim().length < 10) next.message = 'Please write at least 10 characters.';
    setErrors(next);
    if (Object.keys(next).length) {
      setNotice('Please check the highlighted fields.');
      setState('error');
      document.getElementById(`contact-${Object.keys(next)[0]}`)?.focus();
      return;
    }
    inFlight.current = true;
    setState('sending');
    setNotice('');
    try {
      const response = await fetch(
        hosted
          ? `https://formsubmit.co/ajax/${portfolio.email}`
          : `${(import.meta.env.VITE_API_URL || '').replace(/\/$/, '')}/api/contact`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(
            hosted
              ? {
                  name: fields.name.trim(),
                  email: fields.email.trim(),
                  phone: fields.phone.trim() || 'Not provided',
                  message: fields.message.trim(),
                  _replyto: fields.email.trim(),
                  _subject: `Portfolio message from ${fields.name.trim()}`,
                  _template: 'table',
                  _honey: fields.website,
                  _url: `${(import.meta.env.VITE_SITE_URL || 'https://aahana-0204.github.io/Portfolio-Aahana/').replace(/\/$/, '')}/contact`,
                }
              : fields,
          ),
          signal: AbortSignal.timeout(90000),
        },
      );
      const data = await response.json().catch(() => null);
      if (!response.ok) {
        if (data?.errors && typeof data.errors === 'object') {
          const mapped: Partial<Fields> = {};
          for (const key of ['name', 'email', 'phone', 'message'] as const) {
            if (Array.isArray(data.errors[key]) && data.errors[key].length)
              mapped[key] = String(data.errors[key][0]);
          }
          setErrors(mapped);
          const first = Object.keys(mapped)[0];
          if (first) document.getElementById(`contact-${first}`)?.focus();
        }
        throw new Error(data?.message || 'Unable to send right now. Please email me directly.');
      }
      if (
        !response.headers.get('content-type')?.includes('application/json') ||
        !data ||
        typeof data.message !== 'string' ||
        !data.message.trim()
      )
        throw new Error(
          'I couldn’t confirm delivery. Your message is still here; please try again or email me directly.',
        );
      if (hosted && data.success !== true && data.success !== 'true')
        throw new Error(
          /activat/i.test(data.message)
            ? 'The message service is awaiting activation. Please email me directly for now.'
            : 'Your message was not accepted. Please try again or email me directly.',
        );
      setNotice(
        hosted
          ? 'Thank you. Your message has been submitted. I will reply using the details you shared.'
          : data.message,
      );
      setState('success');
      setFields({ name: '', email: '', phone: '', message: '', website: '' });
    } catch (error) {
      setState('error');
      setNotice(
        error instanceof Error && error.name !== 'TimeoutError'
          ? error.message
          : 'The request timed out. Please try again or email me directly.',
      );
    } finally {
      inFlight.current = false;
    }
  }
  return (
    <form onSubmit={submit} noValidate className="contact-form" aria-busy={state === 'sending'}>
      <div className="form-pair">
        {(['name', 'email'] as const).map((key) => (
          <div className="field" key={key}>
            <label htmlFor={`contact-${key}`}>
              {key === 'name' ? 'Your name' : 'Email address'}
            </label>
            <input
              id={`contact-${key}`}
              name={key}
              type={key === 'email' ? 'email' : 'text'}
              autoComplete={key}
              maxLength={key === 'name' ? 100 : 254}
              required
              value={fields[key]}
              onChange={(e) => update(key, e.target.value)}
              aria-invalid={!!errors[key]}
              aria-describedby={errors[key] ? `${key}-error` : undefined}
              placeholder={key === 'name' ? 'Alex Morgan' : 'alex@company.com'}
            />
            {errors[key] && (
              <span id={`${key}-error`} className="field-error">
                {errors[key]}
              </span>
            )}
          </div>
        ))}
      </div>
      <div className="field">
        <label htmlFor="contact-phone">
          Phone number <span className="optional-label">(optional)</span>
        </label>
        <input
          id="contact-phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          maxLength={30}
          value={fields.phone}
          onChange={(event) => update('phone', event.target.value)}
          placeholder="Include your country code"
          aria-invalid={!!errors.phone}
          aria-describedby={errors.phone ? 'phone-error' : undefined}
        />
        {errors.phone && (
          <span id="phone-error" className="field-error">
            {errors.phone}
          </span>
        )}
      </div>
      <div className="field">
        <label htmlFor="contact-message">What would you like to share?</label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          minLength={10}
          maxLength={5000}
          value={fields.message}
          onChange={(e) => update('message', e.target.value)}
          placeholder="A thought, a question, or something worth exploring…"
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'message-error' : undefined}
        />
        {errors.message && (
          <span id="message-error" className="field-error">
            {errors.message}
          </span>
        )}
      </div>
      <div className="honeypot" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={fields.website}
          onChange={(e) => setFields({ ...fields, website: e.target.value })}
        />
      </div>
      <button className="button button-dark" type="submit" disabled={state === 'sending'}>
        {state === 'sending' ? 'Sending your message…' : 'Send message'}
      </button>
      <p className="form-note">
        Your message and contact details are sent to my inbox so I can reply.
        {hosted && ' Sent securely via FormSubmit.'} Prefer email?{' '}
        <a className="inline-email" href={`mailto:${portfolio.email}`}>
          Email me directly
        </a>
        .
      </p>
      <div className={`form-status ${state}`} role="status" aria-live="polite">
        {notice}
      </div>
      {notice && (
        <div className={`toast ${state}`} role="status">
          <span>{notice}</span>
          <button type="button" onClick={() => setNotice('')} aria-label="Dismiss notification">
            ×
          </button>
        </div>
      )}
    </form>
  );
}

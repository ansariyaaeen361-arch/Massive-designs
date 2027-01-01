import { useEffect, useRef, useState } from 'react';
import ReCAPTCHA from 'react-google-recaptcha';
import { trackEvent } from '../../lib/analytics';

const RECAPTCHA_SITE_KEY = '6LejfA4sAAAAAIfWC1ZiojBIJX69nHSdFg7Thf0Z';

const initialState = { name: '', mail: '', number: '', message: '', consent: false };

export default function HeroLeadForm() {
  const [form, setForm] = useState(initialState);
  const [honeypot, setHoneypot] = useState('');
  const [formLoadedAt] = useState(() => Date.now());
  const [recaptchaToken, setRecaptchaToken] = useState('');
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const [showRecaptcha, setShowRecaptcha] = useState(false);
  const recaptchaRef = useRef(null);
  const recaptchaBoxRef = useRef(null);

  useEffect(() => {
    const el = recaptchaBoxRef.current;
    if (!el) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShowRecaptcha(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const resetForm = () => {
    setForm(initialState);
    setRecaptchaToken('');
    recaptchaRef.current?.reset();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.name || !form.mail) {
      setError('Please add your name and email.');
      return;
    }
    if (!form.consent) {
      setError('Please accept the consent checkbox to continue.');
      return;
    }
    if (!recaptchaToken) {
      setError('Please verify that you are not a robot.');
      return;
    }

    setStatus('submitting');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, service: '', recaptchaToken, website: honeypot, formLoadedAt }),
      });
      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Something went wrong. Please try again.');
      }

      setStatus('success');
      trackEvent('generate_lead', { form: 'hero_lead_form' });
      resetForm();
    } catch (err) {
      setStatus('error');
      setError(err.message);
      recaptchaRef.current?.reset();
      setRecaptchaToken('');
    }
  };

  return (
    <form className="hero-lead" aria-label="Request a free quote" onSubmit={handleSubmit}>
      <input
        className="trap"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
      />
      <div>
        <label className="sr-only" htmlFor="lead-name">
          Your name
        </label>
        <input
          id="lead-name"
          name="name"
          type="text"
          placeholder="Your name"
          autoComplete="name"
          required
          value={form.name}
          onChange={handleChange}
        />
        <label className="sr-only" htmlFor="lead-mail">
          Email
        </label>
        <input
          id="lead-mail"
          name="mail"
          type="email"
          placeholder="Email"
          autoComplete="email"
          required
          value={form.mail}
          onChange={handleChange}
        />
        <label className="sr-only" htmlFor="lead-number">
          Phone (optional)
        </label>
        <input
          id="lead-number"
          name="number"
          type="tel"
          placeholder="Phone (optional)"
          autoComplete="tel"
          value={form.number}
          onChange={handleChange}
        />
        <label className="sr-only" htmlFor="lead-message">
          Your message (optional)
        </label>
        <textarea
          id="lead-message"
          name="message"
          rows={2}
          placeholder="Tell us about your project (optional)"
          value={form.message}
          onChange={handleChange}
        />
        <button type="submit" disabled={status === 'submitting'}>
          {status === 'submitting' ? 'Sending...' : 'Get a free quote'}
        </button>
      </div>

      <label className="hero-lead-consent">
        <input type="checkbox" name="consent" required checked={form.consent} onChange={handleChange} />
        <span>
          I agree to receive texts and calls about my enquiry from Massive Designs. Reply STOP to opt out. Msg &amp;
          data rates may apply.
        </span>
      </label>

      <div ref={recaptchaBoxRef} className="hero-lead-recaptcha">
        {showRecaptcha && (
          <ReCAPTCHA ref={recaptchaRef} sitekey={RECAPTCHA_SITE_KEY} onChange={setRecaptchaToken} theme="dark" />
        )}
      </div>

      {status === 'success' && <p className="hero-lead-status is-success">Thanks! We reply within 12 hours, Monday to Friday.</p>}
      {error && <p className="hero-lead-status is-error">{error}</p>}
      {status !== 'success' && !error && <p>We reply within 12 hours, Monday to Friday.</p>}
    </form>
  );
}

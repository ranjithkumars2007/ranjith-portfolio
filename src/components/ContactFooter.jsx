import { useState } from 'react';
import { PROFILE } from '../data/profile';
import { Eyebrow, InViewBlock, SplitLines } from './Reveal';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(values) {
  const errors = {};
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!values.email.trim() || !EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.subject.trim() || values.subject.trim().length < 3) {
    errors.subject = 'Please add a short subject (at least 3 characters).';
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please include a message (at least 10 characters).';
  }
  return errors;
}

export default function ContactFooter() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
    if (status) setStatus(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus(null);
      return;
    }

    setErrors({});

    if (!PROFILE.contactEndpoint) {
      setStatus({
        type: 'config',
        message: PROFILE.email
          ? 'Validation passed, but no form backend endpoint is set yet. Reach out directly via the email link above or set contactEndpoint in src/data/profile.js.'
          : 'Validation passed, but email delivery is not configured yet. Add email and contactEndpoint in src/data/profile.js to enable real submissions.',
      });
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch(PROFILE.contactEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        }),
      });
      if (!response.ok) throw new Error('Request failed');
      setForm(INITIAL_FORM);
      setStatus({
        type: 'success',
        message: 'Message delivered successfully.',
      });
    } catch {
      setStatus({
        type: 'error',
        message:
          'Unable to send right now. Please try again later or connect via GitHub.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer
      id="contact"
      className="border-t border-[var(--line)] px-[var(--gutter)] pt-[var(--section)]"
    >
      <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-[var(--gutter)]">
        {/* Left: Editorial CTA */}
        <div className="lg:col-span-7">
          <Eyebrow>Let&apos;s Build</Eyebrow>

          <SplitLines
            lines={['Have something', 'worth building', 'together?']}
            className="mt-6 max-w-[18ch] font-display type-h1 uppercase text-[var(--foreground)] sm:type-display"
          />

          <InViewBlock delay={120}>
            <p className="mt-8 max-w-[44ch] type-lead text-[var(--muted)]">
              Have an opportunity, project idea, or professional discussion? Feel free to connect with me.
            </p>

            {/* Primary Contact Line (Real email + phone from resume) */}
            <div className="mt-10 flex flex-col items-start gap-4">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-baseline gap-3 break-all font-sans type-h3 font-semibold tracking-[-0.01em] text-[var(--foreground)] transition-all duration-300 hover:translate-x-[14px] hover:text-[var(--accent)] sm:gap-4 sm:type-h2"
              >
                <span>{PROFILE.email}</span>
                <span aria-hidden="true" className="text-[var(--accent)]">
                  ↗
                </span>
              </a>

              <a
                href={PROFILE.phoneHref}
                className="type-eyebrow font-medium uppercase tracking-[0.22em] text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
              >
                {PROFILE.phone}
              </a>
            </div>
          </InViewBlock>
        </div>

        {/* Right: Minimalist Hairline Contact Form */}
        <InViewBlock delay={160} className="lg:col-span-5">
          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            <div>
              <label
                htmlFor="contact-name"
                className="block type-eyebrow uppercase tracking-[0.2em] text-[var(--muted)]"
              >
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                aria-invalid={Boolean(errors.name)}
                className="mt-2 w-full border-0 border-b border-[var(--line-strong)] bg-transparent py-3 type-body text-[var(--foreground)] placeholder:text-[var(--muted)]/60 focus:border-[var(--accent)] focus:outline-none"
              />
              {errors.name && (
                <p role="alert" className="mt-1.5 text-sm text-[var(--accent)]">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block type-eyebrow uppercase tracking-[0.2em] text-[var(--muted)]"
              >
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                aria-invalid={Boolean(errors.email)}
                className="mt-2 w-full border-0 border-b border-[var(--line-strong)] bg-transparent py-3 type-body text-[var(--foreground)] placeholder:text-[var(--muted)]/60 focus:border-[var(--accent)] focus:outline-none"
              />
              {errors.email && (
                <p role="alert" className="mt-1.5 text-sm text-[var(--accent)]">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block type-eyebrow uppercase tracking-[0.2em] text-[var(--muted)]"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={form.subject}
                onChange={handleChange}
                placeholder="Internship / project inquiry"
                aria-invalid={Boolean(errors.subject)}
                className="mt-2 w-full border-0 border-b border-[var(--line-strong)] bg-transparent py-3 type-body text-[var(--foreground)] placeholder:text-[var(--muted)]/60 focus:border-[var(--accent)] focus:outline-none"
              />
              {errors.subject && (
                <p role="alert" className="mt-1.5 text-sm text-[var(--accent)]">
                  {errors.subject}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block type-eyebrow uppercase tracking-[0.2em] text-[var(--muted)]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about the opportunity or idea..."
                aria-invalid={Boolean(errors.message)}
                className="mt-2 w-full resize-y border-0 border-b border-[var(--line-strong)] bg-transparent py-3 type-body text-[var(--foreground)] placeholder:text-[var(--muted)]/60 focus:border-[var(--accent)] focus:outline-none"
              />
              {errors.message && (
                <p role="alert" className="mt-1.5 text-sm text-[var(--accent)]">
                  {errors.message}
                </p>
              )}
            </div>

            {status && (
              <div
                role="status"
                aria-live="polite"
                className="space-y-2 border-l-2 border-[var(--accent)] pl-4 type-body text-[var(--foreground)]/85"
              >
                <p>{status.message}</p>
                {status.type === 'config' && (
                  <a
                    href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                      form.subject || 'Portfolio Inquiry'
                    )}&body=${encodeURIComponent(
                      `Hi Ranjith,\n\n${form.message || ''}\n\n— ${form.name || ''}${
                        form.email ? ` (${form.email})` : ''
                      }`
                    )}`}
                    className="inline-flex items-center gap-1.5 font-semibold text-[var(--accent)] underline underline-offset-4"
                  >
                    <span>Open draft in email app</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="group inline-flex items-center gap-3 bg-[var(--accent)] px-7 py-3.5 type-eyebrow font-semibold uppercase tracking-[0.2em] text-[#08080a] transition-opacity hover:opacity-90 disabled:opacity-60"
            >
              <span>{submitting ? 'Sending...' : 'Send Message'}</span>
              <span aria-hidden="true">↗</span>
            </button>
          </form>
        </InViewBlock>
      </div>

      {/* Bottom Footer Bar (extra mobile clearance for fixed bottom tab bar) */}
      <div
        style={{
          paddingBottom: 'calc(5.75rem + env(safe-area-inset-bottom))',
        }}
        className="mt-[var(--section)] grid grid-cols-1 gap-10 border-t border-[var(--line)] pt-12 md:!pb-12 lg:grid-cols-12"
      >
        <div className="lg:col-span-6">
          <p className="font-display type-h2 uppercase leading-none text-[var(--foreground)]">
            {PROFILE.name}
          </p>
          <p className="mt-4 type-eyebrow uppercase tracking-[0.22em] text-[var(--muted)]">
            Aspiring Software Developer &middot; Web Developer
          </p>
        </div>

        <nav aria-label="Social" className="lg:col-span-3">
          <ul className="space-y-3 type-body">
            <li>
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="social-rule-link"
              >
                GitHub
              </a>
            </li>
            <li>
              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="social-rule-link"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a href={`mailto:${PROFILE.email}`} className="social-rule-link">
                Email
              </a>
            </li>
            <li>
              <a href={PROFILE.resumeUrl} download="Ranjith_Kumar_Resume.pdf" className="social-rule-link">
                Resume PDF
              </a>
            </li>
          </ul>
        </nav>

        <div className="lg:col-span-3 lg:text-right">
          <p className="type-eyebrow uppercase tracking-[0.18em] text-[var(--muted)]">
            &copy; 2026 {PROFILE.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

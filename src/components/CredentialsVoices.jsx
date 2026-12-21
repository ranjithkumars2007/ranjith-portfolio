import { useState } from 'react';
import { Award, ChevronDown, Trophy } from 'lucide-react';
import { CERTIFICATES, EDUCATION } from '../data/profile';
import { Eyebrow, InViewBlock, SplitLines, WordReveal } from './Reveal';

export default function CredentialsVoices({ onViewCertificate }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [mobileOpenIdx, setMobileOpenIdx] = useState(0);

  const current = CERTIFICATES[activeIdx] || CERTIFICATES[0];
  const isHackathon = current.id === 'kpr-hackathon';
  const CurrentIcon = isHackathon ? Trophy : Award;

  return (
    <section
      id="certificates"
      className="scroll-mt-16 border-t border-[var(--line)] px-[var(--gutter)] pb-[var(--section)] pt-24 sm:pt-28 lg:pt-[var(--section)]"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
        <div>
          <Eyebrow>Certifications &amp; Achievements</Eyebrow>
          <SplitLines
            lines={['Verified credentials.']}
            className="mt-5 font-display type-h2 uppercase leading-none text-[var(--foreground)] sm:mt-6"
          />
        </div>
        <p className="type-eyebrow font-medium uppercase tracking-[0.22em] text-[var(--muted)]">
          0{CERTIFICATES.length} / Records
        </p>
      </div>

      {/* ───────────────────────────────────────────────────────────────
          MOBILE & TABLET (< lg) — App-Style Inline Accordion Cards
          Details & certificate scans expand right where you tap.
      ─────────────────────────────────────────────────────────────────── */}
      <div className="mt-10 space-y-3 lg:hidden">
        {CERTIFICATES.map((cert, idx) => {
          const isOpen = mobileOpenIdx === idx;
          const Icon = cert.id === 'kpr-hackathon' ? Trophy : Award;
          return (
            <div
              key={cert.id}
              className={`overflow-hidden rounded-xl border transition-colors duration-300 ${
                isOpen
                  ? 'border-[var(--accent)]/60 bg-[var(--surface)]/90'
                  : 'border-[var(--line)] bg-[var(--surface)]/45'
              }`}
            >
              <button
                type="button"
                onClick={() => setMobileOpenIdx(isOpen ? -1 : idx)}
                aria-expanded={isOpen}
                className="flex w-full items-center gap-3.5 px-4 py-4 text-left active:bg-[var(--surface-2)]/60"
              >
                <span
                  className={`shrink-0 text-[0.72rem] font-semibold tabular-nums tracking-[0.16em] ${
                    isOpen ? 'text-[var(--accent)]' : 'text-[var(--muted)]'
                  }`}
                >
                  0{idx + 1}
                </span>

                <div className="min-w-0 flex-1">
                  <p
                    className={`font-sans text-[1rem] font-semibold leading-snug tracking-[-0.01em] ${
                      isOpen ? 'text-[var(--foreground)]' : 'text-[var(--foreground)]/85'
                    }`}
                  >
                    {cert.title}
                  </p>
                  <p className="mt-1 text-[0.68rem] uppercase tracking-[0.14em] text-[var(--muted)]">
                    {cert.organization} &middot; {cert.domain}
                  </p>
                </div>

                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[var(--muted)] transition-transform duration-300 ${
                    isOpen ? 'rotate-180 text-[var(--accent)]' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {isOpen && (
                <div className="border-t border-[var(--line)] px-4 pb-5 pt-4">
                  {cert.image ? (
                    <button
                      type="button"
                      onClick={() => onViewCertificate(cert)}
                      className="mb-4 block w-full overflow-hidden rounded-lg border border-[var(--line-strong)] bg-white p-2 active:scale-[0.99]"
                    >
                      <img
                        src={cert.image}
                        alt={`${cert.title} — ${cert.organization}`}
                        className="mx-auto max-h-[260px] w-full object-contain"
                      />
                    </button>
                  ) : (
                    <div className="mb-4 flex items-center gap-3 rounded-lg border border-[var(--line)] bg-[var(--background)]/60 px-3.5 py-3">
                      <Icon
                        className="h-6 w-6 shrink-0 text-[var(--accent)]"
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <p className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-[var(--foreground)]">
                          {cert.organization}
                        </p>
                        <p className="text-[0.68rem] uppercase tracking-[0.12em] text-[var(--muted)]">
                          {cert.duration}
                        </p>
                      </div>
                    </div>
                  )}

                  <p className="text-[0.9rem] leading-relaxed text-[var(--foreground)]/90">
                    “{cert.note}”
                  </p>

                  <p className="mt-3 text-[0.68rem] uppercase tracking-[0.16em] text-[var(--muted)]">
                    {cert.organization} &mdash; {cert.duration}
                  </p>

                  {cert.image && (
                    <button
                      type="button"
                      onClick={() => onViewCertificate(cert)}
                      className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-3 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-[#08080a] active:scale-[0.98]"
                    >
                      <span>Open Certificate Preview</span>
                      <span aria-hidden="true">↗</span>
                    </button>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* ───────────────────────────────────────────────────────────────
          DESKTOP (lg+) — Interactive Voices-Style 2-Column Selector
      ─────────────────────────────────────────────────────────────────── */}
      <div className="mt-16 hidden lg:grid lg:grid-cols-12 lg:gap-[var(--gutter)]">
        <ul className="lg:col-span-6">
          {CERTIFICATES.map((cert, idx) => {
            const active = idx === activeIdx;
            return (
              <li key={cert.id}>
                <button
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onFocus={() => setActiveIdx(idx)}
                  className={`flex w-full items-baseline gap-5 border-t border-[var(--line)] py-6 text-left transition-colors ${
                    idx === CERTIFICATES.length - 1 ? 'border-b' : ''
                  }`}
                >
                  <span
                    className={`type-eyebrow tabular-nums tracking-[0.18em] transition-colors ${
                      active ? 'text-[var(--accent)]' : 'text-[var(--muted)]'
                    }`}
                  >
                    0{idx + 1}
                  </span>

                  <div className="min-w-0 flex-1">
                    <p
                      className={`font-sans type-h3 font-semibold tracking-[-0.01em] transition-colors ${
                        active ? 'text-[var(--foreground)]' : 'text-[var(--muted)]'
                      }`}
                    >
                      {cert.title}
                    </p>
                    <p className="mt-1 type-eyebrow uppercase tracking-[0.18em] text-[var(--muted)]">
                      {cert.organization} &middot; {cert.domain}
                    </p>
                  </div>

                  <span
                    aria-hidden="true"
                    className="h-px shrink-0 bg-[var(--accent)] transition-all duration-300"
                    style={{ width: active ? '2.5rem' : '0rem' }}
                  />
                </button>
              </li>
            );
          })}
        </ul>

        {/* Featured Credential Panel */}
        <div className="grid grid-cols-1 items-start gap-8 sm:grid-cols-[1fr_auto] lg:sticky lg:top-28 lg:col-span-6">
          <blockquote className="order-2 sm:order-1">
            <p className="max-w-[30ch] font-sans type-h3 font-medium leading-[1.3] tracking-[-0.01em] text-[var(--foreground)]">
              <WordReveal key={current.id} text={`“${current.note}”`} />
            </p>

            <footer className="mt-8 type-eyebrow uppercase tracking-[0.18em] text-[var(--muted)]">
              {current.organization} &mdash; {current.duration}
            </footer>

            {current.image && (
              <button
                type="button"
                onClick={() => onViewCertificate(current)}
                className="mt-7 inline-flex items-center gap-2 font-sans type-body font-semibold text-[var(--foreground)] underline decoration-[var(--accent)] underline-offset-8 transition-all duration-300 hover:translate-x-2 hover:text-[var(--accent)]"
              >
                <span>Open Certificate Preview</span>
                <span aria-hidden="true" className="text-[var(--accent)]">
                  ↗
                </span>
              </button>
            )}
          </blockquote>

          <button
            type="button"
            onClick={() => onViewCertificate(current)}
            className={`order-1 flex aspect-[4/5] w-full cursor-pointer flex-col items-center justify-center overflow-hidden rounded-[0.125rem] border border-[var(--line-strong)] text-center transition-colors hover:border-[var(--accent)] sm:order-2 sm:w-60 ${
              current.image ? 'bg-white p-2' : 'bg-[var(--surface)] p-6'
            }`}
          >
            {current.image ? (
              <img
                src={current.image}
                alt={`${current.title} — ${current.organization}`}
                className="h-full w-full object-contain"
              />
            ) : (
              <>
                <CurrentIcon
                  className="h-10 w-10 text-[var(--accent)]"
                  aria-hidden="true"
                />
                <p className="mt-5 font-display type-h3 uppercase text-[var(--foreground)]">
                  {current.organization}
                </p>
                <p className="mt-2 type-eyebrow uppercase tracking-[0.16em] text-[var(--muted)]">
                  {current.domain}
                </p>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Education Timeline Band */}
      <div id="education" className="mt-20 border-t border-[var(--line)] pt-16 sm:mt-28 sm:pt-20">
        <Eyebrow>Education</Eyebrow>
        <SplitLines
          lines={['Academic timeline.']}
          className="mt-5 font-display type-h2 uppercase leading-none text-[var(--foreground)] sm:mt-6"
        />

        <div className="mt-10 grid grid-cols-1 gap-4 md:mt-12 md:grid-cols-3 md:gap-x-[var(--gutter)] md:gap-y-0 md:border-t md:border-[var(--line)]">
          {EDUCATION.map((edu, idx) => (
            <InViewBlock
              key={edu.id}
              delay={idx * 90}
              className="flex flex-col rounded-xl border border-[var(--line)] bg-[var(--surface)]/50 p-5 md:rounded-none md:border-0 md:border-b md:bg-transparent md:px-0 md:py-10"
            >
              <p className="type-eyebrow font-medium uppercase tracking-[0.2em] text-[var(--accent)]">
                {edu.duration} &middot; {edu.status}
              </p>
              <h3 className="mt-3 font-sans type-h3 font-semibold tracking-[-0.01em] text-[var(--foreground)] md:mt-4">
                {edu.degree}
              </h3>
              <p className="mt-1.5 type-body text-[var(--foreground)]/85 md:mt-2">
                {edu.institution}
              </p>
              <p className="mt-3 font-display type-h3 uppercase text-[var(--accent)]">
                {edu.score}
              </p>
              <p className="mt-2.5 type-body text-[var(--muted)] md:mt-3">
                {edu.summary}
              </p>
            </InViewBlock>
          ))}
        </div>
      </div>
    </section>
  );
}

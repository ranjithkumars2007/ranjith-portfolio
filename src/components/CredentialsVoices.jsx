import { useState } from 'react';
import { Award, Trophy } from 'lucide-react';
import { CERTIFICATES, EDUCATION } from '../data/profile';
import { Eyebrow, InViewBlock, SplitLines, WordReveal } from './Reveal';

export default function CredentialsVoices({ onViewCertificate }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = CERTIFICATES[activeIdx] || CERTIFICATES[0];
  const isHackathon = current.id === 'kpr-hackathon';
  const CurrentIcon = isHackathon ? Trophy : Award;

  return (
    <section
      id="certificates"
      className="border-t border-[var(--line)] px-[var(--gutter)] py-[var(--section)]"
    >
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Eyebrow>Certifications &amp; Achievements</Eyebrow>
          <SplitLines
            lines={['Verified credentials.']}
            className="mt-6 font-display type-h2 uppercase leading-none text-[var(--foreground)]"
          />
        </div>
        <p className="type-eyebrow font-medium uppercase tracking-[0.22em] text-[var(--muted)]">
          0{CERTIFICATES.length} / Records
        </p>
      </div>

      {/* Interactive Voices-style Selector */}
      <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-[var(--gutter)]">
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
        <div className="grid grid-cols-1 items-start gap-8 sm:grid-cols-[1fr_auto] lg:col-span-6 lg:sticky lg:top-28">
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
      <div id="education" className="mt-28 border-t border-[var(--line)] pt-20">
        <Eyebrow>Education</Eyebrow>
        <SplitLines
          lines={['Academic timeline.']}
          className="mt-6 font-display type-h2 uppercase leading-none text-[var(--foreground)]"
        />

        <div className="mt-12 grid grid-cols-1 gap-x-[var(--gutter)] border-t border-[var(--line)] md:grid-cols-3">
          {EDUCATION.map((edu, idx) => (
            <InViewBlock
              key={edu.id}
              delay={idx * 90}
              className="flex flex-col border-b border-[var(--line)] py-10"
            >
              <p className="type-eyebrow font-medium uppercase tracking-[0.2em] text-[var(--accent)]">
                {edu.duration} &middot; {edu.status}
              </p>
              <h3 className="mt-4 font-sans type-h3 font-semibold tracking-[-0.01em] text-[var(--foreground)]">
                {edu.degree}
              </h3>
              <p className="mt-2 type-body text-[var(--foreground)]/85">
                {edu.institution}
              </p>
              <p className="mt-3 font-display type-h3 uppercase text-[var(--accent)]">
                {edu.score}
              </p>
              <p className="mt-3 type-body text-[var(--muted)]">
                {edu.summary}
              </p>
            </InViewBlock>
          ))}
        </div>
      </div>
    </section>
  );
}

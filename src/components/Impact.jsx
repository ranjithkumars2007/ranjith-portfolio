import { CERTIFICATES, EXPERIENCE, PROFILE } from '../data/profile';
import { Eyebrow, InViewBlock, SplitLines } from './Reveal';

export default function Impact({ onViewCertificate }) {
  return (
    <section
      id="experience"
      className="border-t border-[var(--line)] px-[var(--gutter)] py-[var(--section)]"
    >
      {/* Header Row */}
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Eyebrow>Experience &amp; Snapshot</Eyebrow>
          <SplitLines
            lines={['The journey so far.']}
            className="mt-6 font-display type-h2 uppercase leading-none text-[var(--foreground)]"
          />
        </div>
        <p className="type-eyebrow font-medium uppercase tracking-[0.22em] text-[var(--muted)]">
          Verified facts
        </p>
      </div>

      {/* 4-Column Hairline Stats Row (strictly factual, zero invented metrics) */}
      <dl className="mt-16 grid grid-cols-1 border-t border-[var(--line)] sm:grid-cols-2 lg:grid-cols-4">
        {PROFILE.snapshotFacts.map((stat, idx) => (
          <InViewBlock
            key={stat.label}
            delay={idx * 110}
            className={`group flex flex-col gap-4 border-b border-[var(--line)] py-10 lg:py-12 ${
              idx % 2 === 1 ? 'sm:border-l sm:pl-8' : ''
            } ${
              idx > 0 ? 'lg:border-l lg:pl-8' : 'lg:border-l-0 lg:pl-0'
            }`}
          >
            <dd className="font-display type-display leading-none text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--accent)]">
              {stat.value}
            </dd>
            <dt className="max-w-[20ch] type-body uppercase tracking-[0.14em] text-[var(--muted)]">
              {stat.label}
            </dt>
          </InViewBlock>
        ))}
      </dl>

      {/* Internship Timeline Entries */}
      <div className="mt-20 border-t border-[var(--line)]">
        {EXPERIENCE.map((item, idx) => {
          const cert = item.certificateId
            ? CERTIFICATES.find((c) => c.id === item.certificateId)
            : null;
          return (
            <InViewBlock
              key={item.id}
              as="article"
              delay={idx * 100}
              className="grid grid-cols-1 gap-8 border-b border-[var(--line)] py-12 lg:grid-cols-12 lg:gap-[var(--gutter)]"
            >
              <div className="lg:col-span-5">
                <p className="type-eyebrow font-medium uppercase tracking-[0.22em] text-[var(--accent)]">
                  {item.type} &middot; {item.duration}
                </p>
                <h3 className="mt-3 font-display type-h2 uppercase text-[var(--foreground)]">
                  {item.company}
                </h3>
                <p className="mt-2 font-sans type-h3 font-medium text-[var(--muted)]">
                  {item.role}
                </p>
              </div>

              <div className="lg:col-span-7">
                <p className="max-w-[54ch] type-lead text-[var(--foreground)]/90">
                  {item.description}
                </p>

                <ul className="mt-6 space-y-2.5 type-body text-[var(--muted)]">
                  {item.highlights.map((pt) => (
                    <li key={pt} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                {cert && (
                  <button
                    type="button"
                    onClick={() => onViewCertificate(cert)}
                    className="mt-8 inline-flex items-center gap-2 font-sans type-body font-semibold text-[var(--foreground)] underline decoration-[var(--accent)] underline-offset-8 transition-all duration-300 hover:translate-x-2 hover:text-[var(--accent)]"
                  >
                    <span>View Internship Certificate</span>
                    <span aria-hidden="true" className="text-[var(--accent)]">
                      ↗
                    </span>
                  </button>
                )}
              </div>
            </InViewBlock>
          );
        })}
      </div>
    </section>
  );
}

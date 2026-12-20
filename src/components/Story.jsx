import { PROFILE } from '../data/profile';
import { Eyebrow, InViewBlock, SplitLines } from './Reveal';

export default function Story() {
  return (
    <section
      id="story"
      className="px-[var(--gutter)] py-[var(--section)]"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-[var(--gutter)]">
        {/* Left: Eyebrow, Heading & Intro Copy */}
        <div className="lg:col-span-6">
          <Eyebrow>The Story</Eyebrow>

          <SplitLines
            lines={['Building', 'meaningful', 'digital solutions.']}
            className="mt-6 max-w-[16ch] font-display type-h2 uppercase text-[var(--foreground)] sm:type-h1"
          />

          <InViewBlock delay={140} className="mt-8 space-y-5 max-w-[46ch] type-lead text-[var(--muted)]">
            {PROFILE.introParagraphs.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </InViewBlock>
        </div>

        {/* Right: Hairline Numbered Details */}
        <div className="lg:col-span-6 lg:pt-2">
          <ul>
            {PROFILE.principles.map((item, idx) => (
              <InViewBlock
                key={item.index}
                as="li"
                delay={idx * 90}
                className={`grid grid-cols-[auto_1fr] gap-x-6 border-t border-[var(--line)] py-8 ${
                  idx === PROFILE.principles.length - 1 ? 'border-b' : ''
                }`}
              >
                <span className="font-sans type-h3 font-semibold tabular-nums text-[var(--accent)]">
                  {item.index}
                </span>
                <div>
                  <h3 className="font-sans type-h3 font-semibold tracking-[-0.01em] text-[var(--foreground)]">
                    {item.title}
                  </h3>
                  <p className="mt-3 max-w-[44ch] type-body text-[var(--muted)]">
                    {item.body}
                  </p>
                </div>
              </InViewBlock>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

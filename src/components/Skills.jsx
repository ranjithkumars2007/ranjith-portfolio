import { SKILL_CATEGORIES } from '../data/skills';
import { Eyebrow, InViewBlock, SplitLines } from './Reveal';

const TIER_CLASS = {
  'Project Experience': 'border-[var(--accent)] text-[var(--accent)]',
  Certified: 'border-[var(--accent)] text-[var(--foreground)]',
  'Internship Exposure': 'border-[var(--line-strong)] text-[var(--foreground)]',
  Familiar: 'border-[var(--line-strong)] text-[var(--foreground)]',
  Coursework: 'border-[var(--line)] text-[var(--muted)]',
  Learning: 'border-[var(--line)] text-[var(--muted)]',
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="border-t border-[var(--line)] px-[var(--gutter)] py-[var(--section)]"
    >
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Eyebrow>Technical Skills</Eyebrow>
          <SplitLines
            lines={['Tools, languages', '& fundamentals.']}
            className="mt-6 max-w-[16ch] font-display type-h2 uppercase text-[var(--foreground)] sm:type-h1"
          />
        </div>
        <p className="type-eyebrow font-medium uppercase tracking-[0.22em] text-[var(--muted)]">
          06 / Disciplines
        </p>
      </div>

      <div className="mt-16 grid grid-cols-1 gap-x-[var(--gutter)] border-t border-[var(--line)] md:grid-cols-2 lg:grid-cols-3">
        {SKILL_CATEGORIES.map((category, idx) => (
          <InViewBlock
            key={category.id}
            delay={idx * 75}
            className="flex flex-col border-b border-[var(--line)] py-10"
          >
            <div className="flex items-baseline justify-between gap-4">
              <span className="font-sans type-eyebrow font-semibold tabular-nums tracking-[0.2em] text-[var(--accent)]">
                0{idx + 1}
              </span>
              <span className="type-eyebrow uppercase tracking-[0.18em] text-[var(--muted)]">
                {category.skills.length} {category.skills.length === 1 ? 'skill' : 'skills'}
              </span>
            </div>

            <h3 className="mt-4 font-sans type-h3 font-semibold tracking-[-0.01em] text-[var(--foreground)]">
              {category.title}
            </h3>

            <p className="mt-2 type-body text-[var(--muted)]">
              {category.description}
            </p>

            <ul className="mt-6 space-y-3">
              {category.skills.map((skill) => (
                <li
                  key={skill.name}
                  className="flex items-center justify-between gap-3 border-t border-[var(--line)] pt-3"
                >
                  <span className="type-body font-medium text-[var(--foreground)]">
                    {skill.name}
                  </span>
                  <span
                    className={`rounded-full border px-3 py-1 text-[0.7rem] font-medium uppercase tracking-[0.14em] whitespace-nowrap ${
                      TIER_CLASS[skill.level] || TIER_CLASS.Learning
                    }`}
                  >
                    {skill.level}
                  </span>
                </li>
              ))}
            </ul>
          </InViewBlock>
        ))}
      </div>
    </section>
  );
}

import { useMemo } from 'react';
import { SKILL_CATEGORIES } from '../data/skills';
import { Eyebrow, SplitLines } from './Reveal';
import { CardHandGallery } from './ui/card-hand-gallery';

import languagesCard from '../assets/skills/languages.svg';
import frontendCard from '../assets/skills/frontend.svg';
import backendCard from '../assets/skills/backend-db.svg';
import crmCard from '../assets/skills/crm-automation.svg';
import toolsCard from '../assets/skills/tools.svg';
import coreCard from '../assets/skills/core-knowledge.svg';

const CARD_IMAGES = {
  languages: languagesCard,
  frontend: frontendCard,
  'backend-db': backendCard,
  'crm-automation': crmCard,
  tools: toolsCard,
  'core-knowledge': coreCard,
};

const TIER_CLASS = {
  'Project Experience': 'border-[var(--accent)] text-[var(--accent)]',
  Certified: 'border-[var(--accent)] text-[var(--foreground)]',
  'Internship Exposure': 'border-[var(--line-strong)] text-[var(--foreground)]',
  Familiar: 'border-[var(--line-strong)] text-[var(--foreground)]',
  Coursework: 'border-[var(--line)] text-[var(--muted)]',
  Learning: 'border-[var(--line)] text-[var(--muted)]',
};

export default function Skills() {
  const cards = useMemo(
    () =>
      SKILL_CATEGORIES.map((category) => ({
        id: category.id,
        src: CARD_IMAGES[category.id] || languagesCard,
        title: category.title,
        description: category.description,
        skills: category.skills,
      })),
    []
  );

  return (
    <section
      id="skills"
      className="overflow-x-clip border-t border-[var(--line)] px-[var(--gutter)] py-[var(--section)]"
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
          0{SKILL_CATEGORIES.length} / Disciplines
        </p>
      </div>

      {/* Interactive Card-Hand Fan Gallery */}
      <div className="mt-14 lg:mt-16">
        <CardHandGallery
          cards={cards}
          cardWidth={236}
          renderRightPanel={(activeCard) => (
            <div className="text-left">
              <p className="type-body text-[var(--muted)]">
                {activeCard.description}
              </p>

              <ul className="mt-5 space-y-2.5 border-t border-[var(--line)] pt-4">
                {activeCard.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="flex items-center justify-between gap-3 border-b border-[var(--line)] pb-2.5 last:border-b-0 last:pb-0"
                  >
                    <span className="text-[0.95rem] font-medium text-[var(--foreground)]">
                      {skill.name}
                    </span>
                    <span
                      className={`shrink-0 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[0.65rem] font-medium uppercase tracking-[0.12em] ${
                        TIER_CLASS[skill.level] || TIER_CLASS.Learning
                      }`}
                    >
                      {skill.level}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        />
      </div>
    </section>
  );
}

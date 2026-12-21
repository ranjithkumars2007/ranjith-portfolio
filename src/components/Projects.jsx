import { useCallback, useState } from 'react';
import { PROJECTS } from '../data/projects';
import { PROFILE } from '../data/profile';
import ProjectGradientCarousel, { CARD_TINTS, FALLBACK_TINT } from './ProjectGradientCarousel';
import { Eyebrow, SplitLines } from './Reveal';

export default function Projects() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleActiveChange = useCallback((_, idx) => {
    setActiveIndex(idx);
  }, []);

  const activeProject = PROJECTS[activeIndex] || PROJECTS[0];
  const activeTint = CARD_TINTS[activeProject.id] || FALLBACK_TINT;

  return (
    <section
      id="projects"
      className="relative overflow-x-clip border-t border-[var(--line)] px-[var(--gutter)] py-[var(--section)]"
    >
      {/* Pure GPU Opacity Crossfading Ambient Gradient Layers */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        {PROJECTS.map((project, idx) => {
          const tint = CARD_TINTS[project.id] || FALLBACK_TINT;
          return (
            <div
              key={project.id}
              className="absolute inset-0 transition-opacity duration-700 ease-out"
              style={{
                opacity: idx === activeIndex ? 1 : 0,
                background: `
                  radial-gradient(58% 52% at 50% 44%, ${tint.glowA} 0%, transparent 72%),
                  radial-gradient(45% 40% at 80% 78%, ${tint.glowB} 0%, transparent 74%),
                  radial-gradient(42% 38% at 18% 74%, ${tint.glowB} 0%, transparent 74%)
                `,
              }}
            />
          );
        })}
      </div>

      <div className="relative z-10">
        {/* Header Row */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Eyebrow>Selected Work</Eyebrow>
            <SplitLines
              lines={['Projects built', 'in public.']}
              className="mt-6 max-w-[14ch] font-display type-h2 uppercase text-[var(--foreground)] sm:type-h1"
            />
          </div>

          <p className="type-eyebrow font-medium uppercase tracking-[0.22em] text-[var(--muted)]">
            0{PROJECTS.length} / Projects &middot; Scroll, drag or click
          </p>
        </div>

        {/* 3D Ambient-Tinted Gradient Carousel */}
        <div className="mt-14 sm:mt-16">
          <ProjectGradientCarousel
            projects={PROJECTS}
            onActiveChange={handleActiveChange}
          />
        </div>

        {/* View All CTA */}
        <div className="mt-16 flex justify-start border-t border-[var(--line)] pt-10">
          <a
            href={PROFILE.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 font-sans type-h3 font-semibold tracking-[-0.01em] text-[var(--foreground)] transition-all duration-300 hover:translate-x-3"
          >
            <span>View all repositories on GitHub</span>
            <span aria-hidden="true" style={{ color: activeTint.solid }}>
              ↗
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

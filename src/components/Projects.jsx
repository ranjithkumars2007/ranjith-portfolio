import { ArrowUpRight, Github } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { PROFILE } from '../data/profile';
import LiquidImage from './LiquidImage';
import { Eyebrow, InViewBlock, SplitLines } from './Reveal';

export default function Projects() {
  return (
    <section
      id="projects"
      className="border-t border-[var(--line)] px-[var(--gutter)] py-[var(--section)]"
    >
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
          0{PROJECTS.length} / Repositories
        </p>
      </div>

      {/* Asymmetric Staggered 2-Column Editorial Grid */}
      <ul className="mt-16 grid grid-cols-1 gap-x-[var(--gutter)] gap-y-16 md:grid-cols-2">
        {PROJECTS.map((project, idx) => {
          const isOdd = idx % 2 === 1;
          return (
            <InViewBlock
              key={project.id}
              as="li"
              delay={isOdd ? 120 : 0}
              className={isOdd ? 'md:mt-24' : ''}
            >
              <article className="group">
                {project.liveUrl || project.githubUrl ? (
                  <a
                    href={project.liveUrl || project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.title}`}
                    className="block"
                  >
                    <LiquidImage
                      src={project.image}
                      alt={project.imageAlt}
                      intensity={28}
                      placeholderLabel={project.shortTitle}
                      className="aspect-[16/11] w-full rounded-[0.125rem]"
                    />
                  </a>
                ) : (
                  <LiquidImage
                    src={project.image}
                    alt={project.imageAlt}
                    intensity={28}
                    placeholderLabel={project.shortTitle}
                    className="aspect-[16/11] w-full rounded-[0.125rem]"
                  />
                )}

                <div className="mt-6 flex items-start justify-between gap-6 border-t border-[var(--line)] pt-5">
                  <div>
                    <h3 className="font-sans type-h3 font-semibold tracking-[-0.01em] text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--accent)]">
                      {project.title}
                    </h3>
                    <p className="mt-2 max-w-[42ch] type-body text-[var(--muted)]">
                      {project.description}
                    </p>
                  </div>

                  <div className="shrink-0 text-right">
                    <p className="type-eyebrow uppercase tracking-[0.18em] text-[var(--muted)]">
                      {project.year}
                    </p>
                    <p className="mt-2 type-eyebrow font-medium uppercase tracking-[0.18em] text-[var(--accent)]">
                      {project.liveUrl
                        ? 'Live + Repo'
                        : project.githubUrl
                          ? 'GitHub Repo'
                          : 'Resume Project'}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                  <p className="type-eyebrow uppercase tracking-[0.2em] text-[var(--muted)]">
                    {project.category} &middot; {project.techStack.join(' / ')}
                  </p>

                  <div className="flex items-center gap-5">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 type-eyebrow font-medium uppercase tracking-[0.18em] text-[var(--foreground)] transition-colors hover:text-[var(--accent)]"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>GitHub</span>
                      </a>
                    )}

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 type-eyebrow font-medium uppercase tracking-[0.18em] text-[var(--accent)] transition-opacity hover:opacity-80"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </InViewBlock>
          );
        })}
      </ul>

      {/* View All CTA */}
      <div className="mt-20 flex justify-start border-t border-[var(--line)] pt-10">
        <a
          href={PROFILE.socials.github}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-3 font-sans type-h3 font-semibold tracking-[-0.01em] text-[var(--foreground)] transition-all duration-300 hover:translate-x-3 hover:text-[var(--accent)]"
        >
          <span>View all repositories on GitHub</span>
          <span aria-hidden="true" className="text-[var(--accent)]">
            ↗
          </span>
        </a>
      </div>
    </section>
  );
}

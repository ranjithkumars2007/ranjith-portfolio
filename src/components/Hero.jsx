import { Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/profile';
import LiquidImage from './LiquidImage';

function AnimatedLetters({ word, active, baseDelay = 0 }) {
  return (
    <span className="block whitespace-nowrap">
      {Array.from(word).map((char, idx) => (
        <span
          key={`${word}-${idx}`}
          className="inline-block overflow-hidden align-bottom"
        >
          <span
            className="inline-block will-change-transform"
            style={{
              transform: active ? 'translateY(0%)' : 'translateY(105%)',
              opacity: active ? 1 : 0,
              transition: `transform 900ms var(--ease-expo) ${baseDelay + idx * 52}ms, opacity 760ms var(--ease-expo) ${baseDelay + idx * 52}ms`,
            }}
          >
            {char}
          </span>
        </span>
      ))}
    </span>
  );
}

const scrollToSection = (id) => {
  const el = document.getElementById(id);
  if (el && window.lenis) window.lenis.scrollTo(el);
  else el?.scrollIntoView({ behavior: 'smooth' });
};

export default function Hero({ revealed = true, onResumeClick }) {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[var(--background)]"
    >
      {/* ───────────────────────────────────────────────────────────────
          MOBILE APP HERO (< md) — Zero text overlap, full name readable,
          clean studio portrait stage + app-style thumb-friendly CTAs
      ─────────────────────────────────────────────────────────────────── */}
      <div className="flex min-h-[100dvh] flex-col justify-between px-[var(--gutter)] pb-[calc(5.6rem+env(safe-area-inset-bottom))] pt-[5.25rem] md:hidden">
        {/* Compact Eyebrow & Role Strip */}
        <div
          style={{
            opacity: revealed ? 1 : 0,
            transform: revealed ? 'translateY(0)' : 'translateY(12px)',
            transition: 'opacity 500ms var(--ease-expo) 180ms, transform 500ms var(--ease-expo) 180ms',
          }}
        >
          <p className="inline-flex items-center gap-2 text-[0.68rem] font-medium uppercase tracking-[0.2em] text-[var(--muted)]">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
            />
            <span>{PROFILE.availabilityBadge}</span>
          </p>

          <p className="mt-2.5 text-[0.72rem] font-medium uppercase tracking-[0.22em] text-[var(--foreground)]/80">
            {PROFILE.roles.join(' · ')}
          </p>
        </div>

        {/* Dedicated Editorial Portrait + Display Name Stage (ZERO overlap on face) */}
        <div className="relative my-3 flex flex-1 flex-col items-center justify-end overflow-hidden pt-2">
          {/* Bold Accent-Red Name sitting cleanly above/behind the top of the portrait */}
          <h1
            className="pointer-events-none relative z-10 w-full text-center font-display uppercase leading-[0.84] text-[var(--accent)]"
            style={{ fontSize: 'clamp(3.9rem, 19.5vw, 6.2rem)' }}
          >
            <AnimatedLetters word={PROFILE.firstName} active={revealed} baseDelay={0} />
            <AnimatedLetters word={PROFILE.lastName} active={revealed} baseDelay={200} />
          </h1>

          {/* Crisp Transparent Cutout Portrait anchored cleanly below name */}
          <div
            className="relative z-20 -mt-[1.6rem] h-[40dvh] max-h-[380px] min-h-[240px] w-full max-w-[330px]"
            style={{
              opacity: revealed ? 1 : 0,
              transform: revealed ? 'translateY(0)' : 'translateY(18px)',
              transition: 'opacity 650ms var(--ease-expo) 260ms, transform 650ms var(--ease-expo) 260ms',
              WebkitMaskImage:
                'linear-gradient(to right, transparent 0%, #000 8%, #000 92%, transparent 100%)',
              maskImage:
                'linear-gradient(to right, transparent 0%, #000 8%, #000 92%, transparent 100%)',
            }}
          >
            <img
              src={PROFILE.profileImage}
              alt={`${PROFILE.name} portrait`}
              className="h-full w-full object-contain object-bottom drop-shadow-[0_0_28px_rgba(255,59,29,0.2)]"
            />
            {/* Soft bottom fade into page canvas */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-16"
              style={{
                background:
                  'linear-gradient(to bottom, transparent, var(--background))',
              }}
            />
          </div>
        </div>

        {/* Clean Solid-Backdrop Summary + App-Style Buttons */}
        <div
          className="relative z-30 pt-2"
          style={{
            opacity: revealed ? 1 : 0,
            transform: revealed ? 'translateY(0)' : 'translateY(14px)',
            transition: 'opacity 550ms var(--ease-expo) 420ms, transform 550ms var(--ease-expo) 420ms',
          }}
        >
          <p className="text-[0.9rem] leading-[1.5] text-[var(--muted)]">
            {PROFILE.heroDescription}
          </p>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('projects');
              }}
              className="flex items-center justify-center gap-1.5 rounded-xl bg-[var(--accent)] px-4 py-3 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-[#08080a] active:scale-[0.98]"
            >
              <span>Projects</span>
              <span aria-hidden="true">↗</span>
            </a>

            <button
              type="button"
              onClick={onResumeClick}
              className="flex items-center justify-center rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] px-4 py-3 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-[var(--foreground)] active:scale-[0.98]"
            >
              Resume PDF
            </button>
          </div>

          <div className="mt-4 flex items-center justify-center gap-6">
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="grid h-10 w-10 place-items-center rounded-full border border-[var(--line)] text-[var(--muted)] active:scale-95 active:border-[var(--accent)] active:text-[var(--accent)]"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="grid h-10 w-10 place-items-center rounded-full border border-[var(--line)] text-[var(--muted)] active:scale-95 active:border-[var(--accent)] active:text-[var(--accent)]"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email Ranjithkumar S"
              className="grid h-10 w-10 place-items-center rounded-full border border-[var(--line)] text-[var(--muted)] active:scale-95 active:border-[var(--accent)] active:text-[var(--accent)]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* ───────────────────────────────────────────────────────────────
          DESKTOP / TABLET EDITORIAL HERO (md+) — Signature layered look
      ─────────────────────────────────────────────────────────────────── */}
      <div className="relative hidden min-h-[100svh] flex-col md:flex">
        {/* Top Row: Roles (left) + Description & Actions (right) */}
        <div className="relative z-30 flex flex-row items-start justify-between gap-8 px-[var(--gutter)] pt-32">
          <h2 className="font-display type-h2 uppercase leading-[1.05] text-[var(--foreground)]">
            {PROFILE.roles.map((role, i) => (
              <span key={role} className="split-line-mask">
                <span
                  className="split-line-inner transition-colors duration-300 hover:text-[var(--accent)]"
                  style={{
                    transform: revealed ? 'translateY(0%)' : 'translateY(110%)',
                    opacity: revealed ? 1 : 0,
                    filter: revealed ? 'blur(0px)' : 'blur(10px)',
                    transition: `transform 820ms var(--ease-expo) ${200 + i * 95}ms, opacity 700ms var(--ease-expo) ${200 + i * 95}ms, filter 760ms var(--ease-expo) ${200 + i * 95}ms, color 260ms ease`,
                  }}
                >
                  {role}
                </span>
              </span>
            ))}
          </h2>

          <div
            className="max-w-[26rem] text-right"
            style={{
              opacity: revealed ? 1 : 0,
              transform: revealed ? 'translateY(0)' : 'translateY(16px)',
              transition: 'opacity 520ms var(--ease-expo) 400ms, transform 520ms var(--ease-expo) 400ms',
            }}
          >
            <p className="mb-3 inline-flex items-center justify-end gap-2.5 type-eyebrow font-medium uppercase tracking-[0.22em] text-[var(--muted)]">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[var(--accent)]"
              />
              <span>{PROFILE.availabilityBadge}</span>
            </p>

            <p className="type-body text-[var(--muted)]">
              {PROFILE.heroDescription}
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-end gap-4">
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('projects');
                }}
                className="type-eyebrow font-semibold uppercase tracking-[0.18em] text-[var(--foreground)] underline decoration-[var(--accent)] underline-offset-8 transition-colors hover:text-[var(--accent)]"
              >
                Projects ↗
              </a>

              <button
                type="button"
                onClick={onResumeClick}
                className="type-eyebrow font-semibold uppercase tracking-[0.18em] text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
              >
                Resume
              </button>

              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Email Ranjithkumar S"
                className="text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Center Portrait Column (z-20, transparent editorial cutout over giant red name) */}
        <div
          className="pointer-events-none absolute bottom-0 left-1/2 z-20 h-[78vh] w-[54vw] max-w-[52rem] -translate-x-1/2 lg:h-[84vh] lg:w-[46vw]"
          style={{
            WebkitMaskImage:
              'linear-gradient(to right, transparent 0%, #000 10%, #000 90%, transparent 100%)',
            maskImage:
              'linear-gradient(to right, transparent 0%, #000 10%, #000 90%, transparent 100%)',
          }}
        >
          <LiquidImage
            bare={true}
            src={PROFILE.profileImage}
            alt={`${PROFILE.name} portrait`}
            intensity={30}
            objectFit="contain"
            objectPosition="center bottom"
            className="pointer-events-auto h-full w-full drop-shadow-[0_0_48px_rgba(255,59,29,0.16)]"
          />
        </div>

        {/* Bottom Gradient Melt */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[26vh]"
          style={{
            background:
              'linear-gradient(to bottom, transparent, var(--background))',
          }}
        />

        {/* Giant 2-line Signature Accent-Red Name (behind portrait) */}
        <h1 className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex translate-y-[6%] flex-col items-center font-display type-hero uppercase text-[var(--accent)]">
          <AnimatedLetters word={PROFILE.firstName} active={revealed} baseDelay={0} />
          <AnimatedLetters word={PROFILE.lastName} active={revealed} baseDelay={240} />
        </h1>

        {/* Scroll Cue */}
        <div
          className="pointer-events-none absolute bottom-8 left-[var(--gutter)] z-30 flex items-center gap-3 type-eyebrow font-medium uppercase tracking-[0.22em] text-[var(--muted)]"
          style={{
            opacity: revealed ? 1 : 0,
            transition: 'opacity 600ms ease-out 900ms',
          }}
        >
          <span aria-hidden="true" className="h-px w-10 bg-[var(--accent)]" />
          <span>Scroll to enter</span>
        </div>
      </div>
    </section>
  );
}

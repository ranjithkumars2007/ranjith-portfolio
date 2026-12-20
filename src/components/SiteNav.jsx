import { useEffect, useState } from 'react';
import { Briefcase, FolderGit2, Home, Mail, Moon, Sun, User } from 'lucide-react';
import { PROFILE } from '../data/profile';

const NAV_LINKS = [
  { label: 'Story', href: '#story' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Credentials', href: '#certificates' },
  { label: 'Contact', href: '#contact' },
];

const MOBILE_TABS = [
  { id: 'top', label: 'Home', href: '#top', icon: Home },
  { id: 'story', label: 'Story', href: '#story', icon: User },
  { id: 'projects', label: 'Work', href: '#projects', icon: FolderGit2 },
  { id: 'experience', label: 'Exp', href: '#experience', icon: Briefcase },
  { id: 'contact', label: 'Contact', href: '#contact', icon: Mail },
];

export default function SiteNav({ theme, onToggleTheme, onResumeClick }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('top');

  useEffect(() => {
    const ids = ['top', 'story', 'skills', 'projects', 'experience', 'certificates', 'contact'];
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const id = visible[0].target.id;
          if (id === 'skills') setActiveId('story');
          else if (id === 'certificates') setActiveId('experience');
          else setActiveId(id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.05, 0.2, 0.5] }
    );
    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (menuOpen) {
      window.lenis?.stop?.();
      document.body.style.overflow = 'hidden';
    } else {
      window.lenis?.start?.();
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleAnchor = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      if (window.lenis) {
        window.lenis.scrollTo(target, { duration: 1.05 });
      } else {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
        <nav
          aria-label="Primary navigation"
          className="pointer-events-auto flex items-center justify-between px-[var(--gutter)] py-6"
        >
          {/* Left Logo Monogram */}
          <a
            href="#top"
            onClick={(e) => handleAnchor(e, '#top')}
            className="group flex items-center gap-3"
            aria-label="Ranjith Kumar Home"
          >
            <span className="grid h-10 w-10 place-items-center rounded-full border border-[var(--line-strong)] bg-[var(--background)]/65 font-sans text-sm font-semibold tracking-[-0.01em] text-[var(--foreground)] backdrop-blur-md transition-colors group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]">
              {PROFILE.shortName}
            </span>
            <span className="hidden type-eyebrow font-medium uppercase tracking-[0.22em] text-[var(--muted)] transition-colors group-hover:text-[var(--foreground)] sm:inline">
              {PROFILE.name}
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden items-center gap-8 md:flex lg:gap-10">
            <ul className="flex items-center gap-7 lg:gap-10">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleAnchor(e, link.href)}
                    className="nav-link-line type-eyebrow font-medium uppercase tracking-[0.18em] text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={onResumeClick}
                className="rounded-full border border-[var(--line-strong)] bg-[var(--background)]/60 px-4 py-1.5 type-eyebrow font-medium uppercase tracking-[0.18em] text-[var(--foreground)] backdrop-blur-md transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                Resume
              </button>

              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
                className="grid h-9 w-9 place-items-center rounded-full border border-[var(--line-strong)] bg-[var(--background)]/60 text-[var(--muted)] backdrop-blur-md transition-colors hover:border-[var(--accent)] hover:text-[var(--foreground)]"
              >
                {theme === 'dark' ? (
                  <Sun className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Moon className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-3 md:hidden">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              className="grid h-10 w-10 place-items-center rounded-full border border-[var(--line-strong)] bg-[var(--background)]/75 text-[var(--foreground)] backdrop-blur-md"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              className="relative flex h-10 w-10 flex-col items-center justify-center gap-[0.375rem]"
            >
              <span
                className="h-[2px] w-6 bg-[var(--foreground)] transition-transform duration-300"
                style={{
                  transform: menuOpen ? 'translateY(0.5rem) rotate(45deg)' : 'none',
                }}
              />
              <span
                className="h-[2px] w-6 bg-[var(--foreground)] transition-opacity duration-200"
                style={{ opacity: menuOpen ? 0 : 1 }}
              />
              <span
                className="h-[2px] w-6 bg-[var(--foreground)] transition-transform duration-300"
                style={{
                  transform: menuOpen ? 'translateY(-0.5rem) rotate(-45deg)' : 'none',
                }}
              />
            </button>
          </div>
        </nav>
      </header>

      {/* Fullscreen Mobile Drawer */}
      <div
        aria-hidden={!menuOpen}
        className="fixed inset-0 z-40 flex flex-col justify-center bg-[var(--background)] px-[var(--gutter)] md:hidden"
        style={{
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? 'auto' : 'none',
          transition: 'opacity 420ms ease-out',
        }}
      >
        <ul className="flex flex-col gap-5">
          {NAV_LINKS.map((link, i) => (
            <li
              key={link.href}
              style={{
                transform: menuOpen ? 'translateY(0)' : 'translateY(44px)',
                opacity: menuOpen ? 1 : 0,
                transition: `transform 420ms var(--ease-expo) ${menuOpen ? 110 + i * 55 : 0}ms, opacity 360ms ease-out ${menuOpen ? 110 + i * 55 : 0}ms`,
              }}
            >
              <a
                href={link.href}
                onClick={(e) => handleAnchor(e, link.href)}
                className="font-display type-h2 uppercase leading-none text-[var(--foreground)] transition-colors hover:text-[var(--accent)]"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li
            style={{
              transform: menuOpen ? 'translateY(0)' : 'translateY(44px)',
              opacity: menuOpen ? 1 : 0,
              transition: `transform 420ms var(--ease-expo) ${menuOpen ? 110 + NAV_LINKS.length * 55 : 0}ms, opacity 360ms ease-out ${menuOpen ? 110 + NAV_LINKS.length * 55 : 0}ms`,
            }}
          >
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onResumeClick();
              }}
              className="mt-4 inline-flex items-center gap-2 rounded-full border border-[var(--accent)] px-6 py-3 type-eyebrow font-semibold uppercase tracking-[0.2em] text-[var(--accent)]"
            >
              Download Resume ↗
            </button>
          </li>
        </ul>
      </div>

      {/* App-Style Fixed Mobile Bottom Tab Bar (< md) */}
      <nav
        aria-label="Mobile quick navigation"
        aria-hidden={menuOpen}
        style={{
          paddingBottom: 'calc(0.45rem + env(safe-area-inset-bottom))',
        }}
        className={`fixed inset-x-0 bottom-0 z-50 flex items-center justify-around border-t border-[var(--line-strong)] bg-[var(--background)]/88 px-2 pt-2 backdrop-blur-xl transition-opacity duration-200 md:hidden ${
          menuOpen ? 'pointer-events-none opacity-0' : 'opacity-100'
        }`}
      >
        {MOBILE_TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeId === tab.id;
          return (
            <a
              key={tab.id}
              href={tab.href}
              onClick={(e) => handleAnchor(e, tab.href)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex min-w-[3.6rem] flex-col items-center gap-1 rounded-xl px-2 py-1.5 transition-transform active:scale-95 ${
                isActive ? 'text-[var(--accent)]' : 'text-[var(--muted)]'
              }`}
            >
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute -top-[9px] h-[2px] w-7 rounded-full bg-[var(--accent)]"
                />
              )}
              <Icon className="h-[1.15rem] w-[1.15rem]" aria-hidden="true" />
              <span className="text-[0.65rem] font-medium uppercase tracking-[0.1em]">
                {tab.label}
              </span>
            </a>
          );
        })}
      </nav>
    </>
  );
}

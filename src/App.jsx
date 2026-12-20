import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import Preloader from './components/Preloader';
import SiteNav from './components/SiteNav';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Story from './components/Story';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Impact from './components/Impact';
import CredentialsVoices from './components/CredentialsVoices';
import ContactFooter from './components/ContactFooter';
import CertificateModal from './components/CertificateModal';
import ResumeModal from './components/ResumeModal';
import { PROFILE } from './data/profile';

const FONT_BASE = 16;
const BASE_W = 1920;
const COEF = 0.6666;

function applyAdaptiveGrid() {
  const w = window.innerWidth;
  const reduction = ((BASE_W - w) / BASE_W) * 100 * COEF;
  const size = FONT_BASE - (FONT_BASE * reduction) / 100;
  if (size > FONT_BASE) {
    document.documentElement.style.fontSize = `${size}px`;
  } else {
    document.documentElement.style.removeProperty('font-size');
  }
}

function getInitialTheme() {
  if (typeof window === 'undefined') return 'dark';
  try {
    const saved = window.localStorage.getItem('rk-portfolio-theme');
    return saved === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [heroRevealed, setHeroRevealed] = useState(false);
  const [activeCertificate, setActiveCertificate] = useState(null);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  // Theme class sync
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem('rk-portfolio-theme', theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  // Adaptive rem scaling (> 1920px dampened scale-up)
  useEffect(() => {
    applyAdaptiveGrid();
    window.addEventListener('resize', applyAdaptiveGrid);
    return () => window.removeEventListener('resize', applyAdaptiveGrid);
  }, []);

  // Lenis smooth scroll
  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    const lenis = new Lenis({ smoothWheel: true });
    window.lenis = lenis;
    let raf = 0;

    function loop(time) {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    }
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      delete window.lenis;
    };
  }, []);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleResumeClick = () => {
    if (PROFILE.resumeUrl) {
      const link = document.createElement('a');
      link.href = PROFILE.resumeUrl;
      link.download = 'Ranjith_Kumar_Resume.pdf';
      document.body.appendChild(link);
      link.click();
      link.remove();
      return;
    }
    setResumeModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <Preloader onRevealStart={() => setHeroRevealed(true)} />

      <SiteNav
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onResumeClick={handleResumeClick}
      />

      <main className="relative w-full overflow-x-hidden">
        <Hero revealed={heroRevealed} onResumeClick={handleResumeClick} />
        <Marquee />
        <Story />
        <Skills />
        <Projects />
        <Impact onViewCertificate={setActiveCertificate} />
        <CredentialsVoices onViewCertificate={setActiveCertificate} />
        <ContactFooter />
      </main>

      <CertificateModal
        certificate={activeCertificate}
        onClose={() => setActiveCertificate(null)}
      />

      <ResumeModal
        open={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
      />
    </div>
  );
}

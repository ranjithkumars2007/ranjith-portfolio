import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Github } from 'lucide-react';

// Curated dark-editorial accent tint per project card
export const CARD_TINTS = {
  'tvk-web-project': {
    solid: '#ff3b1d',
    glowA: 'rgba(255, 59, 29, 0.28)',
    glowB: 'rgba(255, 106, 61, 0.12)',
    ring: 'rgba(255, 59, 29, 0.48)',
  },
  'white-mist': {
    solid: '#38bdf8',
    glowA: 'rgba(56, 189, 248, 0.24)',
    glowB: 'rgba(37, 99, 235, 0.14)',
    ring: 'rgba(56, 189, 248, 0.45)',
  },
  'fresh-catering': {
    solid: '#f59e0b',
    glowA: 'rgba(245, 158, 11, 0.24)',
    glowB: 'rgba(234, 88, 12, 0.12)',
    ring: 'rgba(245, 158, 11, 0.44)',
  },
  'smart-accommodation-crm': {
    solid: '#3b82f6',
    glowA: 'rgba(59, 130, 246, 0.26)',
    glowB: 'rgba(99, 102, 241, 0.14)',
    ring: 'rgba(59, 130, 246, 0.46)',
  },
  'college-fee-rpa': {
    solid: '#fb923c',
    glowA: 'rgba(251, 146, 60, 0.26)',
    glowB: 'rgba(255, 59, 29, 0.12)',
    ring: 'rgba(251, 146, 60, 0.46)',
  },
  'patient-medical-records': {
    solid: '#10b981',
    glowA: 'rgba(16, 185, 129, 0.24)',
    glowB: 'rgba(20, 184, 166, 0.12)',
    ring: 'rgba(16, 185, 129, 0.44)',
  },
};

export const FALLBACK_TINT = {
  solid: '#ff3b1d',
  glowA: 'rgba(255, 59, 29, 0.24)',
  glowB: 'rgba(255, 106, 61, 0.10)',
  ring: 'rgba(255, 59, 29, 0.45)',
};

function getSignedOffset(index, activeIndex, total) {
  let diff = index - activeIndex;
  const half = total / 2;
  if (diff > half) diff -= total;
  if (diff < -half) diff += total;
  return diff;
}

export default function ProjectGradientCarousel({ projects, onActiveChange }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragPx, setDragPx] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isCompact, setIsCompact] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  );

  const stageRef = useRef(null);
  const dragRef = useRef({ active: false, startX: 0, moved: false });
  const activeIndexRef = useRef(0);
  const wheelLockRef = useRef(0);
  const total = projects.length;
  activeIndexRef.current = activeIndex;
  const activeProject = projects[activeIndex] || projects[0];
  const activeTint = CARD_TINTS[activeProject.id] || FALLBACK_TINT;

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const sync = () => setIsCompact(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    onActiveChange?.(activeTint, activeIndex);
  }, [activeIndex, activeTint, onActiveChange]);

  // Smooth mouse wheel & horizontal trackpad scrolling directly on the 3D stage
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;

    const COOLDOWN_MS = 420;
    const onWheel = (e) => {
      const primaryDelta =
        Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (Math.abs(primaryDelta) < 12) return;

      e.preventDefault();
      e.stopPropagation();

      const now = performance.now();
      if (now - wheelLockRef.current < COOLDOWN_MS) return;
      wheelLockRef.current = now;

      const dir = primaryDelta > 0 ? 1 : -1;
      const next = ((activeIndexRef.current + dir) % total + total) % total;
      setActiveIndex(next);
    };

    stage.addEventListener('wheel', onWheel, { passive: false });
    return () => stage.removeEventListener('wheel', onWheel);
  }, [total]);

  const goTo = (nextIdx) => {
    const wrapped = ((nextIdx % total) + total) % total;
    setActiveIndex(wrapped);
  };

  const step = (delta) => goTo(activeIndex + delta);

  const handlePointerDown = (e) => {
    if (e.target.closest('a, button')) return;
    if (e.button !== undefined && e.button !== 0) return;
    dragRef.current = { active: true, startX: e.clientX, moved: false };
    setIsDragging(true);
    setDragPx(0);
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    if (Math.abs(dx) > 6) dragRef.current.moved = true;
    setDragPx(Math.max(-140, Math.min(140, dx)));
  };

  const endDrag = () => {
    if (!dragRef.current.active) return;
    const dx = dragPx;
    dragRef.current.active = false;
    setIsDragging(false);
    setDragPx(0);
    if (dx <= -45) step(1);
    else if (dx >= 45) step(-1);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      step(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      step(-1);
    }
  };

  const getCardStyle = (offset) => {
    const abs = Math.abs(offset);
    const shiftDrag = dragPx * (abs === 0 ? 0.45 : 0.25);

    if (offset === 0) {
      return {
        transform: `translate3d(${shiftDrag}px, 0px, 0px) rotateY(${(dragPx * -0.04).toFixed(2)}deg) scale(1)`,
        opacity: 1,
        zIndex: 30,
        pointerEvents: 'auto',
      };
    }

    if (abs === 1) {
      const sign = Math.sign(offset);
      const tx = isCompact ? sign * 78 : sign * 70;
      const tz = isCompact ? -150 : -190;
      const ry = isCompact ? -sign * 18 : -sign * 24;
      return {
        transform: `translate3d(calc(${tx}% + ${shiftDrag}px), ${isCompact ? 10 : 16}px, ${tz}px) rotateY(${ry}deg) scale(${isCompact ? 0.8 : 0.82})`,
        opacity: isCompact ? 0.42 : 0.62,
        zIndex: 20,
        pointerEvents: 'auto',
      };
    }

    if (abs === 2 && !isCompact) {
      const sign = Math.sign(offset);
      return {
        transform: `translate3d(calc(${sign * 122}% + ${shiftDrag}px), 34px, -370px) rotateY(${-sign * 36}deg) scale(0.66)`,
        opacity: 0.24,
        zIndex: 10,
        pointerEvents: 'auto',
      };
    }

    return {
      transform: `translate3d(${offset < 0 ? -90 : 90}%, 40px, -480px) scale(0.55)`,
      opacity: 0,
      zIndex: 0,
      pointerEvents: 'none',
    };
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured projects 3D gradient carousel"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="relative focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-lg"
    >
      {/* 3D Perspective Stage */}
      <div
        ref={stageRef}
        data-lenis-prevent
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={endDrag}
        className={`relative mx-auto flex h-[270px] w-full select-none items-center justify-center overflow-visible sm:h-[360px] lg:h-[430px] ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
        style={{
          perspective: isCompact ? '1000px' : '1450px',
          touchAction: 'pan-y',
        }}
      >
        <div
          className="relative flex h-full w-full items-center justify-center"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {projects.map((project, idx) => {
            const offset = getSignedOffset(idx, activeIndex, total);
            const isActive = offset === 0;
            const tint = CARD_TINTS[project.id] || FALLBACK_TINT;
            const styleObj = getCardStyle(offset);

            return (
              <div
                key={project.id}
                onClick={() => {
                  if (dragRef.current.moved) return;
                  if (!isActive) goTo(idx);
                }}
                aria-hidden={!isActive && Math.abs(offset) > 1}
                style={{
                  ...styleObj,
                  transition: isDragging
                    ? 'none'
                    : 'transform 680ms cubic-bezier(0.22, 1, 0.36, 1), opacity 580ms cubic-bezier(0.22, 1, 0.36, 1), border-color 480ms ease, box-shadow 580ms ease',
                  borderColor: isActive ? tint.ring : 'var(--line)',
                  boxShadow: isActive
                    ? `0 28px 80px rgba(0, 0, 0, 0.52), 0 0 60px ${tint.glowA}`
                    : '0 18px 40px rgba(0, 0, 0, 0.35)',
                  willChange: 'transform, opacity',
                }}
                className={`absolute aspect-[16/11] w-[82vw] max-w-[36rem] overflow-hidden rounded-xl border bg-[var(--surface)] sm:w-[60vw] lg:w-[44vw] ${
                  isActive ? '' : 'cursor-pointer'
                }`}
              >
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  draggable={false}
                  className="h-full w-full object-cover"
                />

                {/* Subtle tinted bottom edge sheen without covering artwork text */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-16"
                  style={{
                    background: `linear-gradient(to top, ${tint.glowB} 0%, transparent 100%)`,
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* Left / Right Controls */}
        <button
          type="button"
          onClick={() => step(-1)}
          aria-label="Previous project"
          className="absolute left-1 top-1/2 z-40 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-[var(--line-strong)] bg-[var(--background)]/75 text-[var(--foreground)] backdrop-blur-md transition-all hover:scale-105 sm:left-4"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => step(1)}
          aria-label="Next project"
          className="absolute right-1 top-1/2 z-40 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-[var(--line-strong)] bg-[var(--background)]/75 text-[var(--foreground)] backdrop-blur-md transition-all hover:scale-105 sm:right-4"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Synchronized Active Project Details Panel */}
      <div
        key={activeProject.id}
        className="mx-auto mt-10 max-w-5xl rounded-2xl border bg-[var(--surface)]/75 p-6 backdrop-blur-md sm:p-8"
        style={{
          borderColor: activeTint.ring,
          animation: 'gc-fade-up 420ms cubic-bezier(0.16, 1, 0.3, 1) both',
        }}
      >
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center">
          <div className="md:col-span-8">
            <div className="flex flex-wrap items-center gap-3">
              <span
                className="text-[0.72rem] font-semibold uppercase tracking-[0.2em]"
                style={{ color: activeTint.solid }}
              >
                0{activeIndex + 1} &middot; {activeProject.category}
              </span>
              <span className="text-[0.72rem] uppercase tracking-[0.18em] text-[var(--muted)]">
                {activeProject.year} &middot;{' '}
                {activeProject.liveUrl
                  ? 'Live + Repo'
                  : activeProject.githubUrl
                    ? 'GitHub Repo'
                    : 'Resume Project'}
              </span>
            </div>

            <h3 className="mt-3 font-sans type-h3 font-semibold tracking-[-0.01em] text-[var(--foreground)]">
              {activeProject.title}
            </h3>

            <p className="mt-2.5 max-w-[54ch] type-body text-[var(--muted)]">
              {activeProject.description}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {activeProject.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border px-3 py-1 text-[0.7rem] font-medium uppercase tracking-[0.14em] text-[var(--foreground)]"
                  style={{
                    borderColor: activeTint.ring,
                    backgroundColor: activeTint.glowB,
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3 md:col-span-4 md:items-end">
            {activeProject.liveUrl && (
              <a
                href={activeProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-[0.74rem] font-semibold uppercase tracking-[0.18em] text-[#08080a] transition-opacity hover:opacity-90 md:w-auto"
                style={{ backgroundColor: activeTint.solid }}
              >
                <span>Live Demo</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}

            {activeProject.githubUrl && (
              <a
                href={activeProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--line-strong)] bg-[var(--background)]/60 px-5 py-3 text-[0.74rem] font-semibold uppercase tracking-[0.18em] text-[var(--foreground)] transition-colors hover:border-[var(--foreground)] md:w-auto"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub Repo</span>
              </a>
            )}

            {!activeProject.githubUrl && !activeProject.liveUrl && (
              <span className="inline-flex items-center rounded-full border border-[var(--line-strong)] px-4 py-2 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-[var(--muted)]">
                Academic / Resume Project
              </span>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes gc-fade-up {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}

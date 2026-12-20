import { useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/profile';

/**
 * Marcus Vane-style full-screen Preloader:
 * Counts 0 -> 100% over 2000ms, fades labels ~300ms, waits 200ms,
 * then wipes upward over 650ms cubic-bezier(0.22,1,0.36,1).
 */
export default function Preloader({ onRevealStart, onComplete }) {
  const countRef = useRef(null);
  const [fadingLabels, setFadingLabels] = useState(false);
  const [wiping, setWiping] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      onRevealStart?.();
      setDone(true);
      onComplete?.();
      return undefined;
    }

    window.scrollTo(0, 0);
    window.lenis?.stop?.();

    let raf = 0;
    const timers = [];
    const start = performance.now();
    const COUNT_MS = 2000;

    const tick = (now) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / COUNT_MS);
      // Slight gentle ease near the top while remaining nearly linear
      const val = Math.round(t * 100);
      if (countRef.current) countRef.current.textContent = String(val);

      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setFadingLabels(true);
        timers.push(
          setTimeout(() => {
            onRevealStart?.();
            setWiping(true);
            timers.push(
              setTimeout(() => {
                window.lenis?.start?.();
                setDone(true);
                onComplete?.();
              }, 680)
            );
          }, 320)
        );
      }
    };

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      window.lenis?.start?.();
    };
  }, []);

  if (done) return null;

  return (
    <div
      aria-hidden={wiping}
      className="fixed inset-0 z-[100] flex flex-col items-start justify-end gap-3 px-[var(--gutter)] pt-[var(--gutter)] sm:flex-row sm:items-end sm:justify-between sm:gap-4"
      style={{
        paddingBottom: 'calc(var(--gutter) + env(safe-area-inset-bottom))',
        transform: wiping ? 'translateY(-100%)' : 'translateY(0%)',
        transition: 'transform 650ms cubic-bezier(0.22, 1, 0.36, 1)',
        pointerEvents: wiping ? 'none' : 'auto',
        willChange: 'transform',
      }}
    >
      {/* Solid background layer */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[var(--background)]"
      />

      {/* Brand Label (bottom-left) */}
      <span
        className="font-display type-h3 uppercase leading-none text-[var(--foreground)]"
        style={{
          opacity: fadingLabels ? 0 : 1,
          transition: 'opacity 300ms ease-out',
        }}
      >
        {PROFILE.name}
      </span>

      {/* Giant Counter (bottom-right) */}
      <span
        className="font-display type-display leading-none tabular-nums text-[var(--foreground)]"
        style={{
          opacity: fadingLabels ? 0 : 1,
          transition: 'opacity 300ms ease-out',
        }}
      >
        <span ref={countRef}>0</span>
        <span className="text-[var(--accent)]">%</span>
      </span>
    </div>
  );
}

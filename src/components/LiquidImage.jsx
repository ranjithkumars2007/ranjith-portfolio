import { useEffect, useId, useRef, useState } from 'react';

/**
 * Marcus Vane-inspired LiquidImage component.
 * Uses an imperative SVG feTurbulence + feDisplacementMap spring on hover
 * (desktop only; automatically disabled on touch / <= 768px and reduced motion).
 */
export default function LiquidImage({
  src,
  alt = '',
  bare = false,
  intensity = 28,
  objectFit = 'cover',
  objectPosition = 'center center',
  placeholderLabel = '',
  className = '',
  children,
}) {
  const reactId = useId();
  const filterId = `liquid-${reactId.replace(/[:]/g, '')}`;
  const turbRef = useRef(null);
  const dispRef = useRef(null);
  const springRef = useRef({
    scale: 1,
    targetScale: 1,
    velScale: 0,
    freq: 0.009,
    targetFreq: 0.009,
    velFreq: 0,
    raf: 0,
    last: 0,
  });
  const [hovered, setHovered] = useState(false);

  const runSpring = () => {
    const s = springRef.current;
    const now = performance.now();
    const dt = s.last ? Math.min(0.05, (now - s.last) / 1000) : 1 / 60;
    s.last = now;

    // Tension 140 / Friction 13 — loose watery wobble
    const T = 140;
    const F = 13;

    const accelScale = T * (s.targetScale - s.scale) - F * s.velScale;
    s.velScale += accelScale * dt;
    s.scale += s.velScale * dt;

    const accelFreq = T * (s.targetFreq - s.freq) - F * s.velFreq;
    s.velFreq += accelFreq * dt;
    s.freq += s.velFreq * dt;

    if (dispRef.current) {
      dispRef.current.setAttribute('scale', Math.max(0, s.scale).toFixed(2));
    }
    if (turbRef.current) {
      turbRef.current.setAttribute(
        'baseFrequency',
        Math.max(0.001, s.freq).toFixed(4)
      );
    }

    const moving =
      Math.abs(s.targetScale - s.scale) > 0.08 ||
      Math.abs(s.velScale) > 0.08 ||
      Math.abs(s.targetFreq - s.freq) > 0.0002;

    if (moving) {
      s.raf = requestAnimationFrame(runSpring);
    } else {
      s.raf = 0;
      s.last = 0;
    }
  };

  const canHoverLiquid = () =>
    typeof window !== 'undefined' &&
    window.innerWidth > 768 &&
    !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches &&
    !window.matchMedia?.('(pointer: coarse)').matches;

  const handleEnter = () => {
    setHovered(true);
    if (!canHoverLiquid()) return;
    const s = springRef.current;
    s.targetScale = intensity;
    s.targetFreq = 0.022;
    if (!s.raf) {
      s.last = 0;
      s.raf = requestAnimationFrame(runSpring);
    }
  };

  const handleLeave = () => {
    setHovered(false);
    const s = springRef.current;
    s.targetScale = 1;
    s.targetFreq = 0.009;
    if (!s.raf) {
      s.last = 0;
      s.raf = requestAnimationFrame(runSpring);
    }
  };

  useEffect(
    () => () => {
      cancelAnimationFrame(springRef.current.raf);
    },
    []
  );

  return (
    <figure
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      className={`relative overflow-hidden ${bare ? '' : 'bg-[var(--surface)]'} ${className}`}
    >
      {/* Inline SVG Displacement Filter */}
      <svg
        width="0"
        height="0"
        aria-hidden="true"
        style={{ position: 'absolute', width: 0, height: 0, pointerEvents: 'none' }}
      >
        <defs>
          <filter id={filterId} x="-15%" y="-15%" width="130%" height="130%">
            <feTurbulence
              ref={turbRef}
              type="fractalNoise"
              baseFrequency="0.009"
              numOctaves="2"
              result="noise"
            />
            <feDisplacementMap
              ref={dispRef}
              in="SourceGraphic"
              in2="noise"
              scale="1"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {src ? (
        <img
          src={src}
          alt={alt}
          style={{
            objectFit,
            objectPosition,
            filter: `url(#${filterId})`,
            transform: hovered && !bare ? 'scale(1.03)' : 'scale(1)',
            transition: 'transform 520ms var(--ease-expo)',
          }}
          className="absolute inset-0 h-full w-full"
        />
      ) : children ? (
        <div
          style={{ filter: `url(#${filterId})` }}
          className="absolute inset-0 h-full w-full"
        >
          {children}
        </div>
      ) : (
        <div
          style={{
            background:
              'radial-gradient(130% 130% at 30% 15%, var(--surface-2), var(--background))',
          }}
          className="absolute inset-0 flex items-center justify-center p-6 text-center"
        >
          <span className="font-display type-h2 uppercase text-[var(--foreground)] opacity-25">
            {placeholderLabel}
          </span>
        </div>
      )}

      {!bare && (
        <>
          {/* Grayscale-to-color veil */}
          <div
            aria-hidden="true"
            style={{
              backgroundColor: 'var(--background)',
              mixBlendMode: 'color',
              opacity: hovered ? 0 : 0.72,
              transition: 'opacity 380ms ease-out',
            }}
            className="pointer-events-none absolute inset-0"
          />

          {/* Vermilion accent sweep */}
          <div
            aria-hidden="true"
            style={{
              background:
                'linear-gradient(120deg, transparent 28%, color-mix(in srgb, var(--accent) 32%, transparent) 50%, transparent 72%)',
              opacity: hovered ? 1 : 0,
              transition: 'opacity 380ms ease-out',
            }}
            className="pointer-events-none absolute inset-0"
          />

          {/* Bottom radial vignette */}
          <div
            aria-hidden="true"
            style={{
              background:
                'radial-gradient(120% 120% at 50% 120%, color-mix(in srgb, var(--background) 65%, transparent), transparent 60%)',
            }}
            className="pointer-events-none absolute inset-0"
          />
        </>
      )}
    </figure>
  );
}

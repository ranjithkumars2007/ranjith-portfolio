import { useEffect, useRef, useState } from 'react';

export function useInView(options = { threshold: 0 }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      options
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return [ref, inView];
}

export function Eyebrow({ children, className = '' }) {
  return (
    <p
      className={`inline-flex items-center gap-3 type-eyebrow font-medium uppercase tracking-[0.22em] text-[var(--muted)] ${className}`}
    >
      <span
        aria-hidden="true"
        className="h-2 w-2 shrink-0 rounded-full bg-[var(--accent)]"
      />
      <span>{children}</span>
    </p>
  );
}

export function SplitLines({
  lines,
  as: Tag = 'h2',
  className = '',
  lineStagger = 90,
  baseDelay = 0,
  immediate = false,
  active = true,
}) {
  const [ref, inView] = useInView();
  const show = immediate ? active : inView;

  return (
    <Tag ref={immediate ? undefined : ref} className={className}>
      {lines.map((line, i) => (
        <span key={`${line}-${i}`} className="split-line-mask">
          <span
            className={`split-line-inner ${show ? 'is-visible' : ''}`}
            style={{ transitionDelay: `${baseDelay + i * lineStagger}ms` }}
          >
            {line}
          </span>
        </span>
      ))}
    </Tag>
  );
}

export function InViewBlock({ children, delay = 0, className = '', as: Tag = 'div' }) {
  const [ref, inView] = useInView();
  return (
    <Tag
      ref={ref}
      className={`reveal-block ${inView ? 'is-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}

export function WordReveal({ text, wordStagger = 22, className = '' }) {
  const words = text.split(' ');
  return (
    <span className={className}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`}>
          <span className="reveal-word-mask">
            <span
              className="reveal-word-inner"
              style={{ animationDelay: `${idx * wordStagger}ms` }}
            >
              {word}
            </span>
          </span>
          {idx < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </span>
  );
}

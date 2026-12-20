import { useEffect } from 'react';
import { FileText, X } from 'lucide-react';
import { PROFILE } from '../data/profile';

export default function ResumeModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    window.lenis?.stop?.();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.lenis?.start?.();
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-[120] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md border border-[var(--line-strong)] bg-[var(--surface)] p-8"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close resume notice"
          className="absolute right-5 top-5 grid h-9 w-9 place-items-center rounded-full border border-[var(--line-strong)] text-[var(--muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <FileText className="h-9 w-9 text-[var(--accent)]" aria-hidden="true" />

        <h3
          id="resume-modal-title"
          className="mt-5 font-display type-h3 uppercase text-[var(--foreground)]"
        >
          Resume PDF Not Attached Yet
        </h3>

        <p className="mt-3 type-body text-[var(--muted)]">
          Place <strong className="text-[var(--foreground)]">Ranjith_Kumar_Resume.pdf</strong> inside{' '}
          <strong className="text-[var(--foreground)]">public/</strong> and set{' '}
          <strong className="text-[var(--foreground)]">resumeUrl</strong> in{' '}
          <strong className="text-[var(--foreground)]">src/data/profile.js</strong> to enable one-click downloads.
        </p>

        <div className="mt-7 flex items-center justify-end gap-4">
          <a
            href={PROFILE.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="type-eyebrow uppercase tracking-[0.18em] text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
          >
            GitHub ↗
          </a>
          <button
            type="button"
            onClick={onClose}
            className="bg-[var(--accent)] px-5 py-2.5 type-eyebrow font-semibold uppercase tracking-[0.18em] text-[#08080a] transition-opacity hover:opacity-90"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
}

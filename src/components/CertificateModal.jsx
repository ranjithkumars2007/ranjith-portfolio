import { useEffect } from 'react';
import { Award, Calendar, X } from 'lucide-react';

export default function CertificateModal({ certificate, onClose }) {
  useEffect(() => {
    if (!certificate) return undefined;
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
  }, [certificate, onClose]);

  if (!certificate) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-[120] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-8"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl overflow-hidden border border-[var(--line-strong)] bg-[var(--surface)]"
      >
        <div className="flex items-center justify-between border-b border-[var(--line)] px-6 py-5">
          <div className="min-w-0 pr-4">
            <h3
              id="certificate-modal-title"
              className="truncate font-display type-h3 uppercase text-[var(--foreground)]"
            >
              {certificate.title} — {certificate.organization}
            </h3>
            <p className="mt-1 type-eyebrow uppercase tracking-[0.18em] text-[var(--muted)]">
              {certificate.domain} &middot; {certificate.duration}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close certificate preview"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[var(--line-strong)] text-[var(--foreground)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="bg-[var(--background)] p-5 sm:p-8">
          {certificate.image ? (
            <div className="flex max-h-[82dvh] items-center justify-center overflow-auto border border-[var(--line-strong)] bg-white p-2 sm:max-h-[75vh]">
              <img
                src={certificate.image}
                alt={`${certificate.title} from ${certificate.organization}`}
                className="max-h-[76dvh] w-auto object-contain sm:max-h-[71vh]"
              />
            </div>
          ) : (
            <div className="mx-auto max-w-xl border border-dashed border-[var(--line-strong)] bg-[var(--surface)] p-8 text-center sm:p-12">
              <Award
                className="mx-auto h-12 w-12 text-[var(--accent)]"
                aria-hidden="true"
              />
              <p className="mt-5 type-eyebrow uppercase tracking-[0.24em] text-[var(--accent)]">
                {certificate.organization}
              </p>
              <h4 className="mt-2 font-display type-h2 uppercase text-[var(--foreground)]">
                {certificate.title}
              </h4>
              <p className="mt-4 type-body text-[var(--muted)]">
                Awarded to{' '}
                <strong className="font-semibold text-[var(--foreground)]">
                  {certificate.recipient}
                </strong>{' '}
                for{' '}
                <strong className="font-semibold text-[var(--foreground)]">
                  {certificate.domain}
                </strong>
                .
              </p>
              <div className="mt-5 inline-flex items-center gap-2 border border-[var(--line-strong)] px-4 py-2 type-eyebrow uppercase tracking-[0.16em] text-[var(--foreground)]">
                <Calendar className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span>{certificate.duration}</span>
              </div>
              <p className="mx-auto mt-6 max-w-md border-t border-[var(--line)] pt-5 text-sm leading-relaxed text-[var(--muted)]">
                {certificate.note}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

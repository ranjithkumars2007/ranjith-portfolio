import { PROFILE } from '../data/profile';

export default function Marquee() {
  const items = [...PROFILE.marqueeWords, ...PROFILE.marqueeWords];

  return (
    <section
      aria-label="Engineering focus areas"
      className="overflow-hidden border-y border-[var(--line)] bg-[var(--background)] py-8"
    >
      <div className="marquee-track">
        {items.map((word, idx) => (
          <div key={`${word}-${idx}`} className="flex shrink-0 items-center">
            <span className="font-display type-h2 uppercase text-[var(--foreground)] whitespace-nowrap">
              {word}
            </span>
            <span
              aria-hidden="true"
              className="mx-8 h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--accent)]"
            />
          </div>
        ))}
      </div>
    </section>
  );
}

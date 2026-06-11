import Reveal from "./Reveal";

export default function PageHeader({
  eyebrow,
  title,
  intro,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
}) {
  return (
    <header className="px-6 pb-12 pt-28 sm:px-10 sm:pb-16 sm:pt-32">
      <Reveal>
        {eyebrow && (
          <div className="mb-5">
            <p className="eyebrow text-ink">{eyebrow}</p>
            <span className="mt-3 block h-px w-12 bg-ink/25" />
          </div>
        )}
        <h1 className="max-w-4xl font-display text-[clamp(2.6rem,7vw,5rem)] font-medium leading-[0.92] tracking-tight">
          {title}
        </h1>
        {intro && <p className="mt-6 max-w-xl text-lg text-ink-soft">{intro}</p>}
      </Reveal>
    </header>
  );
}

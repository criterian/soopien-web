import { site } from '@/lib/site';

/** Shared shell for long-form legal / policy pages. */
export function LegalPage({
  title,
  intro,
  children,
}: {
  title: string;
  intro?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-3xl px-5 py-16 md:py-24">
      <header className="border-b border-border pb-8">
        <h1 className="font-display text-4xl font-semibold text-text md:text-5xl">{title}</h1>
        {intro ? <p className="mt-4 text-lg text-text2">{intro}</p> : null}
        <p className="mt-4 text-sm text-text3">Last updated: {site.effectiveDate}</p>
      </header>
      <div className="legal-prose mt-10">{children}</div>
    </div>
  );
}

/** A numbered top-level section with a serif heading. */
export function Section({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10 first:mt-0">
      <h2 className="font-display text-2xl font-semibold text-text">
        {n}. {title}
      </h2>
      <div className="mt-3 space-y-4 text-[15px] leading-relaxed text-text2">{children}</div>
    </section>
  );
}

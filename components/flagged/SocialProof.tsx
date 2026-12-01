import { flags } from "@/config/flags";
import { SectionLabel } from "@/components/layout/SectionLabel";

/**
 * Social-proof components — built, but shipped DISABLED (compliance rule 4).
 * Each renders nothing unless its flag is on. Only enable with real, approved,
 * verifiable content and written client sign-off. Content lives in content/social-proof.ts.
 */
import { testimonials, stats, awards, caseStudies } from "@/content/social-proof";

export function Testimonials() {
  if (!flags.testimonials || testimonials.length === 0) return null;
  return (
    <section className="section-y border-t border-rule" aria-labelledby="testimonials-title">
      <div className="container-page">
        <SectionLabel>in their words</SectionLabel>
        <h2 id="testimonials-title" className="sr-only">
          Testimonials
        </h2>
        <ul className="mt-10 grid gap-px bg-rule md:grid-cols-2">
          {testimonials.map((t) => (
            <li key={t.quote} className="bg-ink p-8">
              <blockquote className="text-xl leading-snug">“{t.quote}”</blockquote>
              <p className="mt-6 text-sm text-muted">
                {t.name}, {t.role}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Stats() {
  if (!flags.stats || stats.length === 0) return null;
  return (
    <section className="section-y border-t border-rule" aria-label="Figures">
      <div className="container-page">
        <dl className="grid gap-px bg-rule sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.label} className="bg-ink p-8">
              <dt className="eyebrow text-muted">{s.label}</dt>
              <dd className="mt-3 font-mono text-4xl">{s.value}</dd>
              <dd className="mt-2 text-xs text-muted">{s.source}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function Awards() {
  if (!flags.awards || awards.length === 0) return null;
  return (
    <ul className="container-page flex flex-wrap gap-6 py-10" aria-label="Awards">
      {awards.map((a) => (
        <li key={a.name} className="border border-rule px-4 py-3 text-sm">
          {a.name} · {a.year}
        </li>
      ))}
    </ul>
  );
}

export function CaseStudies() {
  if (!flags.caseStudies || caseStudies.length === 0) return null;
  return (
    <section className="section-y border-t border-rule" aria-labelledby="cases-title">
      <div className="container-page">
        <SectionLabel>case studies</SectionLabel>
        <h2 id="cases-title" className="sr-only">
          Case studies
        </h2>
        <ul className="mt-10 grid gap-px bg-rule md:grid-cols-3">
          {caseStudies.map((c) => (
            <li key={c.title} className="bg-ink p-8">
              <p className="eyebrow text-muted">{c.category}</p>
              <h3 className="mt-4 font-[family-name:var(--font-display)] text-xl font-extrabold uppercase">{c.title}</h3>
              <p className="mt-3 text-off-white/75">{c.summary}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

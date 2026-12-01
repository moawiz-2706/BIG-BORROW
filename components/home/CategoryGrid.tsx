import Link from "next/link";
import { categories } from "@/content/categories";
import { SectionLabel } from "@/components/layout/SectionLabel";
import { RevealLines } from "@/components/motion/RevealLines";
import { FadeIn } from "@/components/motion/FadeIn";

/** Moto-style numbered grid 01–05. Tag colour only on label + one thin rule. */
export function CategoryGrid() {
  return (
    <section id="categories" aria-labelledby="cat-title" className="section-y border-t border-rule">
      <div className="container-page">
        <SectionLabel n="03">finance categories</SectionLabel>
        <div className="mt-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <RevealLines id="cat-title" className="display text-display-lg" lines={["Five kinds of", "company borrowing"]} />
          <p className="max-w-md text-off-white/80">
            Each needs a different kind of specialist. Tell us which fits and we&apos;ll check the rest.
          </p>
        </div>

        <ul className="mt-14 grid gap-px bg-rule sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c, i) => (
            <FadeIn as="li" key={c.slug} delay={i * 0.05} className="bg-ink">
              <Link
                href={`/finance/${c.slug}`}
                className="group relative flex h-full min-h-72 flex-col justify-between p-7 transition-colors hover:bg-ink-2 md:p-9"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm text-muted">{c.number}</span>
                    <span className="eyebrow" style={{ color: c.color }}>
                      {c.shortName.toLowerCase()}
                    </span>
                  </div>
                  <span aria-hidden="true" className="mt-4 block h-px w-full" style={{ background: c.color, opacity: 0.6 }} />
                </div>
                <div className="mt-10">
                  <h3 className="display text-display-sm">{c.name}</h3>
                  <p className="mt-3 text-off-white/75">{c.tagline}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-off-white/85 group-hover:text-off-white">
                    Read more <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                  </span>
                </div>
              </Link>
            </FadeIn>
          ))}
          <li className="bg-ink">
            <Link
              href="/enquire"
              className="group flex h-full min-h-72 flex-col justify-between bg-lime p-7 text-ink transition-colors hover:bg-off-white md:p-9"
            >
              <span className="font-mono text-sm">06</span>
              <div>
                <p className="display text-display-sm">Not sure which?</p>
                <p className="mt-3 text-ink/80">Describe the deal. We&apos;ll check where it fits.</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wide">
                  Start your enquiry <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                </span>
              </div>
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}

import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { categories, categoryBySlug } from "@/content/categories";
import { learnArticles } from "@/content/learn";
import { PageHero } from "@/components/layout/PageHero";
import { SectionLabel } from "@/components/layout/SectionLabel";
import { FadeIn } from "@/components/motion/FadeIn";
import { Button } from "@/components/ui/Button";
import { EnquirySection } from "@/components/enquiry/EnquirySection";
import { pageMetadata } from "@/lib/metadata";

export const dynamicParams = false;

/** Split a headline into two ragged lines of roughly equal length. */
function balanceLines(text: string): string[] {
  const words = text.split(" ");
  if (words.length < 3) return [text];
  let best = 1;
  let bestDiff = Infinity;
  for (let i = 1; i < words.length; i++) {
    const diff = Math.abs(words.slice(0, i).join(" ").length - words.slice(i).join(" ").length);
    if (diff < bestDiff) {
      bestDiff = diff;
      best = i;
    }
  }
  return [words.slice(0, best).join(" "), words.slice(best).join(" ")];
}

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category } = await params;
  const c = categoryBySlug(category);
  if (!c) return {};
  return pageMetadata({
    title: `${c.name} introductions for UK companies`,
    description: `${c.intro} We check your enquiry for fit and introduce you to a specialist commercial finance brokerage.`,
    path: `/finance/${c.slug}`,
  });
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const c = categoryBySlug(category);
  if (!c) notFound();

  const others = categories.filter((o) => o.slug !== c.slug);
  const related = learnArticles.filter((a) => c.related.includes(a.slug));

  return (
    <>
      <PageHero
        label={`${c.number} · ${c.name.toLowerCase()}`}
        tagColor={c.color}
        crumbs={[
          { name: "Finance", path: "/#categories" },
          { name: c.name, path: `/finance/${c.slug}` },
        ]}
        lines={balanceLines(c.headline)}
        lede={c.intro}
      >
        <div className="flex flex-wrap gap-3">
          <Button href={`/enquire?category=${c.slug}`}>Start your enquiry</Button>
          <Button href="/how-it-works" variant="secondary" arrow={false}>
            How it works
          </Button>
        </div>
      </PageHero>

      <section aria-labelledby="what-title" className="section-y">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionLabel n="01">what it is</SectionLabel>
          </div>
          <div className="lg:col-span-7">
            <h2 id="what-title" className="sr-only">
              What {c.name.toLowerCase()} is
            </h2>
            <div className="prose-brand text-off-white/85">
              {c.whatItIs.map((p) => (
                <p key={p.slice(0, 20)}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="uses-title" className="section-y border-t border-rule">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionLabel n="02">typical company use-cases</SectionLabel>
            <h2 id="uses-title" className="display mt-8 text-display-sm">
              When companies use it
            </h2>
          </div>
          <ul className="grid gap-px bg-rule sm:grid-cols-2 lg:col-span-8">
            {c.useCases.map((u, i) => (
              <FadeIn as="li" key={u} delay={i * 0.04} className="flex gap-4 bg-ink p-6">
                <span className="font-mono text-sm text-muted">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-off-white/90">{u}</span>
              </FadeIn>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="asks-title" className="section-y border-t border-rule">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionLabel n="03">be ready</SectionLabel>
            <h2 id="asks-title" className="display mt-8 text-display-sm">
              What a brokerage will usually ask for
            </h2>
            <p className="mt-4 text-sm text-muted">You don&apos;t need all of this to enquire with us.</p>
          </div>
          <ol className="lg:col-span-8">
            {c.brokerageAsks.map((a, i) => (
              <li key={a} className="grid grid-cols-[3rem_1fr] border-b border-rule py-5 first:border-t">
                <span className="font-mono text-sm text-muted">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-lg text-off-white/90">{a}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="risks-title" className="surface-light section-y bg-off-white text-ink">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionLabel n="04" tone="light">
              risks to understand
            </SectionLabel>
            <h2 id="risks-title" className="display mt-8 text-display-sm">
              Where it can go wrong
            </h2>
          </div>
          <div className="grid gap-px bg-ink/15 md:grid-cols-3 lg:col-span-8">
            {c.risks.map((r) => (
              <div key={r.title} className="bg-off-white p-6">
                <h3 className="font-[family-name:var(--font-display)] text-lg font-extrabold uppercase">{r.title}</h3>
                <p className="mt-3 text-ink/80">{r.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="section-y">
          <div className="container-page">
            <SectionLabel n="05">read next</SectionLabel>
            <h2 id="related-title" className="sr-only">
              Related guides
            </h2>
            <ul className="mt-10 grid gap-px bg-rule md:grid-cols-2">
              {related.map((a) => (
                <li key={a.slug} className="bg-ink">
                  <Link href={`/learn/${a.slug}`} className="group block p-7 transition-colors hover:bg-ink-2 md:p-9">
                    <span className="eyebrow text-muted">guide · {a.readingTime}</span>
                    <span className="mt-4 block font-[family-name:var(--font-display)] text-2xl font-extrabold uppercase">{a.title}</span>
                    <span className="mt-3 block text-off-white/75">{a.description}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <EnquirySection n="06" initialCategory={c.slug} heading={["Enquire about", c.shortName.toLowerCase()]} />

      <nav aria-label="Other finance categories" className="border-t border-rule">
        <ul className="container-page grid gap-px py-10 sm:grid-cols-2 lg:grid-cols-4">
          {others.map((o) => (
            <li key={o.slug}>
              <Link href={`/finance/${o.slug}`} className="group flex items-baseline gap-3 py-3 text-off-white/80 hover:text-off-white">
                <span className="font-mono text-xs text-muted">{o.number}</span>
                <span className="font-semibold">{o.name}</span>
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}

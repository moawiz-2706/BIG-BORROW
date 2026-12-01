import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { legalBySlug, legalDocs } from "@/content/legal";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/content/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return legalDocs.map((d) => ({ doc: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ doc: string }> }): Promise<Metadata> {
  const { doc } = await params;
  const d = legalBySlug(doc);
  if (!d) return {};
  return { ...pageMetadata({ title: d.title, description: d.description, path: `/legal/${d.slug}` }), robots: { index: false, follow: true } };
}

export default async function LegalPage({ params }: { params: Promise<{ doc: string }> }) {
  const { doc } = await params;
  const d = legalBySlug(doc);
  if (!d) notFound();

  return (
    <>
      <PageHero label="legal" crumbs={[{ name: "Legal", path: "/legal/privacy" }, { name: d.title, path: `/legal/${d.slug}` }]} lines={[d.title]} bars={false} />
      <div className="container-page grid gap-12 py-16 lg:grid-cols-12">
        <nav aria-label="Legal documents" className="lg:col-span-3">
          <ul className="space-y-2 lg:sticky lg:top-28">
            {legalDocs.map((l) => (
              <li key={l.slug}>
                <Link
                  href={`/legal/${l.slug}`}
                  aria-current={l.slug === d.slug ? "page" : undefined}
                  className="text-off-white/75 hover:text-off-white aria-[current=page]:font-semibold aria-[current=page]:text-off-white"
                >
                  {l.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="prose-brand text-off-white/85 lg:col-span-8">
          <p className="placeholder-flag !inline-block">Template — wording to be supplied and approved before launch.</p>
          <p className="text-sm text-muted">Last updated: [DATE]</p>
          {d.sections.map((s, i) => (
            <section key={s.heading} aria-labelledby={`s-${i}`}>
              <h2 id={`s-${i}`}>
                <span className="mr-3 font-mono text-base font-normal text-muted">{String(i + 1).padStart(2, "0")}</span>
                {s.heading}
              </h2>
              <p>
                <span className={s.prompt.includes("[") ? "placeholder-flag" : ""}>{s.prompt}</span>
              </p>
              {s.notes && (
                <ul>
                  {s.notes.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
          <p className="font-semibold">{site.disclosure}</p>
        </div>
      </div>
    </>
  );
}

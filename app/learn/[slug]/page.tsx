import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { articleBySlug, learnArticles } from "@/content/learn";
import { categoryBySlug } from "@/content/categories";
import { PageHero } from "@/components/layout/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { articleJsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/metadata";
import { Button } from "@/components/ui/Button";
import { site } from "@/content/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return learnArticles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = articleBySlug(slug);
  if (!a) return {};
  return pageMetadata({ title: a.title, description: a.description, path: `/learn/${a.slug}` });
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = articleBySlug(slug);
  if (!a) notFound();
  const { default: Body } = await import(`@/content/articles/${slug}.mdx`);
  const more = learnArticles.filter((x) => x.slug !== a.slug);

  return (
    <>
      <PageHero
        label={`guide · ${a.readingTime}`}
        crumbs={[
          { name: "Learn", path: "/learn" },
          { name: a.title, path: `/learn/${a.slug}` },
        ]}
        lines={[a.title]}
        lede={a.description}
        bars={false}
      />
      <article className="section-y">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <aside className="order-2 lg:order-1 lg:col-span-3">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow text-muted">related finance</p>
              <ul className="mt-3 space-y-2">
                {a.categories.map((slugC) => {
                  const c = categoryBySlug(slugC);
                  return c ? (
                    <li key={c.slug}>
                      <Link href={`/finance/${c.slug}`} className="text-off-white/85 underline-offset-4 hover:underline">
                        {c.name}
                      </Link>
                    </li>
                  ) : null;
                })}
              </ul>
              <p className="mt-8 text-sm text-muted">General information, not advice. {site.disclosure}</p>
            </div>
          </aside>
          <div className="prose-brand order-1 text-off-white/90 lg:order-2 lg:col-span-7 lg:col-start-5">
            <Body />
          </div>
        </div>
      </article>
      <section className="border-t border-rule">
        <div className="container-page py-16">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <p className="display text-display-sm">Raising £500k+ through your company?</p>
            <Button href="/enquire">Start your enquiry</Button>
          </div>
          <ul className="mt-14 grid gap-px bg-rule md:grid-cols-3">
            {more.map((m) => (
              <li key={m.slug} className="bg-ink">
                <Link href={`/learn/${m.slug}`} className="block p-6 transition-colors hover:bg-ink-2">
                  <span className="eyebrow text-muted">{m.readingTime}</span>
                  <span className="mt-3 block font-semibold">{m.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <JsonLd data={articleJsonLd({ title: a.title, description: a.description, path: `/learn/${a.slug}`, date: a.date })} />
    </>
  );
}

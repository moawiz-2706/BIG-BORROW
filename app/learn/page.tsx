import Link from "next/link";
import { learnArticles } from "@/content/learn";
import { PageHero } from "@/components/layout/PageHero";
import { FadeIn } from "@/components/motion/FadeIn";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Learn: guides to company borrowing",
  description: "Plain-English guides for directors and property businesses: borrowing through a company, using debt to scale, exit routes and the risks to understand.",
  path: "/learn",
});

export default function LearnPage() {
  return (
    <>
      <PageHero
        label="learn"
        crumbs={[{ name: "Learn", path: "/learn" }]}
        lines={["Borrow with", "your eyes open"]}
        lede="Plain-English guides to company borrowing. General information, not advice — and no rate bait."
      />
      <section className="section-y">
        <div className="container-page">
          <ol className="grid gap-px bg-rule md:grid-cols-2">
            {learnArticles.map((a, i) => (
              <FadeIn as="li" key={a.slug} delay={i * 0.06} className="bg-ink">
                <Link href={`/learn/${a.slug}`} className="group flex h-full min-h-72 flex-col justify-between p-7 transition-colors hover:bg-ink-2 md:p-10">
                  <div className="flex items-center justify-between font-mono text-sm text-muted">
                    <span>{String(i + 1).padStart(2, "0")}</span>
                    <span>{a.readingTime}</span>
                  </div>
                  <div className="mt-12">
                    <h2 className="font-[family-name:var(--font-display)] text-2xl leading-tight font-extrabold uppercase md:text-3xl">{a.title}</h2>
                    <p className="mt-4 max-w-md text-off-white/75">{a.description}</p>
                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold">
                      Read the guide <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                    </span>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}

import Link from "next/link";
import { flags } from "@/config/flags";
import { SectionLabel } from "@/components/layout/SectionLabel";
import { RevealLines } from "@/components/motion/RevealLines";
import { FadeIn } from "@/components/motion/FadeIn";
import { DebtModel } from "@/components/home/DebtModel";

const principles = [
  {
    title: "Right tool, right term",
    body: "Short-term money suits short jobs. Using a bridge for a long-term plan is one of the most common ways companies get stuck.",
  },
  {
    title: "Capital can only be in one place",
    body: "Money tied up in one asset earns one return. The real question isn't whether debt costs money — it's whether your capital could be working elsewhere.",
  },
  {
    title: "Debt magnifies both ways",
    body: "Borrowing doesn't make a weak deal strong. It multiplies whatever the deal produces, including losses. Know your exit before you draw.",
  },
];

export function DebtIsATool() {
  return (
    <section aria-labelledby="debt-title" className="section-y border-t border-rule">
      <div className="container-page">
        <SectionLabel n="05">the part nobody explains</SectionLabel>
        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <RevealLines id="debt-title" className="display text-display-lg lg:col-span-7" lines={["Debt is a tool.", "Use it like one."]} />
          <p className="self-end text-lede text-off-white/80 lg:col-span-5">
            Used well, borrowing lets a company do more with the capital it has. Used badly, it erodes the equity it
            already built. The difference is usually planning.
          </p>
        </div>

        <ol className="mt-14 grid gap-10 md:grid-cols-3">
          {principles.map((p, i) => (
            <FadeIn as="li" key={p.title} delay={i * 0.08} className="border-t border-off-white/30 pt-6">
              <span className="font-mono text-sm text-muted">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-4 font-[family-name:var(--font-display)] text-xl font-extrabold uppercase">{p.title}</h3>
              <p className="mt-3 text-off-white/75">{p.body}</p>
            </FadeIn>
          ))}
        </ol>

        {flags.calculator ? (
          <div className="mt-16">
            <h3 className="eyebrow mb-4 text-muted">run your own numbers</h3>
            <DebtModel />
          </div>
        ) : null}

        <p className="mt-12">
          <Link
            href="/learn/using-debt-to-scale-a-property-business"
            className="inline-flex items-center gap-2 font-semibold underline-offset-4 hover:underline"
          >
            Read: using debt to scale a property business <span aria-hidden="true">→</span>
          </Link>
        </p>
      </div>
    </section>
  );
}

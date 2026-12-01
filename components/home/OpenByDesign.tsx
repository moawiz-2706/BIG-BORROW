import Link from "next/link";
import { RevealLines } from "@/components/motion/RevealLines";
import { FadeIn } from "@/components/motion/FadeIn";
import { SectionLabel } from "@/components/layout/SectionLabel";

const points = [
  {
    title: "We introduce. We don't lend.",
    body: "The Big Borrow is an independent introducer. We don't lend, give advice or make lending decisions, and we don't recommend lenders or products.",
  },
  {
    title: "How we're paid",
    body: "Enquiring is free. If an introduction leads to a completed transaction, the brokerage pays us a referral fee. We tell you about it before anything is shared.",
  },
  {
    title: "What happens to your data",
    body: "We use your enquiry to check fit. It is only passed to a brokerage after we've told you which one, how we're paid and the basis for sharing. Never to advertisers.",
  },
];

/** Light section — a deliberate pause in the ink. Ink on off-white; no lime here. */
export function OpenByDesign() {
  return (
    <section aria-labelledby="open-title" className="surface-light section-y bg-off-white text-ink">
      <div className="container-page">
        <SectionLabel n="07" tone="light">
          open by design
        </SectionLabel>
        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <RevealLines id="open-title" className="display text-display-lg lg:col-span-7" lines={["Nothing moves", "until you know", "who and how."]} />
          <p className="self-end text-lede text-ink/80 lg:col-span-5">
            Before any of your details reach a brokerage, you&apos;ll know which brokerage, what we&apos;re paid and how your
            data is shared. That step is never skipped.
          </p>
        </div>
        <ol className="mt-16 grid gap-px bg-ink/15 md:grid-cols-3">
          {points.map((p, i) => (
            <FadeIn as="li" key={p.title} delay={i * 0.08} className="bg-off-white p-7 md:p-9">
              <span className="font-mono text-sm text-ink/60">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-8 font-[family-name:var(--font-display)] text-2xl leading-tight font-extrabold uppercase">{p.title}</h3>
              <p className="mt-4 text-ink/80">{p.body}</p>
            </FadeIn>
          ))}
        </ol>
        <p className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm font-semibold">
          <Link href="/how-it-works#disclosure" className="underline underline-offset-4 hover:no-underline">
            The disclosure step, explained
          </Link>
          <Link href="/legal/privacy" className="underline underline-offset-4 hover:no-underline">
            Privacy notice
          </Link>
        </p>
      </div>
    </section>
  );
}

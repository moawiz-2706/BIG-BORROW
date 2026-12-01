import Link from "next/link";
import { SectionLabel } from "@/components/layout/SectionLabel";
import { RevealLines } from "@/components/motion/RevealLines";
import { FadeIn } from "@/components/motion/FadeIn";

const risks = [
  {
    label: "Bridging",
    title: "The term runs out first",
    body: "The sale or refinance takes longer than planned. Default interest starts and the cost compounds on a loan that is harder to refinance.",
    href: "/already-stuck#bridge-expiring",
  },
  {
    label: "Development",
    title: "Costs overrun",
    body: "Build costs climb, drawdowns stall against the surveyor's sign-off, and the facility runs short with the scheme nearly finished.",
    href: "/already-stuck#development-stalled",
  },
  {
    label: "Business",
    title: "Facilities stack up",
    body: "Several short facilities, each with frequent repayments and personal guarantees, drain cash faster than the company earns it.",
    href: "/already-stuck#stacked-facilities",
  },
  {
    label: "Every category",
    title: "No exit plan",
    body: "Borrowing without a named, realistic way to repay is the root of most problems. Plan the exit before you draw.",
    href: "/learn/exit-routes",
  },
];

export function RiskSection() {
  return (
    <section aria-labelledby="risk-title" className="section-y border-t border-rule">
      <div className="container-page">
        <SectionLabel n="06">straight about the downside</SectionLabel>
        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <RevealLines id="risk-title" className="display text-display-lg lg:col-span-7" lines={["Where deals", "go wrong"]} />
          <p className="self-end text-lede text-off-white/80 lg:col-span-5">
            Most problems are easier to deal with early. If one of these sounds familiar, read the guide — and talk to a
            specialist sooner rather than later.
          </p>
        </div>
        <ul className="mt-14 grid gap-px bg-rule md:grid-cols-2">
          {risks.map((r, i) => (
            <FadeIn as="li" key={r.title} delay={i * 0.06} className="bg-ink">
              <Link href={r.href} className="group flex h-full flex-col p-7 transition-colors hover:bg-ink-2 md:p-9">
                <span className="eyebrow text-muted">{r.label.toLowerCase()}</span>
                <h3 className="mt-6 font-[family-name:var(--font-display)] text-2xl font-extrabold uppercase md:text-3xl">{r.title}</h3>
                <p className="mt-4 max-w-md text-off-white/75">{r.body}</p>
                <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold">
                  Read more <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                </span>
              </Link>
            </FadeIn>
          ))}
        </ul>
      </div>
    </section>
  );
}

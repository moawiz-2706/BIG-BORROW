import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { SectionLabel } from "@/components/layout/SectionLabel";
import { Button } from "@/components/ui/Button";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/content/site";

export const metadata = pageMetadata({
  title: "Already stuck? Refinancing and restructuring company borrowing",
  description: "A bridge running out, a stalled development, or stacked company facilities. What the options usually look like, and how to get an introduction to a specialist.",
  path: "/already-stuck",
});

const situations = [
  {
    id: "bridge-expiring",
    label: "bridging",
    title: "The bridge term is running out",
    body: "The sale or refinance hasn't landed and the end date is getting close, or has passed. Default interest and fees can build quickly, so time matters more than anything else.",
    routes: [
      ["Refinance onto a new bridge", "A new short-term facility repays the existing one, where there is equity and a credible exit."],
      ["Refinance onto a term facility", "If the property is let or lettable, a commercial mortgage or corporate buy-to-let loan may replace the bridge."],
      ["Agree an extension", "Sometimes the existing lender is the right answer, with a documented plan."],
      ["Part sale or new equity", "Selling one unit, or bringing in a partner, to reduce or clear the debt."],
    ],
  },
  {
    id: "development-stalled",
    label: "development",
    title: "The development has stalled",
    body: "Costs have overrun, the next drawdown hasn't been signed off, or sales are slower than planned. The first job is to establish exactly which problem it is.",
    routes: [
      ["Development exit funding", "Once a scheme reaches practical completion, a facility designed to give time for sales."],
      ["Additional funding to complete", "Further funding behind the existing lender, where the end value still supports it."],
      ["Refinance the facility", "Moving to a lender comfortable with a part-built scheme and a revised programme."],
      ["Joint venture or forward sale", "Bringing in a funding partner, or selling to someone who can finish the scheme."],
    ],
  },
  {
    id: "stacked-facilities",
    label: "business",
    title: "Company facilities have stacked up",
    body: "Several short facilities, each with frequent repayments and personal guarantees, are draining cash faster than the business earns it. It's often a structure problem rather than a profitability one.",
    routes: [
      ["Consolidate into fewer facilities", "One or two facilities on a sensible term in place of several short ones."],
      ["Secure against an asset", "Using property or equipment as security may change what's available."],
      ["Restructure with existing lenders", "A credible plan presented early can change the conversation."],
      ["Independent advice", "Where more borrowing isn't the answer, early legal or insolvency advice protects more options."],
    ],
  },
];

export default function AlreadyStuckPage() {
  return (
    <>
      <PageHero
        label="already stuck?"
        crumbs={[{ name: "Already stuck?", path: "/already-stuck" }]}
        lines={["There is usually", "a way through"]}
        lede="An expiring bridge, a stalled build, facilities stacked on each other. None of it is unusual. Every week of delay narrows the options, so start early."
      >
        <Button href="/enquire">Start your enquiry</Button>
      </PageHero>

      {situations.map((s, i) => (
        <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="section-y scroll-mt-20 border-b border-rule">
          <div className="container-page grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionLabel n={String(i + 1).padStart(2, "0")}>{s.label}</SectionLabel>
              <h2 id={`${s.id}-title`} className="display mt-8 text-display-md">
                {s.title}
              </h2>
              <p className="mt-6 text-lede text-off-white/80">{s.body}</p>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <p className="eyebrow text-muted">routes a specialist may explore</p>
              <ul className="mt-4">
                {s.routes.map(([t, d]) => (
                  <li key={t} className="border-b border-rule py-5 first:border-t">
                    <h3 className="font-[family-name:var(--font-display)] text-lg font-extrabold uppercase">{t}</h3>
                    <p className="mt-2 text-off-white/75">{d}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-muted">These are examples, not recommendations. What&apos;s possible depends on your situation and is decided by lenders.</p>
            </div>
          </div>
        </section>
      ))}

      <section className="surface-light section-y bg-off-white text-ink" aria-labelledby="sell-title">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionLabel n="04" tone="light">
              said plainly
            </SectionLabel>
            <h2 id="sell-title" className="display mt-8 text-display-md">
              Sometimes more debt isn&apos;t the answer
            </h2>
          </div>
          <div className="prose-brand text-ink/85 lg:col-span-6 lg:col-start-7">
            <p>
              If the numbers no longer work, more borrowing can make the problem bigger and cost equity you still have. A
              managed sale, or independent legal or insolvency advice, may protect more.
            </p>
            <p>
              Free guidance is available from{" "}
              <a href="https://businessdebtline.org" target="_blank" rel="noopener noreferrer">
                Business Debtline
              </a>{" "}
              and{" "}
              <a href="https://www.moneyhelper.org.uk/en/money-troubles" target="_blank" rel="noopener noreferrer">
                MoneyHelper
              </a>
              .
            </p>
            <p className="font-semibold">{site.disclosure}</p>
          </div>
        </div>
      </section>

      <section>
        <div className="container-page flex flex-col gap-6 py-16 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="display text-display-sm">Tell us where things stand</p>
            <p className="mt-3 max-w-lg text-off-white/75">
              Choose the category for the borrowing you need, and describe the current position in the purpose box. Have the
              current facility&apos;s redemption figure and end date to hand if you can.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href="/enquire">Start your enquiry</Button>
            <Link href="/learn/exit-routes" className="inline-flex min-h-12 items-center font-semibold underline underline-offset-4">
              Read: exit routes
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

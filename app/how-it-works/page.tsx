import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { SectionLabel } from "@/components/layout/SectionLabel";
import { ProcessTimeline } from "@/components/home/ProcessTimeline";
import { Button } from "@/components/ui/Button";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/content/site";
import { checklist } from "@/content/toolkit";

export const metadata = pageMetadata({
  title: "How it works",
  description: "Enquire, we check fit, we tell you who and how we're paid, then we introduce you to a specialist commercial finance brokerage.",
  path: "/how-it-works",
});

const eligibility = {
  yes: [
    "The borrower is a UK limited company, property SPV or eligible LLP",
    "The borrowing is for business or investment purposes",
    "The request is £500,000 or more (smaller requests are reviewed by hand)",
    "There's a clear purpose and a plan to repay",
  ],
  review: [
    "LLPs, or if you're not sure what type of entity is borrowing",
    "Anyone connected to the borrower may live in the property",
    "Some of the borrowing may be personal",
    "No Companies House number yet",
  ],
  no: ["Individuals and sole traders", "Personal or consumer borrowing", "Homes that you or your family will live in"],
};

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        label="how it works"
        crumbs={[{ name: "How it works", path: "/how-it-works" }]}
        lines={["Big plans,", "clear process"]}
        lede="A short, structured enquiry and plain English at every step. No rate bait. No false promises. Here's exactly what happens."
      >
        <Button href="/enquire">Start your enquiry</Button>
      </PageHero>

      <ProcessTimeline n="01" detailed />

      <section aria-labelledby="elig-title" className="section-y border-t border-rule">
        <div className="container-page">
          <SectionLabel n="02">eligibility</SectionLabel>
          <h2 id="elig-title" className="display mt-10 text-display-md">
            Who we can introduce
          </h2>
          <div className="mt-12 grid gap-px bg-rule lg:grid-cols-3">
            {(
              [
                ["Usually a fit", eligibility.yes, "+"],
                ["Reviewed by a person first", eligibility.review, "?"],
                ["Not something we can help with", eligibility.no, "−"],
              ] as const
            ).map(([title, list, mark]) => (
              <div key={title} className="bg-ink p-8">
                <h3 className="font-[family-name:var(--font-display)] text-xl font-extrabold uppercase">{title}</h3>
                <ul className="mt-6 space-y-3">
                  {list.map((l) => (
                    <li key={l} className="flex gap-3 text-off-white/85">
                      <span aria-hidden="true" className="font-mono text-muted">{mark}</span>
                      {l}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-6 max-w-2xl text-sm text-muted">
            Anything flagged for review is never passed on automatically. A person checks it first, and we&apos;ll contact you if
            we need more information.
          </p>
        </div>
      </section>

      <section aria-labelledby="ready-title" className="section-y border-t border-rule">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionLabel n="03">what to have ready</SectionLabel>
            <h2 id="ready-title" className="display mt-8 text-display-sm">
              Your checklist
            </h2>
            <p className="mt-4 text-off-white/75">You only need the first few to enquire. The rest helps the brokerage move.</p>
            <Link href="/toolkit#checklist" className="mt-6 inline-block font-semibold underline underline-offset-4">
              Printable version →
            </Link>
          </div>
          <ol className="lg:col-span-8">
            {checklist.map((c, i) => (
              <li key={c.item} className="grid grid-cols-[3rem_1fr_auto] items-baseline gap-2 border-b border-rule py-4 first:border-t">
                <span className="font-mono text-sm text-muted">{String(i + 1).padStart(2, "0")}</span>
                <span>{c.item}</span>
                <span className="eyebrow text-muted">{c.when}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="disclosure" aria-labelledby="disc-title" className="surface-light section-y scroll-mt-20 bg-off-white text-ink">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionLabel n="04" tone="light">
              the disclosure step
            </SectionLabel>
            <h2 id="disc-title" className="display mt-8 text-display-md">
              Who, how, and your data
            </h2>
          </div>
          <div className="prose-brand text-ink/85 lg:col-span-7">
            <p>
              Before any of your details are passed to a brokerage, we send you a short disclosure. It always covers three
              things:
            </p>
            <ol>
              <li>
                <strong>Which brokerage.</strong> The firm&apos;s name and details, so you can look them up.
              </li>
              <li>
                <strong>How we&apos;re paid.</strong> The referral fee the brokerage pays us if a transaction completes.{" "}
                <span className="placeholder-flag">[REMUNERATION WORDING — CLIENT TO CONFIRM]</span>
              </li>
              <li>
                <strong>Your data.</strong> What we&apos;ll share, why, and the legal basis for sharing it.{" "}
                <span className="placeholder-flag">[DATA-SHARING BASIS — LEGAL WORDING TO BE SUPPLIED]</span>
              </li>
            </ol>
            <p>You don&apos;t have to go ahead. If you&apos;d rather we didn&apos;t make the introduction, tell us and we won&apos;t share your details.</p>
            <p className="font-semibold">{site.disclosure}</p>
          </div>
        </div>
      </section>
    </>
  );
}

import { PageHero } from "@/components/layout/PageHero";
import { SectionLabel } from "@/components/layout/SectionLabel";
import { ExitPlanner } from "@/components/toolkit/ExitPlanner";
import { DebtModel } from "@/components/home/DebtModel";
import { PrintButton } from "@/components/toolkit/PrintButton";
import { checklist, glossary } from "@/content/toolkit";
import { flags } from "@/config/flags";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Borrower toolkit",
  description: "Free tools for company borrowers: a checklist of what to have ready, an exit route self-check and a glossary of the terms a brokerage will use.",
  path: "/toolkit",
});

export default function ToolkitPage() {
  return (
    <>
      <PageHero
        label="borrower toolkit · free, no email required"
        crumbs={[{ name: "Toolkit", path: "/toolkit" }]}
        lines={["Prepare like", "a professional"]}
        lede="Simple tools to get a company's enquiry ready. No sign-up. Nothing you enter here is stored or sent."
      />

      <section id="checklist" aria-labelledby="checklist-title" className="section-y scroll-mt-20">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionLabel n="01">checklist</SectionLabel>
            <h2 id="checklist-title" className="display mt-8 text-display-sm">
              What to have ready
            </h2>
            <p className="mt-4 text-off-white/75">The first five are enough to enquire. The rest help a brokerage move.</p>
            <PrintButton />
          </div>
          <ol className="lg:col-span-8">
            {checklist.map((c, i) => (
              <li key={c.item} className="grid grid-cols-[3rem_1fr] items-baseline gap-2 border-b border-rule py-4 first:border-t sm:grid-cols-[3rem_1fr_auto]">
                <span className="font-mono text-sm text-muted">{String(i + 1).padStart(2, "0")}</span>
                <label className="flex cursor-pointer items-start gap-3">
                  <input type="checkbox" className="mt-1 size-4 shrink-0 accent-lime" />
                  <span>{c.item}</span>
                </label>
                <span className="eyebrow col-start-2 text-muted sm:col-start-3">{c.when}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="exit-planner" aria-labelledby="exit-title" className="section-y scroll-mt-20 border-t border-rule">
        <div className="container-page">
          <SectionLabel n="02">exit route planner</SectionLabel>
          <h2 id="exit-title" className="display mt-8 text-display-md">
            Test your exit before you draw
          </h2>
          <p className="mt-4 max-w-2xl text-off-white/75">Seven questions a brokerage and lender will be asking themselves. Find the gaps now.</p>
          <div className="mt-10">
            <ExitPlanner />
          </div>
        </div>
      </section>

      {flags.calculator && (
        <section id="model" aria-labelledby="model-title" className="section-y scroll-mt-20 border-t border-rule">
          <div className="container-page">
            <SectionLabel n="03">illustrative model</SectionLabel>
            <h2 id="model-title" className="display mt-8 text-display-md">
              Cash or borrowing?
            </h2>
            <div className="mt-10">
              <DebtModel />
            </div>
          </div>
        </section>
      )}

      <section id="glossary" aria-labelledby="glossary-title" className="section-y scroll-mt-20 border-t border-rule">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionLabel n={flags.calculator ? "04" : "03"}>glossary</SectionLabel>
            <h2 id="glossary-title" className="display mt-8 text-display-sm">
              The terms a brokerage will use
            </h2>
          </div>
          <dl className="lg:col-span-8">
            {glossary.map((g) => (
              <div key={g.term} className="grid gap-2 border-b border-rule py-5 first:border-t md:grid-cols-[14rem_1fr]">
                <dt className="font-[family-name:var(--font-display)] font-extrabold uppercase">{g.term}</dt>
                <dd className="text-off-white/80">{g.def}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}

import { SectionLabel } from "@/components/layout/SectionLabel";
import { RevealLines } from "@/components/motion/RevealLines";
import { FadeIn } from "@/components/motion/FadeIn";

const forList = [
  "UK limited companies and property SPVs",
  "Eligible LLPs (subject to confirmation)",
  "Property developers and commercial property investors",
  "Portfolio landlords who borrow through a company",
  "Established trading businesses with a clear purpose",
  "Requests of £500,000 and up",
];

const notForList = [
  "Individuals and sole traders",
  "Personal or consumer borrowing",
  "Homes that you or your family will live in",
  "People looking for a rate quote or product advice",
  "Anyone who needs a lender rather than an introduction",
];

export function WhoFor() {
  return (
    <section aria-labelledby="who-title" className="section-y">
      <div className="container-page">
        <SectionLabel n="02">who we&apos;re for</SectionLabel>
        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <RevealLines
            id="who-title"
            className="display text-display-lg lg:col-span-7"
            lines={["Built for", "companies.", "Selective", "on purpose."]}
          />
          <p className="self-end text-lede text-off-white/80 lg:col-span-5">
            Being selective is the point. We only take enquiries we can introduce properly, so every enquiry that reaches a
            brokerage is one worth their time — and yours.
          </p>
        </div>

        <div className="mt-16 grid gap-px bg-rule md:grid-cols-2">
          <FadeIn className="bg-ink p-8 md:p-10">
            <h3 className="flex items-center gap-3 font-[family-name:var(--font-display)] text-xl font-extrabold uppercase">
              <span aria-hidden="true" className="block size-3 bg-lime" />
              We&apos;re for
            </h3>
            <ul className="mt-8 space-y-4">
              {forList.map((item) => (
                <li key={item} className="flex gap-4 border-b border-rule pb-4 text-off-white/90">
                  <span aria-hidden="true" className="font-mono text-lime">+</span>
                  {item}
                </li>
              ))}
            </ul>
          </FadeIn>
          <FadeIn className="bg-ink p-8 md:p-10" delay={0.1}>
            <h3 className="flex items-center gap-3 font-[family-name:var(--font-display)] text-xl font-extrabold uppercase">
              <span aria-hidden="true" className="block size-3 border border-stone" />
              We&apos;re not for
            </h3>
            <ul className="mt-8 space-y-4">
              {notForList.map((item) => (
                <li key={item} className="flex gap-4 border-b border-rule pb-4 text-off-white/70">
                  <span aria-hidden="true" className="font-mono text-stone">−</span>
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-sm text-muted">
              If you&apos;re borrowing personally, a regulated mortgage or financial adviser is the right place to start.
            </p>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

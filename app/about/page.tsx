import { PageHero } from "@/components/layout/PageHero";
import { SectionLabel } from "@/components/layout/SectionLabel";
import { FadeIn } from "@/components/motion/FadeIn";
import { Button } from "@/components/ui/Button";
import { Placeholder } from "@/components/ui/Placeholder";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/content/site";

export const metadata = pageMetadata({
  title: "About us",
  description: "The Big Borrow is an independent introducer for serious company borrowing. Who we are, how we work and what we don't do.",
  path: "/about",
});

const doList = [
  "Take funding enquiries from UK companies, SPVs and eligible LLPs",
  "Check each enquiry for fit before it goes anywhere",
  "Tell you which brokerage, how we're paid and how your data is shared — first",
  "Introduce eligible enquiries to a specialist commercial finance brokerage",
];
const dontList = [
  "Lend money or make lending decisions",
  "Give financial advice or recommend lenders or products",
  "Quote rates, or promise outcomes or timescales",
  "Work with individuals, sole traders or personal borrowing",
];

const team = [
  { name: "[NAME]", role: "[ROLE] — CLIENT TO CONFIRM" },
  { name: "[NAME]", role: "[ROLE] — CLIENT TO CONFIRM" },
  { name: "[NAME]", role: "[ROLE] — CLIENT TO CONFIRM" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="about the big borrow"
        crumbs={[{ name: "About", path: "/about" }]}
        lines={["The introducer", "for serious", "company borrowing"]}
        lede={`${site.name} takes £500k+ funding enquiries from UK companies, checks them properly and introduces them to the right specialist brokerage. We tell the borrower who that brokerage is and how we're paid.`}
      />

      <section className="section-y" aria-labelledby="why-title">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionLabel n="01">why we exist</SectionLabel>
          </div>
          <div className="prose-brand text-lede text-off-white/85 lg:col-span-7">
            <h2 id="why-title" className="sr-only">
              Why we exist
            </h2>
            <p>
              Comparison sites and SME marketplaces are built for everyone and every ticket size. Larger company borrowing
              needs something different: a careful first look, and an introduction to a specialist who handles deals like
              yours.
            </p>
            <p>
              We&apos;re selective, built only for companies, and open about how we work. Being selective is the point. Every
              enquiry we introduce arrives checked and ready to act on.
            </p>
          </div>
        </div>
      </section>

      <section className="section-y border-t border-rule" aria-labelledby="dodont-title">
        <div className="container-page">
          <SectionLabel n="02">independence</SectionLabel>
          <h2 id="dodont-title" className="display mt-10 text-display-md">
            What we do. What we don&apos;t.
          </h2>
          <div className="mt-12 grid gap-px bg-rule md:grid-cols-2">
            <FadeIn className="bg-ink p-8 md:p-10">
              <h3 className="eyebrow text-muted">we do</h3>
              <ul className="mt-6 space-y-4">
                {doList.map((d) => (
                  <li key={d} className="flex gap-4 border-b border-rule pb-4">
                    <span aria-hidden="true" className="font-mono text-lime">+</span>
                    {d}
                  </li>
                ))}
              </ul>
            </FadeIn>
            <FadeIn className="bg-ink p-8 md:p-10" delay={0.08}>
              <h3 className="eyebrow text-muted">we don&apos;t</h3>
              <ul className="mt-6 space-y-4">
                {dontList.map((d) => (
                  <li key={d} className="flex gap-4 border-b border-rule pb-4 text-off-white/80">
                    <span aria-hidden="true" className="font-mono text-stone">−</span>
                    {d}
                  </li>
                ))}
              </ul>
            </FadeIn>
          </div>
          <p className="mt-8 font-semibold">{site.disclosure}</p>
        </div>
      </section>

      <section className="section-y border-t border-rule" aria-labelledby="team-title">
        <div className="container-page">
          <SectionLabel n="03">the team</SectionLabel>
          <h2 id="team-title" className="display mt-10 text-display-md">
            Who you&apos;ll deal with
          </h2>
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((t, i) => (
              <li key={i}>
                <Placeholder label="[PHOTO: team member in a real workplace, desaturated]" ratio="4/5" />
                <p className="mt-4 font-[family-name:var(--font-display)] text-lg font-extrabold uppercase">{t.name}</p>
                <p className="text-sm text-muted">{t.role}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-rule">
        <div className="container-page flex flex-col gap-6 py-16 md:flex-row md:items-center md:justify-between">
          <p className="display text-display-sm">Big plans need the right introduction.</p>
          <Button href="/enquire">Start your enquiry</Button>
        </div>
      </section>
    </>
  );
}

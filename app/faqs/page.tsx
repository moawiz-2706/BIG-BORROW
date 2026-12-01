import { PageHero } from "@/components/layout/PageHero";
import { SectionLabel } from "@/components/layout/SectionLabel";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqs, type Faq } from "@/content/faqs";
import { faqJsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "FAQs",
  description: "Straight answers about The Big Borrow: who we work with, how we're paid, what happens to your enquiry and your data.",
  path: "/faqs",
});

const groups: Faq["group"][] = ["About us", "Eligibility", "The process", "Your data"];

export default function FaqsPage() {
  return (
    <>
      <PageHero label="faqs" crumbs={[{ name: "FAQs", path: "/faqs" }]} lines={["Straight", "answers"]} lede="If your question isn't here, get in touch." />
      {groups.map((g, i) => (
        <section key={g} aria-labelledby={`g-${i}`} className="section-y border-b border-rule last:border-b-0">
          <div className="container-page grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionLabel n={String(i + 1).padStart(2, "0")}>{g.toLowerCase()}</SectionLabel>
              <h2 id={`g-${i}`} className="display mt-8 text-display-sm">
                {g}
              </h2>
            </div>
            <div className="lg:col-span-8">
              <Accordion items={faqs.filter((f) => f.group === g).map((f) => ({ q: f.q, a: f.a }))} />
            </div>
          </div>
        </section>
      ))}
      <section className="border-t border-rule">
        <div className="container-page flex flex-col gap-6 py-16 md:flex-row md:items-center md:justify-between">
          <p className="display text-display-sm">Still have a question?</p>
          <div className="flex flex-wrap gap-3">
            <Button href="/enquire">Start your enquiry</Button>
            <Button href="/contact" variant="secondary" arrow={false}>
              Contact us
            </Button>
          </div>
        </div>
      </section>
      <JsonLd data={faqJsonLd(faqs)} />
    </>
  );
}

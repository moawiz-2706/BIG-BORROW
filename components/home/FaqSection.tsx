import Link from "next/link";
import { Accordion } from "@/components/ui/Accordion";
import { SectionLabel } from "@/components/layout/SectionLabel";
import { RevealLines } from "@/components/motion/RevealLines";
import type { Faq } from "@/content/faqs";

export function FaqSection({ faqs, n = "08" }: { faqs: Faq[]; n?: string }) {
  return (
    <section aria-labelledby="faq-title" className="section-y border-t border-rule">
      <div className="container-page grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionLabel n={n}>before you ask</SectionLabel>
          <RevealLines id="faq-title" className="display mt-10 text-display-md" lines={["Straight", "answers"]} />
          <Link href="/faqs" className="mt-8 inline-flex items-center gap-2 font-semibold underline-offset-4 hover:underline">
            All FAQs <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="lg:col-span-8">
          <Accordion items={faqs.map((f) => ({ q: f.q, a: f.a }))} defaultOpen={0} />
        </div>
      </div>
    </section>
  );
}

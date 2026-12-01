import { RevealLines } from "@/components/motion/RevealLines";
import { RisingBars } from "@/components/brand/RisingBars";
import { Button } from "@/components/ui/Button";
import { Highlight } from "@/components/brand/Highlight";

/** Blink-style closing manifesto + one strong CTA. */
export function ClosingCta() {
  return (
    <section aria-labelledby="closing-title" className="relative overflow-hidden border-t border-rule">
      <div className="container-page grid gap-10 py-24 md:py-36 lg:grid-cols-12">
        <div className="lg:col-span-9">
          <RevealLines
            id="closing-title"
            className="display text-display-xl"
            lines={[
              <span key="1">
                <Highlight>Big</Highlight> plans
              </span>,
              "need the right",
              "introduction.",
            ]}
          />
          <div className="mt-12 flex flex-wrap items-center gap-6">
            <Button href="/enquire">Start your enquiry</Button>
            <p className="max-w-xs text-sm text-muted">Free to enquire. Companies, SPVs and eligible LLPs. £500k and up.</p>
          </div>
        </div>
        <div className="hidden h-56 self-end lg:col-span-2 lg:col-start-11 lg:block">
          <RisingBars count={3} tone="off-white" />
        </div>
      </div>
    </section>
  );
}

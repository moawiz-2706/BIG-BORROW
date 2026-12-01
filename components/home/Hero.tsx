import { Highlight } from "@/components/brand/Highlight";
import { RisingBars } from "@/components/brand/RisingBars";
import { RevealLines } from "@/components/motion/RevealLines";
import { Button } from "@/components/ui/Button";
import { CategoryChips } from "@/components/home/CategoryChips";
import { site } from "@/content/site";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div className="container-page grid gap-12 pt-10 pb-16 md:pt-16 lg:grid-cols-12 lg:gap-8 lg:pt-20 lg:pb-24">
        <div className="lg:col-span-8">
          <p className="font-mono text-xs tracking-wide text-muted md:text-sm motion-safe:animate-[fade-up_0.7s_var(--ease-brand)_both]">
            For UK companies, SPVs and LLPs · <span className="font-mono text-off-white">£500k to £10m+</span>
          </p>
          <RevealLines
            id="hero-title"
            as="h1"
            immediate
            delay={0.05}
            className="display mt-6 text-display-xl"
            lines={[
              "Funding for",
              "companies",
              <span key="big">
                with <Highlight>big</Highlight>
              </span>,
              "plans",
            ]}
          />
          <p
            className="mt-8 max-w-xl text-lede text-off-white/85 motion-safe:animate-[fade-up_0.8s_var(--ease-brand)_0.4s_both]"
          >
            Tell us about the deal. We check it for fit and introduce you to the right specialist commercial finance
            brokerage.
          </p>
          <div className="mt-10 flex flex-wrap gap-3 motion-safe:animate-[fade-up_0.8s_var(--ease-brand)_0.5s_both]">
            <Button href="/enquire">Start your enquiry</Button>
            <Button href="/how-it-works" variant="secondary" arrow={false}>
              How it works
            </Button>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-12 lg:col-span-4 lg:pt-6">
          <figure className="relative ml-auto w-full max-w-sm border border-rule bg-ink-2 p-6" aria-label="Deal size we're built for">
            <figcaption className="eyebrow text-muted">the deals we&apos;re built for</figcaption>
            <p className="mt-3 font-mono text-3xl font-medium tracking-tight text-off-white md:text-4xl">£500k–£10m+</p>
            <div className="mt-8 h-32 md:h-40">
              <RisingBars count={5} delay={0.4} />
            </div>
            <p className="mt-5 text-sm text-off-white/70">
              Bridging, development, commercial mortgages, corporate buy-to-let and business funding.
            </p>
          </figure>
        </div>
      </div>

      <div className="container-page pb-14 lg:pb-20">
        <CategoryChips />
        <p className="mt-10 border-t border-rule pt-4 text-sm text-muted">{site.disclosure}</p>
      </div>
    </section>
  );
}

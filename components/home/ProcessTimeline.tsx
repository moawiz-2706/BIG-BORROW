import { processSteps } from "@/content/process";
import { SectionLabel } from "@/components/layout/SectionLabel";
import { RevealLines } from "@/components/motion/RevealLines";
import { FadeIn } from "@/components/motion/FadeIn";
import { StatusCard } from "@/components/home/StatusCard";
import { Button } from "@/components/ui/Button";

export function ProcessTimeline({ n = "04", detailed = false }: { n?: string; detailed?: boolean }) {
  return (
    <section aria-labelledby="process-title" className="section-y border-t border-rule">
      <div className="container-page">
        <SectionLabel n={n}>how it works</SectionLabel>
        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <RevealLines id="process-title" className="display text-display-lg" lines={["Checked.", "Disclosed.", "Introduced."]} />
            <p className="mt-8 max-w-lg text-lede text-off-white/80">
              Four steps, in the same order every time. You know who will see your details, and how we&apos;re paid, before
              anything moves.
            </p>
            <div className="mt-10 hidden lg:block">
              <Button href="/how-it-works" variant="secondary">
                The full process
              </Button>
            </div>
          </div>
          <div className="relative space-y-3 lg:col-span-4 lg:col-start-9" aria-label="Example enquiry status">
            {processSteps.slice(0, 3).map((s, i) => (
              <StatusCard
                key={s.status}
                label={s.status}
                step={i + 1}
                total={4}
                active={i === 2}
                delay={0.15 + i * 0.18}
                className={i === 1 ? "lg:ml-8" : i === 2 ? "lg:ml-16" : ""}
              />
            ))}
            <p className="pt-2 font-mono text-[11px] text-muted lg:ml-16">Illustration. Not a real enquiry.</p>
          </div>
        </div>

        <ol className="mt-16 grid gap-px bg-rule md:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((s, i) => (
            <FadeIn as="li" key={s.n} delay={i * 0.08} className="relative bg-ink p-7 md:p-8">
              <span className="font-mono text-sm text-muted">{s.n}</span>
              <span aria-hidden="true" className="mt-4 block h-px w-10 bg-off-white/50" />
              <h3 className="mt-8 font-[family-name:var(--font-display)] text-2xl leading-tight font-extrabold uppercase">{s.title}</h3>
              <p className="mt-4 text-off-white/75">{detailed ? s.long : s.short}</p>
            </FadeIn>
          ))}
        </ol>
        <div className="mt-10 lg:hidden">
          <Button href="/how-it-works" variant="secondary">
            The full process
          </Button>
        </div>
      </div>
    </section>
  );
}

import { EnquiryWizard } from "@/components/enquiry/EnquiryWizard";
import { SectionLabel } from "@/components/layout/SectionLabel";
import { RevealLines } from "@/components/motion/RevealLines";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/content/site";
import Link from "next/link";

export const metadata = pageMetadata({
  title: "Start your enquiry",
  description: "One short, structured enquiry for UK companies, SPVs and eligible LLPs raising £500k to £10m+. Free, and nothing is shared without telling you first.",
  path: "/enquire",
});

export default function EnquirePage() {
  return (
    <div className="container-page grid gap-12 pt-10 pb-24 md:pt-14 lg:grid-cols-12">
      <aside className="lg:col-span-4">
        <SectionLabel>enquiry</SectionLabel>
        <RevealLines as="h1" immediate className="display mt-8 text-display-md" lines={["Tell us", "about the deal"]} />
        <p className="mt-6 text-off-white/80">
          Six short steps. One question per screen. It&apos;s free and doesn&apos;t commit you to anything.
        </p>
        <dl className="mt-10 space-y-5 border-t border-rule pt-6 text-sm">
          <div>
            <dt className="eyebrow text-muted">who it&apos;s for</dt>
            <dd className="mt-1">{site.audience}, raising {site.dealRange}.</dd>
          </div>
          <div>
            <dt className="eyebrow text-muted">what happens next</dt>
            <dd className="mt-1">
              We check it for fit. If it suits a brokerage, we tell you which one and how we&apos;re paid before anything is shared.{" "}
              <Link href="/how-it-works" className="underline underline-offset-2">
                How it works
              </Link>
            </dd>
          </div>
          <div>
            <dt className="eyebrow text-muted">have to hand</dt>
            <dd className="mt-1">
              Company registration number, the amount, what it&apos;s for and how it will be repaid.{" "}
              <Link href="/toolkit#checklist" className="underline underline-offset-2">
                Full checklist
              </Link>
            </dd>
          </div>
        </dl>
        <p className="mt-10 text-sm font-semibold">{site.disclosure}</p>
      </aside>
      <div className="lg:col-span-8">
        <EnquiryWizard turnstileSiteKey={process.env.TURNSTILE_SITE_KEY} />
      </div>
    </div>
  );
}

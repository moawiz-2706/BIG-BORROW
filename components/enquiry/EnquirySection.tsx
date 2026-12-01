import { SectionLabel } from "@/components/layout/SectionLabel";
import { RevealLines } from "@/components/motion/RevealLines";
import { EnquiryWizard } from "@/components/enquiry/EnquiryWizard";
import { site } from "@/content/site";

/** Embeddable enquiry block (Home, category pages). The /enquire page uses the wizard directly. */
export function EnquirySection({ n, initialCategory, heading }: { n?: string; initialCategory?: string; heading?: string[] }) {
  return (
    <section id="enquire" aria-labelledby="enquire-title" className="section-y scroll-mt-16 border-t border-rule">
      <div className="container-page grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionLabel n={n}>start your enquiry</SectionLabel>
          <RevealLines id="enquire-title" className="display mt-10 text-display-md" lines={heading ?? ["Tell us", "about the deal"]} />
          <ul className="mt-8 space-y-3 text-off-white/80">
            <li>One question per screen.</li>
            <li>Free, and no obligation.</li>
            <li>Nothing is shared without telling you first.</li>
          </ul>
          <p className="mt-8 text-sm text-muted">{site.disclosure}</p>
        </div>
        <div className="lg:col-span-8">
          <EnquiryWizard turnstileSiteKey={process.env.TURNSTILE_SITE_KEY} initialCategory={initialCategory} />
        </div>
      </div>
    </section>
  );
}

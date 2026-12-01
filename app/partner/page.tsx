import { PageHero } from "@/components/layout/PageHero";
import { SectionLabel } from "@/components/layout/SectionLabel";
import { SimpleForm } from "@/components/forms/SimpleForm";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/content/site";

export const metadata = pageMetadata({
  title: "Partner with us",
  description: "For specialist commercial finance brokerages and introducers who work with UK companies, SPVs and LLPs raising £500k+.",
  path: "/partner",
});

const columns = [
  {
    title: "Brokerages",
    body: "Specialist commercial finance brokerages who handle company borrowing of £500k and up. We send enquiries that have been checked for fit, with the borrower already told who you are and how we're paid.",
    points: ["Checked, company-only enquiries", "Borrower briefed on the disclosure step", "Clear, written referral terms [CLIENT TO CONFIRM]"],
  },
  {
    title: "Introducers",
    body: "Accountants, solicitors, agents and other professionals who meet companies with larger funding needs. Talk to us about how a referral relationship could work.",
    points: ["You keep the client relationship", "Terms agreed in writing first [CLIENT TO CONFIRM]", "Same disclosure standard for every enquiry"],
  },
];

export default function PartnerPage() {
  return (
    <>
      <PageHero
        label="partner with us"
        crumbs={[{ name: "Partner with us", path: "/partner" }]}
        lines={["Better enquiries,", "properly disclosed"]}
        lede="We work with a small number of specialist brokerages and professional introducers. Quality over volume."
      />
      <section className="section-y">
        <div className="container-page">
          <SectionLabel n="01">who we partner with</SectionLabel>
          <div className="mt-10 grid gap-px bg-rule md:grid-cols-2">
            {columns.map((c) => (
              <div key={c.title} className="bg-ink p-8 md:p-10">
                <h2 className="display text-display-sm">{c.title}</h2>
                <p className="mt-4 text-off-white/80">{c.body}</p>
                <ul className="mt-6 space-y-3">
                  {c.points.map((p) => (
                    <li key={p} className="flex gap-3 text-sm">
                      <span aria-hidden="true" className="font-mono text-muted">+</span>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section-y border-t border-rule" aria-labelledby="partner-form-title">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionLabel n="02">get in touch</SectionLabel>
            <h2 id="partner-form-title" className="display mt-8 text-display-sm">
              Tell us about your firm
            </h2>
            <p className="mt-4 text-sm text-muted">This form is for firms only. For a funding enquiry, use the enquiry form.</p>
            <p className="mt-6 text-sm text-muted">{site.disclosure}</p>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <SimpleForm
              endpoint="/api/partner"
              turnstileSiteKey={process.env.TURNSTILE_SITE_KEY}
              submitLabel="Send"
              successTitle="Thanks — we'll be in touch"
              successBody="We read every partner enquiry and will reply by email."
              fields={[
                { name: "firmName", label: "Firm name", type: "text", autoComplete: "organization" },
                { name: "partnerType", label: "Type of firm", type: "select", options: ["Brokerage", "Introducer", "Other"] },
                { name: "name", label: "Your name", type: "text", autoComplete: "name" },
                { name: "email", label: "Email", type: "email", autoComplete: "email" },
                { name: "phone", label: "Phone", type: "tel", optional: true, autoComplete: "tel" },
                { name: "message", label: "About your firm", type: "textarea", hint: "The deals you work on and how you'd like to work together." },
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}

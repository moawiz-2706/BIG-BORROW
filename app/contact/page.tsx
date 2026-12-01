import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { SimpleForm } from "@/components/forms/SimpleForm";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/content/site";

export const metadata = pageMetadata({
  title: "Contact",
  description: "Get in touch with The Big Borrow. For a funding enquiry, use our short enquiry form.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero label="contact" crumbs={[{ name: "Contact", path: "/contact" }]} lines={["Get in", "touch"]} bars={false} />
      <section className="section-y">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-4">
            <div className="border border-lime/50 p-6">
              <p className="font-semibold">Have a funding enquiry?</p>
              <p className="mt-2 text-sm text-off-white/75">The enquiry form is the quickest way for us to check fit.</p>
              <Link href="/enquire" className="mt-4 inline-block font-semibold text-lime underline underline-offset-4">
                Start your enquiry →
              </Link>
            </div>
            <dl className="space-y-5 text-sm">
              <div>
                <dt className="eyebrow text-muted">email</dt>
                <dd className="mt-1">
                  <a href={`mailto:${site.company.email}`} className="underline underline-offset-2">
                    {site.company.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="eyebrow text-muted">phone</dt>
                <dd className="mt-1">{site.company.phone}</dd>
              </div>
              <div>
                <dt className="eyebrow text-muted">registered office</dt>
                <dd className="mt-1">{site.company.registeredAddress}</dd>
              </div>
            </dl>
            <p className="text-sm text-muted">{site.disclosure}</p>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <SimpleForm
              endpoint="/api/contact"
              turnstileSiteKey={process.env.TURNSTILE_SITE_KEY}
              submitLabel="Send message"
              successTitle="Thanks — message received"
              successBody="We'll reply by email."
              fields={[
                { name: "name", label: "Your name", type: "text", autoComplete: "name" },
                { name: "email", label: "Email", type: "email", autoComplete: "email" },
                { name: "company", label: "Company", type: "text", optional: true, autoComplete: "organization" },
                { name: "message", label: "Message", type: "textarea" },
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}

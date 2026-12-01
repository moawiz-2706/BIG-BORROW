import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { RisingBars } from "@/components/brand/RisingBars";
import { footerNav, site } from "@/content/site";
import { CookieSettingsLink } from "@/components/consent/CookieSettingsLink";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-rule bg-ink" role="contentinfo">
      <div className="container-page pt-16 pb-10 md:pt-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo className="w-[200px]" />
            <p className="mt-6 max-w-xs text-off-white/80">{site.tagline}</p>
            <div className="mt-8 h-14 w-20">
              <RisingBars count={4} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4 lg:col-span-8">
            {footerNav.map((col) => (
              <div key={col.label}>
                <h2 className="eyebrow text-muted">{col.label}</h2>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l.href + l.label}>
                      <Link href={l.href} className="text-sm text-off-white/85 transition-colors hover:text-lime">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                  {col.label === "Legal" && (
                    <li>
                      <CookieSettingsLink className="text-sm text-off-white/85 transition-colors hover:text-lime" />
                    </li>
                  )}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 border-t border-rule pt-8">
          <p className="max-w-3xl font-semibold text-off-white" data-disclosure>
            {site.disclosure}
          </p>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">
            We work with {site.audience} only. We introduce eligible enquiries to a specialist commercial finance
            brokerage and are paid a referral fee by that brokerage if a transaction completes. Before any of your details
            are shared, we tell you which brokerage, how we are paid and how your data will be used. Enquiring is free.
          </p>
          <div className="mt-8 flex flex-col gap-2 text-xs text-muted md:flex-row md:justify-between">
            <p>
              © {year} {site.legalName}. Registered in {site.company.registeredIn}, company no. {site.company.number}.
              Registered office: {site.company.registeredAddress}.
            </p>
            <p className="font-mono">thebigborrow.com</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

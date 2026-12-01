import Link from "next/link";
import { RevealLines } from "@/components/motion/RevealLines";
import { RisingBars } from "@/components/brand/RisingBars";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/jsonld";

/** Inner-page hero: breadcrumb, label, editorial headline, lede, optional tag colour rule. */
export function PageHero({
  label,
  lines,
  lede,
  crumbs,
  tagColor,
  children,
  bars = true,
}: {
  label: string;
  lines: React.ReactNode[];
  lede?: React.ReactNode;
  crumbs: { name: string; path: string }[];
  tagColor?: string;
  children?: React.ReactNode;
  bars?: boolean;
}) {
  return (
    <section aria-labelledby="page-title" className="border-b border-rule">
      <div className="container-page grid gap-10 pt-10 pb-16 md:pt-14 md:pb-24 lg:grid-cols-12">
        <div className="lg:col-span-9">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted">
              <li>
                <Link href="/" className="hover:text-off-white">
                  home
                </Link>
              </li>
              {crumbs.map((c, i) => (
                <li key={c.path} className="flex items-center gap-2">
                  <span aria-hidden="true">/</span>
                  {i === crumbs.length - 1 ? (
                    <span aria-current="page" className="text-off-white">
                      {c.name.toLowerCase()}
                    </span>
                  ) : (
                    <Link href={c.path} className="hover:text-off-white">
                      {c.name.toLowerCase()}
                    </Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <p className="eyebrow mt-10 flex items-center gap-3" style={tagColor ? { color: tagColor } : undefined}>
            {tagColor && <span aria-hidden="true" className="block h-px w-8" style={{ background: tagColor }} />}
            <span className={tagColor ? "" : "text-muted"}>{label}</span>
          </p>
          <RevealLines id="page-title" as="h1" immediate className="display mt-6 text-display-lg" lines={lines} />
          {lede && <div className="mt-8 max-w-2xl text-lede text-off-white/85 motion-safe:animate-[fade-up_0.8s_var(--ease-brand)_0.3s_both]">{lede}</div>}
          {children && <div className="mt-10">{children}</div>}
        </div>
        {bars && (
          <div className="hidden h-40 self-end lg:col-span-2 lg:col-start-11 lg:block">
            <RisingBars count={4} />
          </div>
        )}
      </div>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
    </section>
  );
}

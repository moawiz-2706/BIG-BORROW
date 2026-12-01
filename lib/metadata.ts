import type { Metadata } from "next";

/** Per-page metadata with canonical URL and OG/Twitter. OG image comes from the route's opengraph-image or the root one. */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, type: "website", siteName: "The Big Borrow", locale: "en_GB" },
    twitter: { card: "summary_large_image", title, description },
  };
}

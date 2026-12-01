import { renderOg, ogSize } from "@/lib/og-template";
import { articleBySlug, learnArticles } from "@/content/learn";

export const alt = "The Big Borrow — guide";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return learnArticles.map((a) => ({ slug: a.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = articleBySlug(slug);
  return renderOg({ eyebrow: "Guide", title: a?.title ?? "Learn" });
}

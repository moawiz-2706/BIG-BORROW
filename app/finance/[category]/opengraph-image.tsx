import { renderOg, ogSize } from "@/lib/og-template";
import { categories, categoryBySlug } from "@/content/categories";

export const alt = "The Big Borrow — finance category";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export default async function Image({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const c = categoryBySlug(category);
  return renderOg({ eyebrow: c ? `${c.number} · ${c.name}` : "Finance", title: c?.headline ?? "Funding for companies with big plans", tag: c?.color });
}

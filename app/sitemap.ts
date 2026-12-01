import type { MetadataRoute } from "next";
import { categories } from "@/content/categories";
import { learnArticles } from "@/content/learn";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const paths: [string, number][] = [
    ["/", 1],
    ["/enquire", 0.9],
    ["/how-it-works", 0.8],
    ["/about", 0.6],
    ["/faqs", 0.6],
    ["/learn", 0.7],
    ["/already-stuck", 0.7],
    ["/toolkit", 0.6],
    ["/partner", 0.4],
    ["/contact", 0.4],
    ...categories.map((c) => [`/finance/${c.slug}`, 0.8] as [string, number]),
    ...learnArticles.map((a) => [`/learn/${a.slug}`, 0.6] as [string, number]),
  ];
  return paths.map(([p, priority]) => ({ url: new URL(p, site.url).toString(), lastModified: now, priority }));
}

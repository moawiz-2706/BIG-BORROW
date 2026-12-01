import { renderOg, ogSize } from "@/lib/og-template";

export const alt = "The Big Borrow — Funding for companies with big plans";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ eyebrow: "For UK companies, SPVs and LLPs", title: "Funding for companies with big plans" });
}

"use client";

import Link from "next/link";
import { categories } from "@/content/categories";
import { SELECT_CATEGORY_EVENT } from "@/lib/enquiry-events";

/**
 * Fruitful-style goal chips. With JS: pre-select the category in the on-page
 * enquiry and scroll to it. Without JS: link to /enquire?category=…
 */
export function CategoryChips({ targetId = "enquire" }: { targetId?: string }) {
  return (
    <div>
      <p id="chips-label" className="eyebrow text-muted">
        what are you raising for?
      </p>
      <ul aria-labelledby="chips-label" className="mt-4 flex flex-wrap gap-2">
        {categories.map((c) => (
          <li key={c.slug}>
            <Link
              href={`/enquire?category=${c.slug}`}
              onClick={(e) => {
                const target = document.getElementById(targetId);
                if (!target) return;
                e.preventDefault();
                window.dispatchEvent(new CustomEvent(SELECT_CATEGORY_EVENT, { detail: c.slug }));
                const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
                target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
              }}
              className="group inline-flex min-h-11 items-center gap-2.5 border border-off-white/25 px-4 text-sm font-semibold text-off-white transition-colors hover:border-off-white hover:bg-off-white hover:text-ink"
            >
              <span aria-hidden="true" className="font-mono text-xs text-muted group-hover:text-ink/60">
                {c.number}
              </span>
              {c.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

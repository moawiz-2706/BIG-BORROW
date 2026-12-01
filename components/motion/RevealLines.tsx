"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/cn";

type Tag = "h1" | "h2" | "h3" | "p" | "div";

/**
 * Staggered line reveal for editorial headlines. Pass lines pre-broken by hand
 * (ragged, editorial breaks). `immediate` uses a CSS animation that runs before
 * hydration — use it for above-the-fold headings to protect LCP.
 */
export function RevealLines({
  lines,
  as: Tag = "h2",
  className,
  lineClassName,
  immediate = false,
  delay = 0,
  id,
}: {
  lines: React.ReactNode[];
  as?: Tag;
  className?: string;
  lineClassName?: string;
  immediate?: boolean;
  delay?: number;
  id?: string;
}) {
  const reduce = useReducedMotion();

  if (immediate) {
    return (
      <Tag id={id} className={className}>
        {lines.map((line, i) => (
          <span key={i} className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
            <span
              className={cn("block motion-safe:animate-[reveal-up_0.9s_var(--ease-brand)_both]", lineClassName)}
              style={{ animationDelay: `${delay + i * 0.08}s` }}
            >
              {line}
            </span>
          </span>
        ))}
      </Tag>
    );
  }

  return (
    <Tag id={id} className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
          <motion.span
            className={cn("block", lineClassName)}
            initial={reduce ? false : { y: "105%" }}
            whileInView={{ y: "0%" }}
            viewport={{ once: true, margin: "0px 0px -8% 0px" }}
            transition={{ duration: 0.85, delay: delay + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

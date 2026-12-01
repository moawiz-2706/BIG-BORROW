"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { cn } from "@/lib/cn";

type Tag = "h1" | "h2" | "h3" | "p" | "div";

/**
 * Staggered line reveal for editorial headlines. Pass lines pre-broken by hand
 * (ragged, editorial breaks). `immediate` uses a CSS animation that runs before
 * hydration — use it for above-the-fold headings to protect LCP.
 *
 * In-view detection is attached to the heading itself (never clipped), not to the
 * moving lines: a line translated out of its overflow-hidden mask never counts as
 * intersecting, so observing it would leave the heading permanently hidden.
 */
const line: Variants = {
  hidden: { y: "105%" },
  show: (i: number) => ({ y: "0%", transition: { duration: 0.85, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] } }),
};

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
        {lines.map((l, i) => (
          <span key={i} className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
            <span
              className={cn("block motion-safe:animate-[reveal-up_0.9s_var(--ease-brand)_both]", lineClassName)}
              style={{ animationDelay: `${delay + i * 0.08}s` }}
            >
              {l}
            </span>
          </span>
        ))}
      </Tag>
    );
  }

  const M = motion[Tag];
  return (
    <M
      id={id}
      className={className}
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ delayChildren: delay }}
    >
      {lines.map((l, i) => (
        <span key={i} className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
          <motion.span className={cn("block", lineClassName)} variants={line} custom={i + delay / 0.08}>
            {l}
          </motion.span>
        </span>
      ))}
    </M>
  );
}

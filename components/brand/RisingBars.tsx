"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/cn";

/**
 * The Rising Bars — 3 to 5 flat bars stepping upward. Always flat; lime or off-white.
 * Grows on scroll into view.
 */
export function RisingBars({
  count = 4,
  tone = "lime",
  className,
  delay = 0,
}: {
  count?: 3 | 4 | 5;
  tone?: "lime" | "off-white" | "ink";
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  const fill = tone === "lime" ? "bg-lime" : tone === "ink" ? "bg-ink" : "bg-off-white";
  const bars = Array.from({ length: count }, (_, i) => (i + 1) / count);
  return (
    <div aria-hidden="true" className={cn("flex h-full items-end gap-[6%]", className)}>
      {bars.map((h, i) => (
        <motion.span
          key={i}
          className={cn("block flex-1 origin-bottom", fill)}
          style={{ height: `${Math.round(h * 100)}%` }}
          initial={reduce ? false : { scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{ duration: 0.9, delay: delay + i * 0.09, ease: [0.22, 1, 0.36, 1] }}
        />
      ))}
    </div>
  );
}

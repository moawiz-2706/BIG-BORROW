"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { cn } from "@/lib/cn";

/**
 * The Rising Bars — 3 to 5 flat bars stepping upward. Always flat; lime or off-white.
 * Grows on scroll into view. The container (full size) is observed, not the bars,
 * which start at zero height.
 */
const bar: Variants = {
  hidden: { scaleY: 0 },
  show: (d: number) => ({ scaleY: 1, transition: { duration: 0.9, delay: d, ease: [0.22, 1, 0.36, 1] } }),
};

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
    <motion.div
      aria-hidden="true"
      className={cn("flex h-full items-end gap-[6%]", className)}
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
    >
      {bars.map((h, i) => (
        <motion.span
          key={i}
          className={cn("block flex-1 origin-bottom", fill)}
          style={{ height: `${Math.round(h * 100)}%` }}
          variants={bar}
          custom={delay + i * 0.09}
        />
      ))}
    </motion.div>
  );
}

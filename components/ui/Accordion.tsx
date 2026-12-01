"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/cn";

export type AccordionItem = { q: string; a: React.ReactNode };

/** Numbered accordion (01, 02…). One panel open at a time. */
export function Accordion({
  items,
  tone = "dark",
  defaultOpen = null,
  className,
}: {
  items: AccordionItem[];
  tone?: "dark" | "light";
  defaultOpen?: number | null;
  className?: string;
}) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const id = useId();
  const reduce = useReducedMotion();
  const rule = tone === "dark" ? "border-rule" : "border-ink/15";
  const muted = tone === "dark" ? "text-muted" : "text-ink/60";

  return (
    <ul className={cn("border-t", rule, className)}>
      {items.map((item, i) => {
        const isOpen = open === i;
        const btnId = `${id}-b-${i}`;
        const panelId = `${id}-p-${i}`;
        return (
          <li key={item.q} className={cn("border-b", rule)}>
            <h3 className="m-0">
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group grid w-full grid-cols-[3rem_1fr_2rem] items-baseline gap-2 py-6 text-left md:grid-cols-[5rem_1fr_2rem] md:py-7"
              >
                <span className={cn("font-mono text-sm", muted)}>{String(i + 1).padStart(2, "0")}</span>
                <span className="font-[family-name:var(--font-display)] text-lg leading-snug font-extrabold md:text-2xl">{item.q}</span>
                <span
                  aria-hidden="true"
                  className={cn("justify-self-end font-mono text-xl transition-transform duration-300", isOpen && "rotate-45")}
                >
                  +
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  animate={reduce ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                  exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className={cn("grid grid-cols-[3rem_1fr] gap-2 pb-7 md:grid-cols-[5rem_1fr]")}>
                    <span />
                    <div className={cn("max-w-2xl text-base leading-relaxed md:text-lg", tone === "dark" ? "text-off-white/80" : "text-ink/80")}>
                      {item.a}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}

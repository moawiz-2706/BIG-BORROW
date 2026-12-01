"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/cn";

/** Moto-style "status card" micro-UI. Illustrative only — no real enquiry data. */
export function StatusCard({
  label,
  reference = "TBB-00000",
  step,
  total,
  active = false,
  delay = 0,
  className,
}: {
  label: string;
  reference?: string;
  step: number;
  total: number;
  active?: boolean;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 20, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={cn("border bg-ink-2 p-4", active ? "border-lime/60" : "border-rule", className)}
      aria-hidden="true"
    >
      <div className="flex items-center justify-between font-mono text-[11px] text-muted">
        <span>{reference}</span>
        <span>
          {String(step).padStart(2, "0")}/{String(total).padStart(2, "0")}
        </span>
      </div>
      <div className="mt-3 flex items-center gap-2.5">
        <span className={cn("relative block size-2.5", active ? "bg-lime" : "bg-off-white/70")}>
          {active && !reduce && <span className="absolute inset-0 animate-ping bg-lime/60" />}
        </span>
        <span className="font-[family-name:var(--font-display)] text-sm font-extrabold uppercase tracking-wide">{label}</span>
      </div>
      <div className="mt-3 flex gap-1">
        {Array.from({ length: total }, (_, i) => (
          <span key={i} className={cn("h-1 flex-1", i < step ? "bg-off-white/80" : "bg-rule")} />
        ))}
      </div>
    </motion.div>
  );
}

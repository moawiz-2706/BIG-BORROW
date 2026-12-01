import { cn } from "@/lib/cn";

/**
 * Photography placeholder until licensed images arrive. Ink→slate gradient with a
 * mono alt label. Replace with next/image (desaturated ~70%, ink overlay 30–40% under text).
 */
export function Placeholder({ label, ratio = "16/9", className }: { label: string; ratio?: string; className?: string }) {
  return (
    <div
      role="img"
      aria-label={label.replace(/[[\]]/g, "")}
      className={cn("relative flex items-end overflow-hidden border border-rule bg-gradient-to-br from-slate to-ink p-4", className)}
      style={{ aspectRatio: ratio }}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{ backgroundImage: "repeating-linear-gradient(90deg, #F3F0E8 0 1px, transparent 1px 48px)" }}
      />
      <span className="relative font-mono text-[11px] leading-snug text-off-white/60">{label}</span>
    </div>
  );
}

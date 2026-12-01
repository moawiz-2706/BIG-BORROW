import { cn } from "@/lib/cn";

/** Editorial numbered label: "02 — who we're for" on a thin rule. */
export function SectionLabel({
  n,
  children,
  className,
  tone = "dark",
}: {
  n?: string;
  children: React.ReactNode;
  className?: string;
  tone?: "dark" | "light";
}) {
  return (
    <div
      className={cn(
        "eyebrow flex items-baseline gap-3 border-t pt-4",
        tone === "dark" ? "border-rule text-muted" : "border-ink/20 text-ink/70",
        className,
      )}
    >
      {n && <span className={tone === "dark" ? "text-off-white" : "text-ink"}>{n}</span>}
      {n && <span aria-hidden="true">—</span>}
      <span>{children}</span>
    </div>
  );
}

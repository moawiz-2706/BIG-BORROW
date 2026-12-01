import { cn } from "@/lib/cn";

/** The Highlight — a solid lime block behind ONE word in a headline. One per layout. */
export function Highlight({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "relative inline-block bg-lime px-[0.08em] text-ink [box-decoration-break:clone]",
        className,
      )}
    >
      {children}
    </span>
  );
}

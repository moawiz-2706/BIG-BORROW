import Link from "next/link";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost" | "ink";

const styles: Record<Variant, string> = {
  // Lime — the one primary CTA per view.
  primary: "bg-lime text-ink hover:bg-off-white",
  secondary: "border border-off-white/40 text-off-white hover:border-off-white hover:bg-off-white hover:text-ink",
  ghost: "text-off-white underline-offset-[6px] hover:underline px-0!",
  // For light surfaces.
  ink: "bg-ink text-off-white hover:bg-slate",
};

const base =
  "group inline-flex min-h-12 items-center justify-center gap-3 px-6 font-[family-name:var(--font-display)] text-sm font-extrabold uppercase tracking-[0.04em] transition-colors duration-200";

export function Button({
  href,
  variant = "primary",
  className,
  children,
  arrow = true,
  ...rest
}: {
  href?: string;
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
  arrow?: boolean;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">) {
  const inner = (
    <>
      <span>{children}</span>
      {arrow && (
        <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
          →
        </span>
      )}
    </>
  );
  if (href) {
    return (
      <Link href={href} className={cn(base, styles[variant], className)}>
        {inner}
      </Link>
    );
  }
  return (
    <button className={cn(base, styles[variant], "disabled:cursor-not-allowed disabled:opacity-50", className)} {...rest}>
      {inner}
    </button>
  );
}

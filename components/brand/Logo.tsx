import { cn } from "@/lib/cn";

type Tone = "dark" | "light" | "lime";

/**
 * The Bold Wordmark — "The" (Archivo 400) + "BIG" (Archivo 900) + "Borrow" (400).
 * tone="dark"  → on ink: off-white with BIG in lime (primary)
 * tone="light" → on off-white: all ink
 * tone="lime"  → on lime: all ink
 * Never place lime on light backgrounds; never recolour BIG otherwise.
 */
export function Logo({
  tone = "dark",
  className,
  title = "The Big Borrow",
}: {
  tone?: Tone;
  className?: string;
  title?: string;
}) {
  const base = tone === "dark" ? "#F3F0E8" : "#141414";
  const big = tone === "dark" ? "#D4FF3A" : "#141414";
  return (
    <svg
      viewBox="0 0 520 96"
      role="img"
      aria-label={title}
      className={cn("h-auto", className)}
      xmlns="http://www.w3.org/2000/svg"
    >
      <text
        x="0"
        y="74"
        style={{ fontFamily: "var(--font-archivo), Archivo, sans-serif", fontSize: 92, letterSpacing: "-0.035em" }}
      >
        <tspan fill={base} fontWeight={400}>The</tspan>
        <tspan fill={big} fontWeight={900}>BIG</tspan>
        <tspan fill={base} fontWeight={400}>Borrow</tspan>
      </text>
    </svg>
  );
}

/** Stacked lockup for square / tall spaces. */
export function LogoStacked({ tone = "dark", className }: { tone?: Tone; className?: string }) {
  const base = tone === "dark" ? "#F3F0E8" : "#141414";
  const big = tone === "dark" ? "#D4FF3A" : "#141414";
  return (
    <svg viewBox="0 0 300 270" role="img" aria-label="The Big Borrow" className={cn("h-auto", className)} xmlns="http://www.w3.org/2000/svg">
      <g style={{ fontFamily: "var(--font-archivo), Archivo, sans-serif", fontSize: 92, letterSpacing: "-0.035em" }}>
        <text x="0" y="74" fill={base} fontWeight={400}>The</text>
        <text x="0" y="160" fill={big} fontWeight={900}>BIG</text>
        <text x="0" y="246" fill={base} fontWeight={400}>Borrow</text>
      </g>
    </svg>
  );
}

/** BIG block icon: lime square, BIG in ink. reversed = ink square on light. */
export function BigBlock({ className, reversed = false }: { className?: string; reversed?: boolean }) {
  return (
    <svg viewBox="0 0 100 100" role="img" aria-label="The Big Borrow" className={className} xmlns="http://www.w3.org/2000/svg">
      <rect width="100" height="100" fill={reversed ? "#141414" : "#D4FF3A"} />
      <text
        x="50"
        y="63"
        textAnchor="middle"
        fill={reversed ? "#D4FF3A" : "#141414"}
        style={{ fontFamily: "var(--font-archivo), Archivo, sans-serif", fontSize: 38, fontWeight: 900, letterSpacing: "-0.03em" }}
      >
        BIG
      </text>
    </svg>
  );
}

/**
 * Feature flags. Everything that could carry an unverified claim ships OFF.
 *
 * To turn a flag on, either edit the default below or set the matching
 * environment variable to "true" (e.g. NEXT_PUBLIC_FLAG_CALCULATOR=true) in Vercel.
 * Only switch on testimonials / stats / awards / case studies once the client
 * has supplied real, approved content AND given written sign-off.
 */
const env = (name: string) => process.env[name] === "true";

export const flags = {
  /** Client reviews and quotes. Requires real, approved content. */
  testimonials: env("NEXT_PUBLIC_FLAG_TESTIMONIALS") || false,
  /** Volume / outcome statistics. Requires verified figures. */
  stats: env("NEXT_PUBLIC_FLAG_STATS") || false,
  /** Award and accreditation badges. */
  awards: env("NEXT_PUBLIC_FLAG_AWARDS") || false,
  /** Case studies. Requires real, consented cases. */
  caseStudies: env("NEXT_PUBLIC_FLAG_CASE_STUDIES") || false,
  /** "Debt is a tool" illustrative model (user enters every assumption). */
  calculator: env("NEXT_PUBLIC_FLAG_CALCULATOR") || false,
  /** Show bracketed [CLIENT TO CONFIRM] values publicly (preview review only). */
  showPlaceholders: env("NEXT_PUBLIC_FLAG_SHOW_PLACEHOLDERS") || false,
} as const;

export type FlagName = keyof typeof flags;

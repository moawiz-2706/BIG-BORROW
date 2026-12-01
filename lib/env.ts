/**
 * Server-side environment. Never import from client components.
 *
 * Delivery mode:
 * - "live"    — Monday + Resend configured; enquiries are delivered.
 * - "dev-log" — local development without keys; enquiries are logged (redacted) to the console.
 * - "misconfigured" — preview/production without keys; the API returns a visible
 *   configuration error so an enquiry is never silently dropped.
 */
export type DeliveryMode = "live" | "dev-log" | "misconfigured";

export const env = {
  mondayToken: process.env.MONDAY_API_TOKEN ?? "",
  mondayBoardId: process.env.MONDAY_BOARD_ID ?? "",
  mondayColumnMapJson: process.env.MONDAY_COLUMN_MAP_JSON ?? "",
  resendKey: process.env.RESEND_API_KEY ?? "",
  emailFrom: process.env.EMAIL_FROM ?? "The Big Borrow <hello@thebigborrow.com>",
  notifyEmail: process.env.NOTIFY_EMAIL ?? "",
  turnstileSecret: process.env.TURNSTILE_SECRET_KEY ?? "",
  companiesHouseKey: process.env.COMPANIES_HOUSE_API_KEY ?? "",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://thebigborrow.com",
  vercelEnv: process.env.VERCEL_ENV ?? (process.env.NODE_ENV === "production" ? "production" : "development"),
};

export function missingDeliveryConfig(): string[] {
  const missing: string[] = [];
  if (!env.mondayToken) missing.push("MONDAY_API_TOKEN");
  if (!env.mondayBoardId) missing.push("MONDAY_BOARD_ID");
  if (!env.resendKey) missing.push("RESEND_API_KEY");
  if (!env.notifyEmail) missing.push("NOTIFY_EMAIL");
  return missing;
}

export function deliveryMode(): DeliveryMode {
  if (missingDeliveryConfig().length === 0) return "live";
  return env.vercelEnv === "development" ? "dev-log" : "misconfigured";
}

import { z } from "zod";

export const ATTRIBUTION_COOKIE = "tbb_attr";

export const attributionSchema = z
  .object({
    utm_source: z.string().max(200).optional(),
    utm_medium: z.string().max(200).optional(),
    utm_campaign: z.string().max(200).optional(),
    utm_term: z.string().max(200).optional(),
    utm_content: z.string().max(200).optional(),
    gclid: z.string().max(300).optional(),
    fbclid: z.string().max(300).optional(),
    landing_page: z.string().max(500).optional(),
    referrer: z.string().max(500).optional(),
    first_seen: z.string().max(40).optional(),
  })
  .strip();

export type Attribution = z.infer<typeof attributionSchema>;

export const ATTRIBUTION_PARAMS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid"] as const;

export function parseAttributionCookie(raw: string | undefined): Attribution {
  if (!raw) return {};
  try {
    const result = attributionSchema.safeParse(JSON.parse(decodeURIComponent(raw)));
    return result.success ? result.data : {};
  } catch {
    return {};
  }
}

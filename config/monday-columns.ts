/**
 * Monday.com column mapping.
 *
 * Each logical field maps to a column ID on your board and the column's type.
 * Find column IDs in Monday: board → column menu → "Column settings" → copy ID
 * (or enable Developer mode to show IDs under each column title).
 *
 * Override in Vercel without code changes by setting MONDAY_COLUMN_MAP_JSON, e.g.
 *   {"status":{"id":"status","type":"status"},"amount":{"id":"numbers_1","type":"numbers"}}
 * Fields missing from the map are simply not sent.
 */
export type MondayColumnType = "text" | "long_text" | "numbers" | "status" | "email" | "phone" | "date" | "checkbox" | "dropdown";

export type MondayField =
  | "reference"
  | "status"
  | "eligibilityReasons"
  | "category"
  | "amount"
  | "company"
  | "companyNumber"
  | "legalType"
  | "borrowerType"
  | "purpose"
  | "exitPlan"
  | "property"
  | "timescale"
  | "contactName"
  | "contactRole"
  | "email"
  | "phone"
  | "marketingConsent"
  | "utmSource"
  | "utmMedium"
  | "utmCampaign"
  | "clickId"
  | "landingPage"
  | "referrer"
  | "submittedAt"
  | "referralStatus";

export type ColumnMap = Partial<Record<MondayField, { id: string; type: MondayColumnType }>>;

/** Placeholder IDs — replace with your board's real IDs [CLIENT TO CONFIRM]. */
export const defaultColumnMap: ColumnMap = {
  reference: { id: "text_reference", type: "text" },
  status: { id: "status_eligibility", type: "status" },
  eligibilityReasons: { id: "long_text_reasons", type: "long_text" },
  category: { id: "status_category", type: "status" },
  amount: { id: "numbers_amount", type: "numbers" },
  company: { id: "text_company", type: "text" },
  companyNumber: { id: "text_company_no", type: "text" },
  legalType: { id: "text_legal_type", type: "text" },
  borrowerType: { id: "text_borrower_type", type: "text" },
  purpose: { id: "long_text_purpose", type: "long_text" },
  exitPlan: { id: "long_text_exit", type: "long_text" },
  property: { id: "text_property", type: "text" },
  timescale: { id: "text_timescale", type: "text" },
  contactName: { id: "text_contact", type: "text" },
  contactRole: { id: "text_role", type: "text" },
  email: { id: "email", type: "email" },
  phone: { id: "phone", type: "phone" },
  marketingConsent: { id: "checkbox_marketing", type: "checkbox" },
  utmSource: { id: "text_utm_source", type: "text" },
  utmMedium: { id: "text_utm_medium", type: "text" },
  utmCampaign: { id: "text_utm_campaign", type: "text" },
  clickId: { id: "text_click_id", type: "text" },
  landingPage: { id: "text_landing", type: "text" },
  referrer: { id: "text_referrer", type: "text" },
  submittedAt: { id: "date_submitted", type: "date" },
  referralStatus: { id: "status_referral", type: "status" },
};

export function resolveColumnMap(json: string | undefined): ColumnMap {
  if (!json) return defaultColumnMap;
  try {
    const parsed = JSON.parse(json) as ColumnMap;
    return { ...defaultColumnMap, ...parsed };
  } catch {
    console.error("[monday] MONDAY_COLUMN_MAP_JSON is not valid JSON — using defaults");
    return defaultColumnMap;
  }
}

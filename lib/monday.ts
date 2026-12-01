import { resolveColumnMap, type ColumnMap, type MondayField } from "@/config/monday-columns";
import { env } from "@/lib/env";

export type EnquiryRecord = {
  reference: string;
  status: string;
  eligibilityReasons: string[];
  category: string;
  amount: number;
  company: string;
  companyNumber: string;
  legalType: string;
  borrowerType: string;
  purpose: string;
  exitPlan: string;
  property: string;
  timescale: string;
  contactName: string;
  contactRole: string;
  email: string;
  phone: string;
  marketingConsent: boolean;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  clickId: string;
  landingPage: string;
  referrer: string;
  submittedAt: Date;
  referralStatus: string;
};

/** Pure: turn a record into Monday column_values using the column map. */
export function buildColumnValues(record: EnquiryRecord, map: ColumnMap): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const [field, col] of Object.entries(map) as [MondayField, NonNullable<ColumnMap[MondayField]>][]) {
    if (!col?.id) continue;
    const raw = record[field];
    if (raw === undefined || raw === null || raw === "") continue;
    switch (col.type) {
      case "text":
        out[col.id] = Array.isArray(raw) ? raw.join("; ") : String(raw instanceof Date ? raw.toISOString() : raw);
        break;
      case "long_text":
        out[col.id] = { text: Array.isArray(raw) ? raw.join("\n") : String(raw) };
        break;
      case "numbers":
        out[col.id] = String(raw);
        break;
      case "status":
        out[col.id] = { label: String(raw) };
        break;
      case "dropdown":
        out[col.id] = { labels: Array.isArray(raw) ? raw : [String(raw)] };
        break;
      case "email":
        out[col.id] = { email: String(raw), text: String(raw) };
        break;
      case "phone":
        out[col.id] = { phone: String(raw).replace(/[^\d+]/g, ""), countryShortName: "GB" };
        break;
      case "checkbox":
        if (raw === true) out[col.id] = { checked: "true" };
        break;
      case "date": {
        const d = raw instanceof Date ? raw : new Date(String(raw));
        const iso = d.toISOString();
        out[col.id] = { date: iso.slice(0, 10), time: iso.slice(11, 19) };
        break;
      }
    }
  }
  return out;
}

export function itemName(record: EnquiryRecord) {
  return `${record.reference} · ${record.company}`;
}

/** Create the item. Throws on failure so the caller can surface an error, never drop silently. */
export async function createMondayItem(record: EnquiryRecord): Promise<{ id: string }> {
  const map = resolveColumnMap(env.mondayColumnMapJson);
  const columnValues = buildColumnValues(record, map);
  const query = `mutation ($board: ID!, $name: String!, $values: JSON!) {
    create_item (board_id: $board, item_name: $name, column_values: $values, create_labels_if_missing: true) { id }
  }`;
  const res = await fetch("https://api.monday.com/v2", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: env.mondayToken,
      "API-Version": "2024-10",
    },
    body: JSON.stringify({
      query,
      variables: { board: env.mondayBoardId, name: itemName(record), values: JSON.stringify(columnValues) },
    }),
    signal: AbortSignal.timeout(12000),
  });
  const j = (await res.json().catch(() => ({}))) as { data?: { create_item?: { id: string } }; errors?: unknown; error_message?: string };
  if (!res.ok || !j.data?.create_item?.id) {
    // Log error shape only — no PII.
    console.error("[monday] create_item failed", res.status, j.error_message ?? (j.errors ? "graphql errors" : "unknown"));
    throw new Error("monday_failed");
  }
  return { id: j.data.create_item.id };
}

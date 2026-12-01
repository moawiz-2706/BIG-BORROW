import { describe, expect, it } from "vitest";
import { buildColumnValues, itemName, type EnquiryRecord } from "@/lib/monday";
import { defaultColumnMap, resolveColumnMap } from "@/config/monday-columns";

const record: EnquiryRecord = {
  reference: "TBB-7K2QH",
  status: "Manual review",
  eligibilityReasons: ["Borrower is an LLP — eligibility to be confirmed"],
  category: "Bridging finance",
  amount: 1_250_000,
  company: "Acme LLP",
  companyNumber: "OC123456",
  legalType: "Limited liability partnership",
  borrowerType: "A limited liability partnership (LLP)",
  purpose: "Auction purchase",
  exitPlan: "",
  property: "Mixed-use · Leeds",
  timescale: "1 to 3 months",
  contactName: "Sam Taylor",
  contactRole: "Designated member",
  email: "sam@acme.co.uk",
  phone: "020 7946 0000",
  marketingConsent: false,
  utmSource: "linkedin",
  utmMedium: "paid",
  utmCampaign: "launch",
  clickId: "",
  landingPage: "/finance/bridging",
  referrer: "",
  submittedAt: new Date("2026-12-01T10:30:00Z"),
  referralStatus: "New",
};

describe("buildColumnValues", () => {
  const v = buildColumnValues(record, defaultColumnMap);

  it("formats each column type correctly", () => {
    expect(v.text_reference).toBe("TBB-7K2QH");
    expect(v.status_eligibility).toEqual({ label: "Manual review" });
    expect(v.long_text_reasons).toEqual({ text: "Borrower is an LLP — eligibility to be confirmed" });
    expect(v.numbers_amount).toBe("1250000");
    expect(v.email).toEqual({ email: "sam@acme.co.uk", text: "sam@acme.co.uk" });
    expect(v.phone).toEqual({ phone: "02079460000", countryShortName: "GB" });
    expect(v.date_submitted).toEqual({ date: "2026-12-01", time: "10:30:00" });
    expect(v.status_referral).toEqual({ label: "New" });
  });

  it("omits empty values and unticked consent", () => {
    expect(v).not.toHaveProperty("long_text_exit");
    expect(v).not.toHaveProperty("text_click_id");
    expect(v).not.toHaveProperty("checkbox_marketing");
  });

  it("sends a ticked consent box", () => {
    expect(buildColumnValues({ ...record, marketingConsent: true }, defaultColumnMap).checkbox_marketing).toEqual({ checked: "true" });
  });

  it("names the item with reference and company", () => {
    expect(itemName(record)).toBe("TBB-7K2QH · Acme LLP");
  });
});

describe("resolveColumnMap", () => {
  it("merges env JSON over defaults", () => {
    const m = resolveColumnMap(JSON.stringify({ amount: { id: "numbers9", type: "numbers" } }));
    expect(m.amount).toEqual({ id: "numbers9", type: "numbers" });
    expect(m.reference).toEqual(defaultColumnMap.reference);
  });
  it("falls back to defaults on invalid JSON", () => {
    expect(resolveColumnMap("{nope")).toEqual(defaultColumnMap);
  });
});

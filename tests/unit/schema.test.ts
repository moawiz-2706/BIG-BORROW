import { describe, expect, it } from "vitest";
import {
  COMPANY_NUMBER_RE,
  enquirySchema,
  normaliseCompanyNumber,
  parseAmount,
  stepCompany,
  stepContact,
  stepDeal,
} from "@/lib/enquiry-schema";
import { createReference, REFERENCE_RE } from "@/lib/reference";

const valid = {
  category: "bridging",
  borrowerType: "company",
  companyName: "Acme Developments Ltd",
  companyNumber: "01234567",
  legalType: "Private limited company",
  amount: "1,250,000",
  purpose: "Auction purchase of a mixed-use building, then refurbishment.",
  exitPlan: "Refinance once let",
  propertyType: "Mixed-use",
  propertyLocation: "Leeds",
  propertyValue: "",
  timescale: "1 to 3 months",
  occupancy: "no",
  personalBorrowing: "no",
  firstName: "Sam",
  lastName: "Taylor",
  role: "Director",
  email: "Sam@Acme.co.uk",
  phone: "020 7946 0000",
  marketingConsent: false,
};

describe("company number", () => {
  it.each(["01234567", "SC123456", "NI123456", "OC123456", "SO123456", "NC123456", "123456"])("accepts %s", (n) => {
    expect(COMPANY_NUMBER_RE.test(n)).toBe(true);
  });
  it.each(["AB123456", "12345", "SC12", "0123456789", "01234567X"])("rejects %s", (n) => {
    expect(COMPANY_NUMBER_RE.test(n)).toBe(false);
  });
  it("normalises spaces and case", () => {
    expect(normaliseCompanyNumber(" sc 123 456 ")).toBe("SC123456");
  });
});

describe("parseAmount", () => {
  it.each([
    ["£1,250,000", 1_250_000],
    ["750k", 750_000],
    ["2.5m", 2_500_000],
    ["1bn", 1_000_000_000],
    [600000, 600_000],
  ])("%s → %d", (input, out) => {
    expect(parseAmount(input as string | number)).toBe(out);
  });
  it("rejects nonsense", () => {
    expect(parseAmount("lots")).toBeNaN();
  });
});

describe("step schemas", () => {
  it("company step requires a number unless borrower is other/unsure", () => {
    expect(stepCompany.safeParse({ borrowerType: "company", companyName: "Acme", companyNumber: "", legalType: "Other" }).success).toBe(false);
    expect(stepCompany.safeParse({ borrowerType: "other", companyName: "Acme", companyNumber: "", legalType: "Other" }).success).toBe(true);
  });

  it("deal step requires property details for property-backed categories only", () => {
    const deal = { amount: "1m", purpose: "Refinance an existing facility", timescale: "Just exploring" };
    expect(stepDeal.safeParse({ ...deal, category: "bridging" }).success).toBe(false);
    expect(stepDeal.safeParse({ ...deal, category: "business-funding" }).success).toBe(true);
  });

  it("deal step accepts amounts below £500k (routed to manual review, not rejected)", () => {
    const r = stepDeal.safeParse({ amount: "250,000", purpose: "Working capital for a contract", timescale: "Just exploring", category: "business-funding" });
    expect(r.success).toBe(true);
  });

  it("contact step: marketing consent defaults to false (never pre-ticked)", () => {
    const r = stepContact.safeParse({ firstName: "A", lastName: "B", role: "Director", email: "a@b.co.uk", phone: "07700 900000" });
    expect(r.success).toBe(true);
    if (r.success) expect(r.data.marketingConsent).toBe(false);
  });

  it("contact step rejects bad email and phone", () => {
    const r = stepContact.safeParse({ firstName: "A", lastName: "B", role: "Director", email: "nope", phone: "12" });
    expect(r.success).toBe(false);
  });
});

describe("full enquiry schema", () => {
  it("accepts a valid enquiry and normalises values", () => {
    const r = enquirySchema.safeParse(valid);
    expect(r.success).toBe(true);
    if (r.success) {
      expect(r.data.amount).toBe(1_250_000);
      expect(r.data.email).toBe("sam@acme.co.uk");
    }
  });
  it("rejects a filled honeypot", () => {
    expect(enquirySchema.safeParse({ ...valid, website: "spam.example" }).success).toBe(false);
  });
  it("rejects unknown categories", () => {
    expect(enquirySchema.safeParse({ ...valid, category: "invoice" }).success).toBe(false);
  });
});

describe("reference", () => {
  it("matches TBB-XXXXX with no ambiguous characters", () => {
    for (let i = 0; i < 200; i++) expect(createReference()).toMatch(REFERENCE_RE);
  });
});

import { describe, expect, it } from "vitest";
import { assessEligibility, REASONS } from "@/lib/eligibility";

const base = {
  borrowerType: "company" as const,
  amount: 1_500_000,
  companyNumber: "01234567",
  occupancy: "no" as const,
  personalBorrowing: "no" as const,
};

describe("assessEligibility", () => {
  it("company, £500k+, no flags → Eligible with no reasons", () => {
    expect(assessEligibility(base)).toEqual({ status: "Eligible", reasons: [] });
  });

  it("exactly £500,000 is eligible", () => {
    expect(assessEligibility({ ...base, amount: 500_000 }).status).toBe("Eligible");
  });

  it("£10m+ is eligible (no upper limit)", () => {
    expect(assessEligibility({ ...base, amount: 25_000_000 }).status).toBe("Eligible");
  });

  it("individual / sole trader → Out of scope, regardless of other answers", () => {
    const r = assessEligibility({ ...base, borrowerType: "individual" });
    expect(r.status).toBe("Out of scope");
    expect(r.reasons).toEqual([REASONS.individual]);
  });

  it("LLP → Manual review", () => {
    const r = assessEligibility({ ...base, borrowerType: "llp" });
    expect(r.status).toBe("Manual review");
    expect(r.reasons).toContain(REASONS.llp);
  });

  it("Other / unsure → Manual review", () => {
    const r = assessEligibility({ ...base, borrowerType: "other" });
    expect(r.status).toBe("Manual review");
    expect(r.reasons).toContain(REASONS.otherType);
  });

  it("below £500k → Manual review, not rejected", () => {
    const r = assessEligibility({ ...base, amount: 499_999 });
    expect(r.status).toBe("Manual review");
    expect(r.reasons).toContain(REASONS.belowMin);
  });

  it("missing or invalid amount → Manual review", () => {
    expect(assessEligibility({ ...base, amount: undefined }).reasons).toContain(REASONS.noAmount);
    expect(assessEligibility({ ...base, amount: NaN }).reasons).toContain(REASONS.noAmount);
    expect(assessEligibility({ ...base, amount: 0 }).reasons).toContain(REASONS.noAmount);
  });

  it("no company number → Manual review", () => {
    const r = assessEligibility({ ...base, companyNumber: "" });
    expect(r.status).toBe("Manual review");
    expect(r.reasons).toContain(REASONS.noCompanyNumber);
  });

  it("connected person will occupy → Manual review (never auto-referred)", () => {
    const r = assessEligibility({ ...base, occupancy: "yes" });
    expect(r.status).toBe("Manual review");
    expect(r.reasons).toContain(REASONS.occupancy);
  });

  it("personal borrowing yes → Manual review", () => {
    const r = assessEligibility({ ...base, personalBorrowing: "yes" });
    expect(r.status).toBe("Manual review");
    expect(r.reasons).toContain(REASONS.personal);
  });

  it("personal borrowing unsure → Manual review", () => {
    const r = assessEligibility({ ...base, personalBorrowing: "unsure" });
    expect(r.status).toBe("Manual review");
    expect(r.reasons).toContain(REASONS.personalUnsure);
  });

  it("collects every applicable reason", () => {
    const r = assessEligibility({ borrowerType: "llp", amount: 250_000, companyNumber: "", occupancy: "yes", personalBorrowing: "yes" });
    expect(r.status).toBe("Manual review");
    expect(r.reasons).toEqual([REASONS.llp, REASONS.belowMin, REASONS.noCompanyNumber, REASONS.occupancy, REASONS.personal]);
  });

  it("never returns lender, product or brokerage recommendations", () => {
    const r = assessEligibility(base);
    expect(Object.keys(r).sort()).toEqual(["reasons", "status"]);
  });
});

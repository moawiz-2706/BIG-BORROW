import { describe, expect, it } from "vitest";
import { checkLine } from "../../scripts/compliance-rules";

const ids = (line: string) => checkLine(line).map((r) => r.id);

describe("compliance rules — banned copy is caught", () => {
  it.each([
    ["Bridging from 0.65% pm", "rate-per-period"],
    ["Rates from 4.5%", "rate-from"],
    ["Representative APR", "apr"],
    ["up to 75% LTV", "ltv-max"],
    ["Development to 70% GDV", "ltv-max"],
    ["We lend to developers", "we-lend"],
    ["We'll fund your scheme", "we-lend"],
    ["Get funded today", "get-funded"],
    ["Authorised and regulated by the Financial Conduct Authority", "fca-long"],
    ["We are FCA authorised", "fca-claim"],
    ["The Big Borrow is a credit broker", "credit-broker"],
    ["Guaranteed approval", "guaranteed"],
    ["Fast approval for SPVs", "approval-speed"],
    ["Indicative terms within 4 working hours", "timescale"],
    ["Completion in 5 days", "timescale"],
    ["47 lenders on our panel", "lender-count"],
    ["4.8 / 5 on Trustpilot", "rating"],
    ["Fees waived on bridging this month", "fees-waived"],
    ["Invoice finance from your debtor book", "invoice-finance"],
    ["Adverse credit is no problem", "consumer"],
    ["Best rates in the market", "best-rates"],
  ])("%s → %s", (line, rule) => {
    expect(ids(line)).toContain(rule);
  });
});

describe("compliance rules — approved copy passes", () => {
  it.each([
    "The Big Borrow is an independent introducer. We don't lend, give advice or make lending decisions.",
    "Funding for companies with big plans.",
    "For UK companies, SPVs and LLPs · £500k to £10m+",
    "Terms are set by lenders, case by case.",
    "We check it for fit and introduce you to the right specialist commercial finance brokerage.",
    "Directors are often asked to give personal guarantees.",
    "Within 1 month",
    "Step 2 of 6",
    "Illustrative only. Not a quote. Terms are set by lenders.",
  ])("%s", (line) => {
    expect(ids(line)).toEqual([]);
  });
  it("respects the explicit ignore marker", () => {
    expect(ids("47 lenders // compliance-lint-ignore")).toEqual([]);
  });
});

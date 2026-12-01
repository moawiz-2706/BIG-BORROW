import { MIN_AMOUNT, type BorrowerType } from "@/lib/enquiry-schema";

/**
 * Eligibility engine — a pure function. It decides only whether an enquiry is
 * in scope for an introduction and whether a person must review it first.
 * It NEVER recommends a lender, product or brokerage.
 *
 * - "Out of scope": individuals / sole traders. Nothing is stored or sent.
 * - "Manual review": anything that needs a human to confirm fit. Never auto-referred.
 * - "Eligible": company/SPV, £500k+, commercial purpose, no residential/personal flags.
 */
export type EligibilityStatus = "Eligible" | "Manual review" | "Out of scope";

export type EligibilityInput = {
  borrowerType: BorrowerType;
  amount?: number;
  companyNumber?: string;
  occupancy?: "yes" | "no";
  personalBorrowing?: "yes" | "no" | "unsure";
};

export type EligibilityResult = { status: EligibilityStatus; reasons: string[] };

export const REASONS = {
  individual: "Borrower is an individual or sole trader — we only work with companies",
  llp: "Borrower is an LLP — eligibility to be confirmed",
  otherType: "Borrower type is other or unsure",
  belowMin: "Requested amount is below £500,000",
  noAmount: "Requested amount not provided",
  noCompanyNumber: "No Companies House registration number provided",
  occupancy: "Someone connected to the borrower may live in the property",
  personal: "Some of the borrowing may be personal rather than for the business",
  personalUnsure: "Unsure whether some of the borrowing is personal",
} as const;

export function assessEligibility(e: EligibilityInput): EligibilityResult {
  if (e.borrowerType === "individual") {
    return { status: "Out of scope", reasons: [REASONS.individual] };
  }

  const reasons: string[] = [];

  if (e.borrowerType === "llp") reasons.push(REASONS.llp);
  if (e.borrowerType === "other") reasons.push(REASONS.otherType);

  if (e.amount === undefined || !Number.isFinite(e.amount) || e.amount <= 0) reasons.push(REASONS.noAmount);
  else if (e.amount < MIN_AMOUNT) reasons.push(REASONS.belowMin);

  if (!e.companyNumber) reasons.push(REASONS.noCompanyNumber);

  if (e.occupancy === "yes") reasons.push(REASONS.occupancy);
  if (e.personalBorrowing === "yes") reasons.push(REASONS.personal);
  if (e.personalBorrowing === "unsure") reasons.push(REASONS.personalUnsure);

  return reasons.length ? { status: "Manual review", reasons } : { status: "Eligible", reasons: [] };
}

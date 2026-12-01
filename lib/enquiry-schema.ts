import { z } from "zod";
import { categorySlugs, categoryBySlug } from "@/content/categories";

/** Shared client + server validation for the enquiry journey. */

export const COMPANY_NUMBER_RE = /^(SC|NI|OC|SO|NC)?\d{6,8}$/;

export const normaliseCompanyNumber = (v: string) => v.toUpperCase().replace(/[\s-]/g, "");

export const borrowerTypes = ["company", "llp", "individual", "other"] as const;
export type BorrowerType = (typeof borrowerTypes)[number];

export const borrowerTypeLabels: Record<BorrowerType, string> = {
  company: "A UK limited company or SPV",
  llp: "A limited liability partnership (LLP)",
  individual: "An individual or sole trader",
  other: "Other, or I'm not sure",
};

export const legalTypes = [
  "Private limited company",
  "Property SPV (limited company)",
  "Public limited company",
  "Limited liability partnership",
  "Other",
] as const;

export const timescales = [
  "As soon as possible",
  "Within 1 month",
  "1 to 3 months",
  "3 to 6 months",
  "6 months or more",
  "Just exploring",
] as const;

export const propertyTypes = [
  "Residential",
  "Commercial",
  "Mixed-use",
  "Land or development site",
  "Portfolio of properties",
  "Other",
] as const;

export const yesNo = ["yes", "no"] as const;
export const yesNoUnsure = ["yes", "no", "unsure"] as const;

export const MIN_AMOUNT = 500_000;
export const MAX_AMOUNT = 1_000_000_000;

const trimmed = (min: number, max: number, msg: string) =>
  z
    .string({ required_error: msg })
    .trim()
    .min(min, msg)
    .max(max, `Please keep this under ${max} characters`);

/** Parse "£2,500,000" / "2.5m" / "750k" into a whole number of pounds. */
export function parseAmount(input: string | number): number {
  if (typeof input === "number") return Math.round(input);
  const s = input.toLowerCase().replace(/[£,\s]/g, "");
  const m = s.match(/^(\d+(?:\.\d+)?)(k|m|bn)?$/);
  if (!m) return NaN;
  const n = parseFloat(m[1]);
  const mult = m[2] === "k" ? 1e3 : m[2] === "m" ? 1e6 : m[2] === "bn" ? 1e9 : 1;
  return Math.round(n * mult);
}

// ---- Step schemas --------------------------------------------------------

export const stepCategory = z.object({
  category: z.enum(categorySlugs, { errorMap: () => ({ message: "Choose the type of funding" }) }),
});

export const stepBorrower = z.object({
  borrowerType: z.enum(borrowerTypes, { errorMap: () => ({ message: "Tell us who is borrowing" }) }),
});

export const stepCompany = z
  .object({
    borrowerType: z.enum(borrowerTypes).optional(),
    companyName: trimmed(2, 160, "Enter the company name"),
    companyNumber: z
      .string()
      .trim()
      .transform(normaliseCompanyNumber)
      .refine((v) => v === "" || COMPANY_NUMBER_RE.test(v), "Enter a valid Companies House number, for example 01234567 or SC123456"),
    legalType: z.enum(legalTypes, { errorMap: () => ({ message: "Choose the borrower's legal type" }) }),
  })
  .superRefine((v, ctx) => {
    if (v.borrowerType !== "other" && v.companyNumber === "") {
      ctx.addIssue({ code: "custom", path: ["companyNumber"], message: "Enter the Companies House registration number" });
    }
  });

export const stepDeal = z
  .object({
    category: z.enum(categorySlugs).optional(),
    amount: z
      .union([z.string(), z.number()])
      .transform((v) => parseAmount(v))
      .refine((n) => Number.isFinite(n) && n > 0, "Enter the amount you want to raise, for example 1,250,000")
      .refine((n) => n <= MAX_AMOUNT, "Please check the amount"),
    purpose: trimmed(10, 1500, "Tell us briefly what the funding is for (at least a sentence)"),
    exitPlan: z.string().trim().max(1000, "Please keep this under 1000 characters").optional().default(""),
    propertyType: z.enum(propertyTypes).optional(),
    propertyLocation: z.string().trim().max(120).optional().default(""),
    propertyValue: z
      .union([z.string(), z.number()])
      .optional()
      .transform((v) => (v === undefined || v === "" ? undefined : parseAmount(v)))
      .refine((n) => n === undefined || (Number.isFinite(n) && n > 0 && n <= MAX_AMOUNT), "Enter a value, for example 2,000,000, or leave blank"),
    timescale: z.enum(timescales, { errorMap: () => ({ message: "Choose a timescale" }) }),
  })
  .superRefine((v, ctx) => {
    const cat = v.category ? categoryBySlug(v.category) : undefined;
    if (cat?.propertyBacked) {
      if (!v.propertyType) ctx.addIssue({ code: "custom", path: ["propertyType"], message: "Choose the property or security type" });
      if (!v.propertyLocation || v.propertyLocation.length < 2)
        ctx.addIssue({ code: "custom", path: ["propertyLocation"], message: "Enter the town or postcode area" });
    }
  });

export const stepResidential = z.object({
  occupancy: z.enum(yesNo, { errorMap: () => ({ message: "Please answer this question" }) }),
  personalBorrowing: z.enum(yesNoUnsure, { errorMap: () => ({ message: "Please answer this question" }) }),
});

const UK_PHONE_RE = /^(\+44\s?|0)(\d[\s-]?){9,10}$/;

export const stepContact = z.object({
  firstName: trimmed(1, 80, "Enter your first name"),
  lastName: trimmed(1, 80, "Enter your last name"),
  role: trimmed(2, 120, "Enter your role, for example Director"),
  email: z.string().trim().toLowerCase().email("Enter a valid business email address").max(200),
  phone: z
    .string()
    .trim()
    .refine((v) => UK_PHONE_RE.test(v.replace(/[()]/g, "")), "Enter a UK phone number, for example 020 7946 0000 or 07700 900000"),
  marketingConsent: z.boolean().default(false),
});

// ---- Full server schema --------------------------------------------------

export const enquirySchema = z
  .object({
    category: z.enum(categorySlugs),
    borrowerType: z.enum(borrowerTypes),
    // Individuals never reach the server: client stops at the out-of-scope screen,
    // and the server rejects them without storing anything.
    companyName: stepCompany.innerType().shape.companyName,
    companyNumber: stepCompany.innerType().shape.companyNumber,
    legalType: stepCompany.innerType().shape.legalType,
    amount: stepDeal.innerType().shape.amount,
    purpose: stepDeal.innerType().shape.purpose,
    exitPlan: stepDeal.innerType().shape.exitPlan,
    propertyType: stepDeal.innerType().shape.propertyType,
    propertyLocation: stepDeal.innerType().shape.propertyLocation,
    propertyValue: stepDeal.innerType().shape.propertyValue,
    timescale: stepDeal.innerType().shape.timescale,
    occupancy: stepResidential.shape.occupancy,
    personalBorrowing: stepResidential.shape.personalBorrowing,
    ...stepContact.shape,
    turnstileToken: z.string().max(4096).optional().default(""),
    /** Honeypot — must be empty. */
    website: z.string().max(0).optional().default(""),
    landingPage: z.string().max(500).optional(),
  })
  .superRefine((v, ctx) => {
    const cat = categoryBySlug(v.category);
    if (cat?.propertyBacked) {
      if (!v.propertyType) ctx.addIssue({ code: "custom", path: ["propertyType"], message: "Choose the property or security type" });
      if (!v.propertyLocation) ctx.addIssue({ code: "custom", path: ["propertyLocation"], message: "Enter the town or postcode area" });
    }
    if (v.borrowerType !== "other" && !v.companyNumber) {
      ctx.addIssue({ code: "custom", path: ["companyNumber"], message: "Enter the Companies House registration number" });
    }
  });

export type EnquiryInput = z.input<typeof enquirySchema>;
export type Enquiry = z.output<typeof enquirySchema>;

/** Partner form */
export const partnerSchema = z.object({
  firmName: trimmed(2, 160, "Enter your firm's name"),
  partnerType: z.enum(["Brokerage", "Introducer", "Other"], { errorMap: () => ({ message: "Choose a partner type" }) }),
  name: trimmed(2, 120, "Enter your name"),
  email: z.string().trim().toLowerCase().email("Enter a valid email address").max(200),
  phone: z.string().trim().max(40).optional().default(""),
  message: trimmed(10, 2000, "Tell us a little about your firm"),
  turnstileToken: z.string().max(4096).optional().default(""),
  website: z.string().max(0).optional().default(""),
});
export type PartnerInput = z.input<typeof partnerSchema>;

/** Contact form */
export const contactSchema = z.object({
  name: trimmed(2, 120, "Enter your name"),
  email: z.string().trim().toLowerCase().email("Enter a valid email address").max(200),
  company: z.string().trim().max(160).optional().default(""),
  message: trimmed(10, 2000, "Enter a message"),
  turnstileToken: z.string().max(4096).optional().default(""),
  website: z.string().max(0).optional().default(""),
});
export type ContactInput = z.input<typeof contactSchema>;

/** Flatten zod issues into { field: message } (first message per field). */
export function fieldErrors(err: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of err.issues) {
    const key = issue.path.join(".") || "_form";
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}

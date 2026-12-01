/**
 * Global site copy and company details.
 * Edit text here; components read from this file.
 * Anything in [SQUARE BRACKETS] is a placeholder listed in HANDOVER.md.
 */
export const site = {
  name: "The Big Borrow",
  legalName: "The Big Borrow Limited",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://thebigborrow.com",
  tagline: "Big plans need the right introduction.",
  description:
    "The Big Borrow introduces UK companies, SPVs and eligible LLPs raising £500k to £10m+ to the right specialist commercial finance brokerage. We check every enquiry for fit first.",
  audience: "UK companies, SPVs and eligible LLPs",
  dealRange: "£500k to £10m+",

  /** Compliance rule 5 — must appear on every page, the form and every email. */
  disclosure:
    "The Big Borrow is an independent introducer. We don't lend, give advice or make lending decisions.",
  disclosureShort: "Independent introducer. We don't lend.",

  company: {
    number: "[COMPANY NO.]",
    registeredAddress: "[REGISTERED ADDRESS]",
    registeredIn: "England and Wales",
    email: "hello@thebigborrow.com",
    partnersEmail: "[PARTNERS EMAIL — CLIENT TO CONFIRM]",
    phone: "[PHONE — CLIENT TO CONFIRM]",
    ico: "[ICO REGISTRATION NO. — CLIENT TO CONFIRM]",
  },

  social: {
    linkedin: "[LINKEDIN URL — CLIENT TO CONFIRM]",
  },
} as const;

export type NavLink = { label: string; href: string; note?: string };
export type NavGroup = { label: string; href: string; links: NavLink[] };

export const mainNav: NavGroup[] = [
  {
    label: "Finance",
    href: "/finance",
    links: [
      { label: "Bridging finance", href: "/finance/bridging", note: "Short-term, asset-backed" },
      { label: "Development finance", href: "/finance/development", note: "Ground-up and conversions" },
      { label: "Commercial mortgages", href: "/finance/commercial-mortgages", note: "Investment and owner-occupied" },
      { label: "Corporate buy-to-let", href: "/finance/corporate-buy-to-let", note: "Portfolios held in companies" },
      { label: "Business funding", href: "/finance/business-funding", note: "For established companies" },
    ],
  },
  {
    label: "Learn",
    href: "/learn",
    links: [
      { label: "Borrowing through a company", href: "/learn/borrowing-through-a-company", note: "A director's guide" },
      { label: "Using debt to scale", href: "/learn/using-debt-to-scale-a-property-business", note: "How leverage really works" },
      { label: "Exit routes", href: "/learn/exit-routes", note: "Plan repayment before you draw" },
      { label: "The risks to understand", href: "/learn/risks-to-understand-before-you-borrow", note: "Where deals go wrong" },
    ],
  },
  {
    label: "Already stuck?",
    href: "/already-stuck",
    links: [
      { label: "Bridge term running out", href: "/already-stuck#bridge-expiring", note: "Refinance or exit" },
      { label: "Development stalled", href: "/already-stuck#development-stalled", note: "Cost overrun or slow sales" },
      { label: "Facilities stacked up", href: "/already-stuck#stacked-facilities", note: "Restructure company debt" },
    ],
  },
  {
    label: "Toolkit",
    href: "/toolkit",
    links: [
      { label: "What to have ready", href: "/toolkit#checklist", note: "A checklist before you enquire" },
      { label: "Exit route planner", href: "/toolkit#exit-planner", note: "Test your repayment plan" },
      { label: "Glossary", href: "/toolkit#glossary", note: "The terms a brokerage will use" },
    ],
  },
  {
    label: "Company",
    href: "/about",
    links: [
      { label: "About us", href: "/about", note: "Who we are and what we don't do" },
      { label: "How it works", href: "/how-it-works", note: "Four steps, disclosed up front" },
      { label: "Partner with us", href: "/partner", note: "For brokerages and introducers" },
      { label: "FAQs", href: "/faqs", note: "Straight answers" },
      { label: "Contact", href: "/contact", note: "Get in touch" },
    ],
  },
];

export const footerNav: { label: string; links: NavLink[] }[] = [
  { label: "Finance", links: mainNav[0].links },
  {
    label: "Learn",
    links: [
      { label: "All guides", href: "/learn" },
      ...mainNav[1].links,
      { label: "Already stuck?", href: "/already-stuck" },
      { label: "Borrower toolkit", href: "/toolkit" },
    ],
  },
  {
    label: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "How it works", href: "/how-it-works" },
      { label: "FAQs", href: "/faqs" },
      { label: "Partner with us", href: "/partner" },
      { label: "Contact", href: "/contact" },
      { label: "Start your enquiry", href: "/enquire" },
    ],
  },
  {
    label: "Legal",
    links: [
      { label: "Privacy notice", href: "/legal/privacy" },
      { label: "Cookie policy", href: "/legal/cookies" },
      { label: "Website terms", href: "/legal/terms" },
    ],
  },
];

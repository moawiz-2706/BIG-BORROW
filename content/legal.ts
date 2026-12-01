/**
 * Legal page TEMPLATES. Structure only — every section must be completed by the
 * client's legal adviser. Do not launch with [LEGAL WORDING TO BE SUPPLIED] present.
 */
export type LegalDoc = {
  slug: "privacy" | "cookies" | "terms";
  title: string;
  description: string;
  sections: { heading: string; prompt: string; notes?: string[] }[];
};

const LW = "[LEGAL WORDING TO BE SUPPLIED]";

export const legalDocs: LegalDoc[] = [
  {
    slug: "privacy",
    title: "Privacy notice",
    description: "How The Big Borrow Limited collects, uses, shares and protects personal data.",
    sections: [
      { heading: "Who we are", prompt: `${LW} — controller identity: The Big Borrow Limited, company no. [COMPANY NO.], registered office [REGISTERED ADDRESS], ICO registration [ICO NO.], contact details for data protection queries.` },
      {
        heading: "What we collect",
        prompt: LW,
        notes: [
          "Enquiry details: company name and number, borrower type, amount, purpose, property/security details, timescale, repayment plan",
          "Contact details: name, role, business email, phone",
          "Marketing preference (optional, separate consent)",
          "Technical data: attribution (UTM / click IDs, landing page, referrer), cookies per the cookie policy",
        ],
      },
      { heading: "How we use it and our lawful bases", prompt: `${LW} — e.g. legitimate interests to review and route enquiries; consent for marketing emails and non-essential cookies.` },
      {
        heading: "Sharing with brokerages",
        prompt: `${LW} — must state that details are shared with a named brokerage only after the borrower has been told which brokerage, the referral remuneration and the data-sharing basis.`,
      },
      { heading: "Our processors", prompt: `${LW} — e.g. Vercel (hosting), monday.com (enquiry records), Resend (email), Cloudflare (Turnstile), Google (analytics, only with consent).` },
      { heading: "International transfers", prompt: LW },
      { heading: "How long we keep data", prompt: `${LW} — retention periods for enquiries that are introduced, not introduced, and out of scope (out-of-scope enquiries are not stored).` },
      { heading: "Your rights", prompt: `${LW} — access, rectification, erasure, restriction, objection, portability, withdrawing consent, complaining to the ICO.` },
      { heading: "Security", prompt: LW },
      { heading: "Changes to this notice", prompt: LW },
    ],
  },
  {
    slug: "cookies",
    title: "Cookie policy",
    description: "The cookies and similar technologies used on thebigborrow.com and how to control them.",
    sections: [
      { heading: "What cookies are", prompt: LW },
      {
        heading: "Strictly necessary",
        prompt: LW,
        notes: [
          "tbb_consent — stores your cookie choices (6 months)",
          "tbb_attr — first-party record of how you arrived (campaign tags, landing page, referrer) used only to attribute enquiries internally (30 days) [CLIENT/LEGAL TO CONFIRM CLASSIFICATION]",
          "Cloudflare Turnstile — security check on forms",
          "Session storage — keeps your enquiry answers while you complete the form; cleared on submission or when you close the tab",
        ],
      },
      {
        heading: "Analytics (only with consent)",
        prompt: LW,
        notes: ["Google Tag Manager / Google Analytics 4 — loaded only after you accept analytics cookies", "Vercel Web Analytics — privacy-friendly, cookie-free aggregate page views"],
      },
      { heading: "Marketing (only with consent)", prompt: `${LW} — conversion measurement only; no enquiry details, amounts or company information are ever sent to advertising platforms.` },
      { heading: "Changing your choices", prompt: "You can change your choices at any time using the “Cookie settings” link in the footer." },
    ],
  },
  {
    slug: "terms",
    title: "Website terms",
    description: "The terms that apply to your use of thebigborrow.com.",
    sections: [
      { heading: "About us", prompt: `${LW} — The Big Borrow Limited is an independent introducer. We don't lend, give advice or make lending decisions.` },
      { heading: "Using this website", prompt: LW },
      { heading: "Information on this website", prompt: `${LW} — general information only, not advice; no rates, offers or recommendations; illustrative tools are not quotes.` },
      { heading: "Enquiries and introductions", prompt: `${LW} — eligibility (UK companies, SPVs and eligible LLPs), no obligation, disclosure before introduction, referral fee paid by the brokerage.` },
      { heading: "Intellectual property", prompt: LW },
      { heading: "Liability", prompt: LW },
      { heading: "Links to other websites", prompt: LW },
      { heading: "Governing law", prompt: `${LW} — England and Wales.` },
    ],
  },
];

export const legalBySlug = (slug: string) => legalDocs.find((d) => d.slug === slug);

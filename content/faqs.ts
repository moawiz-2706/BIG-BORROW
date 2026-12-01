/** FAQs — used on the home page (first 6), /faqs (all) and FAQPage JSON-LD. Plain text answers. */
export type Faq = { q: string; a: string; group: "About us" | "Eligibility" | "The process" | "Your data" };

export const faqs: Faq[] = [
  {
    group: "About us",
    q: "Are you a lender or a broker?",
    a: "Neither. The Big Borrow is an independent introducer. We don't lend, give advice or make lending decisions. We check your enquiry for fit and, if it suits, introduce you to a specialist commercial finance brokerage that works with lenders on your behalf.",
  },
  {
    group: "About us",
    q: "How do you get paid?",
    a: "Enquiring is free. If your enquiry is introduced and a transaction completes, the brokerage pays us a referral fee. We tell you which brokerage and how we're paid before any of your details are shared.",
  },
  {
    group: "Eligibility",
    q: "Who do you work with?",
    a: "UK limited companies, property SPVs and eligible LLPs raising £500,000 or more. That includes property developers, commercial property investors, portfolio landlords who borrow through a company, and established trading businesses.",
  },
  {
    group: "Eligibility",
    q: "Can I enquire as an individual or sole trader?",
    a: "No. We only work with companies and eligible LLPs, so we can't help with personal or consumer borrowing, or with property that you or your family will live in. If that's your situation, a regulated mortgage or financial adviser is the right place to start.",
  },
  {
    group: "Eligibility",
    q: "What if my deal is below £500,000?",
    a: "You can still enquire. Smaller requests are reviewed by hand rather than turned away automatically, but our focus is larger company borrowing, so we may not be able to make an introduction.",
  },
  {
    group: "The process",
    q: "What happens after I enquire?",
    a: "We read every enquiry and check it for fit. If it suits a specialist brokerage, we tell you who they are, how we're paid and how your data will be shared. Only then, with that step complete, is your enquiry passed on. If it doesn't fit, we tell you.",
  },
  {
    group: "The process",
    q: "Will you tell me what rate I'll get?",
    a: "No. Terms are set by lenders, case by case, and we don't quote rates or recommend products. The brokerage you're introduced to will discuss options with you directly.",
  },
  {
    group: "The process",
    q: "What should I have ready?",
    a: "The company's name and registration number, a clear description of the deal and what the funding is for, the amount, any property or security involved, your timescale, and how the borrowing will be repaid.",
  },
  {
    group: "The process",
    q: "Is there any obligation?",
    a: "None. Enquiring is free and doesn't commit you to anything. You decide whether to speak to the brokerage and whether to proceed with anything they propose.",
  },
  {
    group: "Your data",
    q: "Who sees my details?",
    a: "Our team reviews your enquiry. Your details are only shared with a brokerage after we've told you which one, how we're paid and the basis for sharing your data. Read our privacy notice for the full picture.",
  },
  {
    group: "Your data",
    q: "Do you share my information with advertisers?",
    a: "No. We never send your enquiry details, amounts or company information to advertising or analytics platforms.",
  },
];

export const homeFaqs = faqs.filter((f) =>
  [
    "Are you a lender or a broker?",
    "How do you get paid?",
    "Who do you work with?",
    "What happens after I enquire?",
    "Will you tell me what rate I'll get?",
    "What if my deal is below £500,000?",
  ].includes(f.q),
);

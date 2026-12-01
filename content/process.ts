/** The four-step process. Used on Home (04) and /how-it-works. */
export const processSteps = [
  {
    n: "01",
    title: "Enquire",
    short: "One short, structured enquiry about the company and the deal.",
    long: "Tell us about the company, what the funding is for, the amount and how it will be repaid. One question per screen. It's free and doesn't commit you to anything.",
    status: "Enquiry received",
  },
  {
    n: "02",
    title: "We check fit",
    short: "A person reads it and checks it against what specialist brokerages look for.",
    long: "We check that the borrower is a company, SPV or eligible LLP, that the request is commercial, and that it has the basics a brokerage will need. Anything unclear is reviewed by hand, never passed on automatically.",
    status: "Fit checked",
  },
  {
    n: "03",
    title: "We tell you who, and how we're paid",
    short: "Before anything moves, you know the brokerage, our fee and how your data is shared.",
    long: "If your enquiry fits, we name the specialist brokerage we propose to introduce you to, explain the referral fee they pay us if a transaction completes, and set out how your data will be shared. Nothing moves without that step.",
    status: "Brokerage disclosed",
  },
  {
    n: "04",
    title: "Introduction",
    short: "Your enquiry reaches a specialist brokerage, ready to act on.",
    long: "We introduce your enquiry to the brokerage. They work with lenders and discuss options with you directly. Terms are set by lenders, case by case. We stay available if you have questions about the introduction.",
    status: "Introduced",
  },
] as const;

/**
 * Compliance rules for The Big Borrow (Brand Book 2026 · Guardrails, and the build brief §4).
 * Each rule is a regex tested against every line of site content and code.
 * Add `compliance-lint-ignore` to a line only with a written reason next to it.
 */
export type Rule = { id: string; pattern: RegExp; why: string };

export const rules: Rule[] = [
  // 1. Rates, "from" figures, APRs, LTV maxima
  { id: "rate-per-period", pattern: /\d+(\.\d+)?\s*%\s*(pm\b|p\.m\.|per month|a month|monthly|per annum|p\.a\.|pa\b|apr\b|aer\b)/i, why: "No interest rates." },
  { id: "rate-from", pattern: /\b(from|as low as|starting at|rates? of)\s+\d+(\.\d+)?\s*%/i, why: "No 'from' rate figures." },
  { id: "apr", pattern: /\bAPRC?\b/, why: "No APRs." },
  { id: "ltv-max", pattern: /(\d{1,3}\s*%\s*(of\s+)?(LTV|LTC|LTGDV|GDV|loan[- ]to[- ]value|of (the )?(value|build cost|purchase price)))|((LTV|GDV|loan[- ]to[- ]value)\s*(of|up to|to|max(imum)?)\s*\d)/i, why: "No LTV / GDV maxima." },
  { id: "best-rates", pattern: /\b(best|cheapest|lowest|market[- ]leading)\s+(rates?|deals?|terms|price)\b/i, why: "No rate bait." },

  // 2. Verbs — introduce, connect, match, check. Never lend / fund / advise.
  { id: "we-lend", pattern: /\bwe(['’]ll| will)?\s+(lend|fund|finance|arrange|place)\b/i, why: "We introduce; we don't lend, fund or arrange." },
  { id: "get-funded", pattern: /\bget(ting)?\s+funded\b/i, why: "Never 'get funded'." },
  { id: "fund-you", pattern: /\b(fund you|arrange your loan|your loan offer|we advise|our advice|financial advice from us)\b/i, why: "No lending / advice language." },

  // 3. Regulatory status
  { id: "fca-claim", pattern: /\bFCA[- ]?(authori[sz]ed|regulated|approved|registered|exempt)/i, why: "No FCA approval/exemption/regulated claims." },
  { id: "fca-long", pattern: /(authori[sz]ed|regulated)\s+(and regulated\s+)?by\s+the\s+Financial Conduct Authority/i, why: "No FCA authorisation claims." },
  { id: "credit-broker", pattern: /\bcredit[- ]broker(age)?\b/i, why: "Never describe the firm as a credit broker." },

  // 1. Approval odds and timescales
  { id: "guaranteed", pattern: /\bguaranteed\b/i, why: "No guarantees of outcome." },
  { id: "approval-speed", pattern: /\b(approval in|fast approval|instant (approval|decision)|approval (odds|rate|assured))\b/i, why: "No approval odds or speed." },
  {
    id: "timescale",
    pattern: /(\b(terms?|completion|complete|completed|funding|funded|funds|approval|approved|offer|decision|drawdown|released?)\b.{0,40}\b\d+\s*(working\s+)?(minutes?|hours?|days?|weeks?)\b)|(\b\d+\s*(working\s+)?(minutes?|hours?|days?|weeks?)\b.{0,40}\b(terms|completion|funding|funded|approval|offer|decision|to complete)\b)/i,
    why: "No funding timescales.",
  },
  { id: "speed-words", pattern: /\b(same[- ]day|within 24|overnight)\s+(funding|terms|approval|completion|decision)/i, why: "No speed promises." },

  // 4. Social proof
  { id: "lender-count", pattern: /\b\d+\+?\s+(lenders|funders)\b/i, why: "No lender counts." },
  { id: "rating", pattern: /(\b\d\.\d\s*(\/|out of)\s*5\b)|(\b\d\s+out of\s+5\b)|(\b\d\s*\/\s*5\s+(stars?|on|rating|from))|trustpilot|feefo|★/i, why: "No review scores." },
  { id: "fees-waived", pattern: /\b(fees? waived|no fees ever|free of charge funding|zero fees)\b/i, why: "No fee promotions." },

  // Out of scope
  { id: "invoice-finance", pattern: /\binvoice (finance|factoring|discounting)\b/i, why: "Invoice finance is out of scope." },
  { id: "consumer", pattern: /\b(adverse credit|bad credit|CCJs? (are )?(fine|ok|accepted)|your home may be repossessed)\b/i, why: "No consumer-credit messaging." },
];

export function checkLine(line: string): Rule[] {
  if (line.includes("compliance-lint-ignore")) return [];
  return rules.filter((r) => r.pattern.test(line));
}

# Handover — placeholders to complete before launch

**Do not launch to production while anything below is open.** Every item needs the client's written sign-off (Brand Book · Guardrails rule 08).

Search the codebase for `CLIENT TO CONFIRM`, `TO BE SUPPLIED`, `[COMPANY NO.]`, `[REGISTERED ADDRESS]`, `[NAME]`, `[ROLE]`, `[DATE]` and `[PHOTO:` to re-check this list.

## Company details — `content/site.ts`
| Placeholder | Where it shows |
|---|---|
| `[COMPANY NO.]` | Footer, every email footer |
| `[REGISTERED ADDRESS]` | Footer, contact page, email footer |
| `[PHONE — CLIENT TO CONFIRM]` | Contact page |
| `[PARTNERS EMAIL — CLIENT TO CONFIRM]` | Reserved for partner replies |
| `[ICO REGISTRATION NO. — CLIENT TO CONFIRM]` | Privacy notice |
| `[LINKEDIN URL — CLIENT TO CONFIRM]` | Reserved for footer social link |
| `hello@thebigborrow.com` | Confirm this mailbox exists and is monitored |

## Disclosure step (compliance rule 8)
| Placeholder | File |
|---|---|
| `[REMUNERATION WORDING — CLIENT TO CONFIRM]` | `app/how-it-works/page.tsx` (disclosure section) |
| `[DATA-SHARING BASIS — LEGAL WORDING TO BE SUPPLIED]` | `app/how-it-works/page.tsx` |
| `[BROKERAGE NAME — CLIENT TO CONFIRM]` | `emails/BrokerageDisclosure.tsx` |
| `[BROKERAGE REGISTERED NAME, COMPANY NO. AND REGULATORY STATUS — CLIENT TO CONFIRM]` | `emails/BrokerageDisclosure.tsx` |
| `[REFERRAL REMUNERATION WORDING, INCLUDING HOW THE FEE IS CALCULATED — CLIENT TO CONFIRM]` | `emails/BrokerageDisclosure.tsx` |
| `[DATA-SHARING BASIS AND WHAT IS SHARED — LEGAL WORDING TO BE SUPPLIED]` | `emails/BrokerageDisclosure.tsx` |
| `[CONFIRM INTRODUCTION — CLIENT TO CONFIRM MECHANISM]` | `emails/BrokerageDisclosure.tsx` — how the borrower confirms (reply, link, call) |

## Legal pages — `content/legal.ts`
Every section of the **Privacy notice**, **Cookie policy** and **Website terms** contains `[LEGAL WORDING TO BE SUPPLIED]`. The structure, headings and the facts we know (processors, cookies, data flows) are pre-filled as prompts for the client's legal adviser. `Last updated: [DATE]` appears on each page (`app/legal/[doc]/page.tsx`). Legal pages are `noindex` until finalised.

Also confirm with legal: whether the `tbb_attr` attribution cookie is strictly necessary or needs consent (`content/legal.ts`, cookie policy).

## Partner page — `app/partner/page.tsx`
- `Clear, written referral terms [CLIENT TO CONFIRM]`
- `Terms agreed in writing first [CLIENT TO CONFIRM]`

## About page — `app/about/page.tsx`
- Team: three cards with `[NAME]` and `[ROLE] — CLIENT TO CONFIRM`.
- Photography: `[PHOTO: team member in a real workplace, desaturated]` placeholders (`components/ui/Placeholder.tsx`).

## Monday.com — `config/monday-columns.ts`
All column IDs are placeholders (`text_reference`, `status_eligibility`, …). Replace with the board's real IDs, or set `MONDAY_COLUMN_MAP_JSON` in Vercel. Create status labels `Eligible`, `Manual review` and referral status `New` (they are auto-created if missing).

## Flagged OFF (`config/flags.ts`) — need real, approved content first
- `testimonials`, `stats`, `awards`, `caseStudies` → `content/social-proof.ts` is empty on purpose.
- `calculator` → the "debt is a tool" illustrative model (built, user enters every assumption). Turn on only after sign-off.

## Items removed from the draft site (not to be reinstated without approval)
Rates ("from 0.65% pm"), LTV/GDV maxima, "terms in four hours", "5 days" completion, "fees waived" promotion, "47 lenders", Trustpilot score, survey percentages, testimonials, "credit broker" / FCA authorisation wording, invoice finance, adverse-credit reassurance, residential repossession warning, and the Excel downloads (not supplied).

## Other pre-launch checks
- Paid ads: the brand book says no spend until platform eligibility for a non-FCA-authorised commercial introducer is confirmed.
- Resend: verify the `thebigborrow.com` sending domain (SPF/DKIM) before going live.
- Turnstile: create a widget for `thebigborrow.com` (+ the Vercel preview domain).

# thebigborrow.com

Marketing site and enquiry platform for **The Big Borrow Limited**, an independent introducer for UK company borrowing (£500k to £10m+).

> The Big Borrow is an independent introducer. We don't lend, give advice or make lending decisions.

Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion · MDX · Zod · React Email + Resend · Monday.com · Cloudflare Turnstile · Vercel.

---

## Setup

```bash
pnpm install
cp .env.example .env.local   # fill in what you have; the site runs without keys
pnpm dev                     # http://localhost:3000
```

Without keys the enquiry form runs in **dev-log** mode locally (enquiries are logged, redacted, to the terminal). On a Vercel Preview or Production deployment with missing keys the API returns a visible configuration error — an enquiry is **never silently dropped**.

### Scripts
| Command | What it does |
|---|---|
| `pnpm dev` | Local dev server |
| `pnpm build` | Production build (runs `compliance-lint` first via `prebuild`) |
| `pnpm lint` / `pnpm typecheck` | ESLint / TypeScript |
| `pnpm test` | Vitest unit tests (eligibility, validation, compliance rules, Monday mapping) |
| `pnpm compliance-lint` | Scans all copy for banned claims; fails the build on a match |
| `pnpm test:e2e` | Playwright E2E (enquiry paths, consent, disclosure) on desktop + mobile; needs `pnpm build` first |
| `pnpm check` | Everything above, in order |

## Environment variables
See `.env.example`. Set them in Vercel → Project → Settings → Environment Variables, for **Preview** and **Production**.

| Variable | Required | Notes |
|---|---|---|
| `MONDAY_API_TOKEN`, `MONDAY_BOARD_ID` | Yes | Enquiry system of record |
| `MONDAY_COLUMN_MAP_JSON` | No | Override column IDs without a code change |
| `RESEND_API_KEY`, `EMAIL_FROM`, `NOTIFY_EMAIL` | Yes | Acknowledgement + internal notification |
| `TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` | Recommended | Bot protection on all forms |
| `NEXT_PUBLIC_GTM_ID` | No | Loaded **only after** cookie consent |
| `COMPANIES_HOUSE_API_KEY` | No | Shows the registered name as the user types the company number |
| `NEXT_PUBLIC_SITE_URL` | Yes | Canonicals, sitemap, OG |

## Editing content
Copy lives in typed files so it can be changed without touching components:

| What | File |
|---|---|
| Company details, disclosure line, navigation | `content/site.ts` |
| Finance categories (home grid, chips, category pages, enquiry options) | `content/categories.ts` |
| FAQs (home shows six; `/faqs` shows all; JSON-LD is generated) | `content/faqs.ts` |
| Four-step process | `content/process.ts` |
| Toolkit checklist and glossary | `content/toolkit.ts` |
| Learn articles: index | `content/learn.ts` |
| Learn articles: body (Markdown/MDX) | `content/articles/<slug>.mdx` |
| Legal templates | `content/legal.ts` |
| Emails | `emails/*.tsx` |

To add a Learn article: add an entry to `content/learn.ts` and a matching `content/articles/<slug>.mdx`.

Every change still has to pass `pnpm compliance-lint` (no rates, "from" figures, LTV maxima, timescales, lender counts, ratings, FCA claims, "credit broker", "we lend", "get funded", invoice finance…). Rules: `scripts/compliance-rules.ts`.

## Monday column mapping
`config/monday-columns.ts` maps each field (reference, status, reasons, category, amount, company, reg. no., legal type, timescale, contact, consent, UTMs, click ID, landing page, referrer, timestamp, referral status) to a column ID and type.

1. In Monday, open the board → column menu → **Column settings** → copy the column ID (or turn on Developer mode).
2. Either edit `defaultColumnMap`, or set `MONDAY_COLUMN_MAP_JSON` in Vercel, e.g.
   `{"amount":{"id":"numbers_1","type":"numbers"},"status":{"id":"status","type":"status"}}`
3. Supported types: `text`, `long_text`, `numbers`, `status`, `dropdown`, `email`, `phone`, `date`, `checkbox`.

Out-of-scope enquiries (individuals / sole traders) are never sent or stored.

## Eligibility
`lib/eligibility.ts` — a pure function with a unit test for every branch:
- **Out of scope**: individual or sole trader.
- **Manual review**: LLP, other/unsure, below £500k, no company number, connected person may live in the property, personal (or unsure) borrowing.
- **Eligible**: everything else. Never recommends a lender, product or brokerage.

## Disclosure step (before any introduction)
`emails/BrokerageDisclosure.tsx` is the template the team sends **before** any data goes to a brokerage: which brokerage, the referral remuneration and the data-sharing basis. Wording is `[CLIENT TO CONFIRM]`. Render it with React Email (or paste its rendered HTML into Resend) once the brokerage is confirmed.

## Feature flags
`config/flags.ts` — all **off**: `testimonials`, `stats`, `awards`, `caseStudies`, `calculator`. Turn one on by setting e.g. `NEXT_PUBLIC_FLAG_CALCULATOR=true` in Vercel (or editing the default). Only enable social proof with real, approved content in `content/social-proof.ts` and written client sign-off.

## Privacy, consent, analytics
- Cookie banner: Accept / Reject / Settings with equal prominence; choice stored in `tbb_consent` and changeable from **Cookie settings** in the footer.
- GTM/GA4 load only after consent (Consent Mode v2 defaults to denied).
- Conversion events (`enquiry_started`, `enquiry_submitted`, `generate_lead`) carry the **category only** — never names, emails, amounts or company data.
- Vercel Web Analytics (cookie-free) is on by default.
- Attribution (UTMs, gclid, fbclid, landing page, referrer) is stored first-party in `tbb_attr` and sent only to Monday.

## Security
Headers in `next.config.ts`: CSP, HSTS, X-Frame-Options, Referrer-Policy, Permissions-Policy, nosniff, COOP. Forms: Zod validation on client and server, honeypot, Turnstile, in-memory rate limiting per instance (swap for Upstash/Vercel KV if abuse appears), input sanitisation, no PII in logs.

## Deployment
1. `vercel link` → project **thebigborrow**.
2. Add env vars for Preview and Production (`vercel env add NAME preview` / `production`).
3. `vercel` → Preview URL. Review against `HANDOVER.md`.
4. Only after sign-off and with no open placeholders: `vercel --prod`.
5. Point the domain (client-owned DNS): apex `A @ 76.76.21.21` and `CNAME www cname.vercel-dns.com` — confirm the exact records Vercel shows under Project → Settings → Domains.

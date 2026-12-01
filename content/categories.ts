/**
 * Finance categories. One entry drives the home grid, the chips, the enquiry
 * step and the /finance/[slug] page. Copy is editable here.
 *
 * Compliance: no rates, LTV/GDV maxima, timescales, or product recommendations.
 */
export type CategorySlug =
  | "bridging"
  | "development"
  | "commercial-mortgages"
  | "corporate-buy-to-let"
  | "business-funding";

export type Category = {
  slug: CategorySlug;
  number: string;
  name: string;
  shortName: string;
  tagline: string;
  /** Tag colour — only ever used on the label and one thin rule. */
  color: string;
  /** Tailwind class for tag colour text/bg. */
  tw: { text: string; bg: string; border: string };
  headline: string;
  intro: string;
  whatItIs: string[];
  useCases: string[];
  brokerageAsks: string[];
  risks: { title: string; body: string }[];
  related: string[]; // learn slugs
  /** Show property/security questions in the enquiry. */
  propertyBacked: boolean;
};

export const categories: Category[] = [
  {
    slug: "bridging",
    number: "01",
    name: "Bridging finance",
    shortName: "Bridging",
    tagline: "Short-term, asset-backed",
    color: "#D4FF3A",
    tw: { text: "text-cat-bridging", bg: "bg-cat-bridging", border: "border-cat-bridging" },
    headline: "Short-term funding with a clear way out",
    intro:
      "Bridging is short-term borrowing secured against property. Companies use it when timing matters more than anything else, and when there is a clear plan to repay it.",
    whatItIs: [
      "A bridging loan is secured on property and designed to be repaid within a short, defined period. Interest is often rolled up or retained, which means the company may not make monthly payments, but the full balance falls due at the end.",
      "It is a tool for a specific moment: buying before longer-term funding can be arranged, or holding an asset while it is improved, let or sold. The exit — how the loan will be repaid — is the single most important part of any bridging enquiry.",
    ],
    useCases: [
      "Auction purchases with a fixed completion deadline",
      "Buying a property that is not yet mortgageable, then improving it",
      "Breaking a chain or securing a purchase ahead of a sale",
      "Refurbishment before refinancing onto a term facility",
      "Short-term liquidity for a company against existing property",
      "Refinancing an existing bridge that needs more time",
    ],
    brokerageAsks: [
      "The property address, type, tenure and current condition",
      "Purchase price or current value, and how that value is supported",
      "The exit: sale, refinance, or another defined repayment event",
      "Company structure, directors and shareholders",
      "Experience with similar projects",
      "Any existing borrowing secured on the property",
    ],
    risks: [
      { title: "The term runs out first", body: "If the sale or refinance takes longer than planned, default interest and fees can build quickly. Plan the exit with time to spare." },
      { title: "Rolled-up interest compounds", body: "Not paying monthly does not mean the cost has gone away. It sits on the balance and reduces your equity at the end." },
      { title: "Valuation gaps", body: "The lender's valuer may not agree with your view of value. That can change how much can be borrowed and whether the exit still works." },
    ],
    related: ["exit-routes", "risks-to-understand-before-you-borrow"],
    propertyBacked: true,
  },
  {
    slug: "development",
    number: "02",
    name: "Development finance",
    shortName: "Development",
    tagline: "Ground-up and conversions",
    color: "#7D96FF",
    tw: { text: "text-cat-development", bg: "bg-cat-development", border: "border-cat-development" },
    headline: "Funding that follows the build",
    intro:
      "Development finance funds land and construction in stages. It suits companies and SPVs building new units, converting buildings or carrying out heavy refurbishment.",
    whatItIs: [
      "Development facilities are usually released in tranches as the build progresses, with a monitoring surveyor confirming work before each drawdown. Interest is typically charged on what has been drawn rather than the whole facility.",
      "Lenders look closely at two figures: the end value of the completed scheme and the cost to build it. Your own appraisal is the starting point. The professional team's view is what the facility is based on.",
    ],
    useCases: [
      "Ground-up residential or mixed-use schemes",
      "Commercial-to-residential and other conversions",
      "Heavy refurbishment with structural works",
      "Site acquisition with planning in place",
      "Development exit funding to allow time for sales",
      "Refinancing a part-built scheme",
    ],
    brokerageAsks: [
      "Planning permission and any conditions",
      "A development appraisal with costs and end values",
      "Build programme, contractor and procurement route",
      "Professional team: architect, QS, project manager",
      "The SPV structure and the sponsors behind it",
      "Track record on comparable schemes",
    ],
    risks: [
      { title: "Cost overruns", body: "Materials, labour and unforeseen works can push costs past the facility. Know where extra money would come from before it is needed." },
      { title: "Drawdown delays", body: "Each tranche depends on the surveyor's sign-off. Slippage in the programme can leave the site short of cash at the wrong moment." },
      { title: "Sales or valuation risk", body: "If end values soften or sales slow, the exit can shift. A realistic sales period should be built into the plan." },
    ],
    related: ["using-debt-to-scale-a-property-business", "risks-to-understand-before-you-borrow"],
    propertyBacked: true,
  },
  {
    slug: "commercial-mortgages",
    number: "03",
    name: "Commercial mortgages",
    shortName: "Commercial",
    tagline: "Investment and owner-occupied",
    color: "#FF7A59",
    tw: { text: "text-cat-commercial", bg: "bg-cat-commercial", border: "border-cat-commercial" },
    headline: "Long-term funding for commercial property",
    intro:
      "Commercial mortgages are longer-term loans secured on commercial or semi-commercial property, either let to tenants or occupied by the company itself.",
    whatItIs: [
      "For investment property, lenders focus on the rental income, the quality of the tenants and the length of the leases. For owner-occupied property, they look at the trading business and its ability to meet repayments.",
      "These facilities are often used to refinance a bridge once a property is let or stabilised, or to buy premises outright rather than renting them.",
    ],
    useCases: [
      "Buying offices, industrial units, retail or mixed-use property",
      "Owner-occupiers buying their own premises",
      "Refinancing a bridge onto a long-term facility",
      "Releasing equity from an existing commercial portfolio",
      "Semi-commercial property such as shops with flats above",
    ],
    brokerageAsks: [
      "Property details, tenure and use class",
      "Leases, tenant information and rent schedule",
      "For owner-occupiers, recent company accounts and management figures",
      "Existing borrowing and how it is structured",
      "Purpose of the borrowing and preferred term",
    ],
    risks: [
      { title: "Tenant and void risk", body: "A lease break or a tenant leaving can change the income the facility was based on." },
      { title: "Covenants", body: "Many facilities carry ongoing tests on income or value. A breach can have consequences even if every payment is made." },
      { title: "Refinance at maturity", body: "Terms at the end of a facility may be different from those at the start. Plan for the refinance, not just the purchase." },
    ],
    related: ["borrowing-through-a-company", "exit-routes"],
    propertyBacked: true,
  },
  {
    slug: "corporate-buy-to-let",
    number: "04",
    name: "Corporate buy-to-let",
    shortName: "Corporate BTL",
    tagline: "Portfolios held in companies",
    color: "#6FD3FF",
    tw: { text: "text-cat-btl", bg: "bg-cat-btl", border: "border-cat-btl" },
    headline: "Residential portfolios, held properly",
    intro:
      "Corporate buy-to-let is lending to limited companies and SPVs that own residential property to let. It suits portfolio landlords building or restructuring through a company.",
    whatItIs: [
      "Lenders assess the rental income of each property and, for larger portfolios, the portfolio as a whole. Directors and shareholders are usually asked for personal guarantees.",
      "Many landlords use this type of lending to refinance properties out of a bridge once they are let, or to move a growing portfolio onto fewer, simpler facilities.",
    ],
    useCases: [
      "Buying let property through an SPV",
      "Refinancing a portfolio onto a single lender or facility",
      "Houses in multiple occupation and multi-unit blocks",
      "Releasing equity to fund further purchases",
      "Refinancing after a refurbishment or conversion",
    ],
    brokerageAsks: [
      "A portfolio schedule: properties, values, rents and existing debt",
      "Company structure, directors and shareholders",
      "Tenancy details and any licensing for HMOs",
      "Experience as a landlord",
      "Purpose of the borrowing",
    ],
    risks: [
      { title: "Personal guarantees", body: "Borrowing through a company rarely removes personal exposure entirely. Understand what you are signing." },
      { title: "Rental cover", body: "If rents fall or costs rise, the income test that the facility was sized on may no longer be met at refinance." },
      { title: "Concentration", body: "A portfolio with one lender can be simpler, but it can also concentrate risk. Think about flexibility before you consolidate." },
    ],
    related: ["borrowing-through-a-company", "using-debt-to-scale-a-property-business"],
    propertyBacked: true,
  },
  {
    slug: "business-funding",
    number: "05",
    name: "Business funding",
    shortName: "Business",
    tagline: "For established companies",
    color: "#E2C79A",
    tw: { text: "text-cat-business", bg: "bg-cat-business", border: "border-cat-business" },
    headline: "Capital for established companies",
    intro:
      "Business funding covers larger term loans, asset-backed facilities and structured lending for trading companies with a track record and a clear purpose for the money.",
    whatItIs: [
      "Lenders want to understand what the money is for and how the business will repay it. That usually means trading history, accounts, forecasts and a clear link between the funding and the cash it will generate.",
      "Funding can be secured on property, equipment or other assets, or structured around the business's cash flow. The right structure depends on the purpose and the company.",
    ],
    useCases: [
      "Acquisitions and management buy-outs",
      "Funding growth ahead of contracted work",
      "Large equipment or fleet purchases",
      "Restructuring several facilities into one",
      "Refinancing existing company debt",
    ],
    brokerageAsks: [
      "Recent filed accounts and up-to-date management accounts",
      "Forecasts showing how the funding will be repaid",
      "Details of existing facilities and security",
      "What the funding is for, in specific terms",
      "Company structure and ownership",
    ],
    risks: [
      { title: "Stacked facilities", body: "Several short-term facilities with frequent repayments can drain working capital faster than the business earns it." },
      { title: "Personal guarantees", body: "Directors are often asked to guarantee company borrowing. That exposure should be understood before signing." },
      { title: "Covenant pressure", body: "Ongoing financial tests can tighten if trading dips. Know what they are and how close you would be to them." },
    ],
    related: ["borrowing-through-a-company", "risks-to-understand-before-you-borrow"],
    propertyBacked: false,
  },
];

export const categoryBySlug = (slug: string) => categories.find((c) => c.slug === slug);
export const categorySlugs = categories.map((c) => c.slug) as [CategorySlug, ...CategorySlug[]];

/** Marquee use-cases. No numbers. */
export const tickerItems = [
  "Auction purchase",
  "Bridging",
  "Ground-up scheme",
  "Development",
  "Refinance",
  "Commercial mortgages",
  "Portfolio restructure",
  "Corporate buy-to-let",
  "Development exit",
  "Business funding",
  "Owner-occupied premises",
  "Heavy refurbishment",
  "Acquisition",
  "Equity release",
];

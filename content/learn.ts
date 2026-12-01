/** Learn article index. Body copy lives in content/learn/<slug>.mdx */
export type LearnArticle = {
  slug: string;
  title: string;
  description: string;
  readingTime: string;
  date: string; // ISO
  categories: string[];
};

export const learnArticles: LearnArticle[] = [
  {
    slug: "borrowing-through-a-company",
    title: "A director's guide to borrowing through a company",
    description: "What changes when the borrower is a limited company or SPV, what lenders look at, and what directors take on personally.",
    readingTime: "8 min read",
    date: "2026-12-01",
    categories: ["commercial-mortgages", "corporate-buy-to-let", "business-funding"],
  },
  {
    slug: "using-debt-to-scale-a-property-business",
    title: "Using debt to scale a property business",
    description: "How borrowing changes what your capital can do, why it magnifies losses as well as gains, and the questions to ask first.",
    readingTime: "9 min read",
    date: "2026-12-01",
    categories: ["bridging", "development", "corporate-buy-to-let"],
  },
  {
    slug: "exit-routes",
    title: "Exit routes: planning repayment before you draw",
    description: "Every facility needs a way out. The main exit routes, how they fail, and how to build in room for delay.",
    readingTime: "7 min read",
    date: "2026-12-01",
    categories: ["bridging", "development", "commercial-mortgages"],
  },
  {
    slug: "risks-to-understand-before-you-borrow",
    title: "The risks to understand before you borrow",
    description: "A plain-English list of where company borrowing goes wrong, by category, and the early signs to act on.",
    readingTime: "8 min read",
    date: "2026-12-01",
    categories: ["bridging", "development", "business-funding"],
  },
];

export const articleBySlug = (slug: string) => learnArticles.find((a) => a.slug === slug);

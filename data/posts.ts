// data/posts.ts

export type Post = {
  slug: string;
  title: string;
  date: string;
  readingTime: string;
  summary: string;
  tags: string[];
  status?: "live" | "coming-soon";
};

export const posts: Post[] = [
  {
    slug: "most-important-framework-for-modern-data-product-leaders",
    title:
      "The Most Important Framework Every Modern Product & Data Leader Should Master",
    date: "2025-11-20",
    readingTime: "6 min read",
    summary:
      "A simple way to connect strategy, platforms, and people so your data and AI investments translate into real commercial impact.",
    tags: ["Data Product", "Leadership", "Frameworks"],
    status: "coming-soon",
  },
  {
    slug: "building-ai-ready-data-products-in-enterprise",
    title: "Building AI-ready Data Products in Enterprise Environments",
    date: "2025-10-15",
    readingTime: "8 min read",
    summary:
      "Lessons from harmonising Salesforce, Foundry, Veeva, and MarTech stacks across markets while staying compliant.",
    tags: ["AI-ready Data", "Enterprise", "Architecture"],
    status: "coming-soon",
  },
  {
    slug: "from-campaigns-to-systems",
    title: "From Campaigns to Systems: Rethinking Marketing, CRM & Data",
    date: "2025-09-05",
    readingTime: "7 min read",
    summary:
      "Why high-performing organisations think in systems, not campaigns—and what that means for data and product leaders.",
    tags: ["Marketing", "Systems Thinking", "CRM"],
    status: "coming-soon",
  },
];

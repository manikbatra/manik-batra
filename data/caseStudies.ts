// data/caseStudies.ts

export type CaseStudy = {
  slug: string;
  title: string;
  role: string;
  company: string;
  timeframe: string;
  summary: string;
  impact: string;
  tags: string[];
  status?: "live" | "coming-soon";
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "abbvie-ontology-2-0",
    title: "Ontology 2.0: Building AI-ready Data Products Across 40+ Markets",
    role: "Global Data Product Lead",
    company: "AbbVie",
    timeframe: "2025 – Ongoing",
    summary:
      "Designing and scaling a global ontology framework to harmonize HCP, content, and engagement data across Salesforce, Veeva, and Foundry.",
    impact:
      "Lays the foundation for AI/ML use cases, omnichannel analytics, and compliant cross-market activation.",
    tags: ["Ontology", "AI-ready Data", "Foundry", "Global Standards"],
    status: "coming-soon",
  },
  {
    slug: "abbvie-sfmc-foundry-activation",
    title: "Global SFMC & Foundry Activation Framework",
    role: "Global Digital Product Lead",
    company: "AbbVie",
    timeframe: "2023 – 2025",
    summary:
      "Defined and rolled out a scalable pattern to connect Foundry data products with Salesforce Marketing Cloud journeys and orchestration.",
    impact:
      "Enabled affiliates to orchestrate standardized omnichannel journeys while preserving local flexibility.",
    tags: ["Salesforce", "Foundry", "MarTech", "Omnichannel"],
    status: "coming-soon",
  },
  {
    slug: "nestle-crm-transformation",
    title: "CRM & 1P Data Transformation for 25+ Brands",
    role: "Data & CRM Product Lead",
    company: "Nestlé",
    timeframe: "2020 – 2022",
    summary:
      "Led consumer data and CRM transformation to unify acquisition, enrichment, and lifecycle personalization for brands across multiple categories.",
    impact:
      "Improved activation efficiency and measurement while ensuring GDPR-compliant data governance.",
    tags: ["CRM", "1P Data", "GDPR", "Personalisation"],
    status: "coming-soon",
  },
  {
    slug: "sapient-digital-foundation",
    title: "Digital & Data Foundation for Nestlé at Scale",
    role: "Senior Product Associate",
    company: "Publicis Sapient",
    timeframe: "2018 – 2020",
    summary:
      "Supported the design and delivery of a global digital and data foundation, integrating front-end, API, and data platforms.",
    impact:
      "Created a scalable backbone that enabled later CRM and data product initiatives at zone and global level.",
    tags: ["Digital Foundation", "APIs", "Data Platforms"],
    status: "coming-soon",
  },
];

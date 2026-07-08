export interface PageSEO {
  title: string;
  description: string;
  path: string;
  keywords: string[];
}

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://tqlfamily.com";

export const defaultSEO = {
  title: "The TQL Family | Building Companies That Help Other Companies Grow",
  description:
    "The TQL Family of Companies helps businesses lead, modernize, transition, and grow through business coaching, software solutions, AI integration, acquisition support, and future equipment sales.",
  keywords: [
    "TQL Family",
    "TQL Family of Companies",
    "business coaching",
    "business software solutions",
    "AI business integration",
    "business acquisition support",
    "entrepreneur support",
    "business leadership",
  ],
  ogImage: "/og-image.svg",
  twitterHandle: "@tqlfamily",
};

export const pageSEO: Record<string, PageSEO> = {
  home: {
    title: "The TQL Family | A Growing Family of Companies for Business Growth",
    description:
      "The TQL Family brings together business coaching, software solutions, AI integration, acquisition support, and future equipment sales to help entrepreneurs move forward.",
    path: "/",
    keywords: ["TQL Family", "business growth companies", "entrepreneur support"],
  },
  about: {
    title: "About TQL | The TQL Family of Companies",
    description:
      "Learn the story and purpose behind the TQL Family — a growing group of companies built to help business owners lead, modernize, transition, and grow.",
    path: "/about",
    keywords: ["About TQL", "TQL Family story", "business family of companies"],
  },
  companies: {
    title: "Our Companies | The TQL Family Ecosystem",
    description:
      "Explore the full TQL company ecosystem: Business Solutions, Software Solutions, Acquisition Solutions, and future Equipment Sales.",
    path: "/companies",
    keywords: ["TQL companies", "TQL ecosystem", "business solutions group"],
  },
  business: {
    title: "TQL Business Solutions | Leadership & Business Coaching",
    description:
      "TQL Business Solutions helps business owners grow through leadership development, business coaching, strategic planning, and team management.",
    path: "/business-solutions",
    keywords: ["TQL Business Solutions", "business coaching", "leadership development"],
  },
  software: {
    title: "TQL Software Solutions | Websites, Software & AI Integration",
    description:
      "TQL Software Solutions helps businesses modernize with websites, custom software, AI integration, CRM, ERP, VOIP, and automation.",
    path: "/software-solutions",
    keywords: ["TQL Software Solutions", "AI business integration", "custom software"],
  },
  acquisition: {
    title: "TQL Acquisition Solutions | Buy, Sell & Transition Businesses",
    description:
      "TQL Acquisition Solutions helps entrepreneurs buy, sell, evaluate, and transition businesses with strategic acquisition support and guidance.",
    path: "/acquisition-solutions",
    keywords: ["TQL Acquisition Solutions", "business acquisition support", "selling a business"],
  },
  equipment: {
    title: "TQL Equipment Sales | Coming Soon",
    description:
      "TQL Equipment Sales is a future planned company for buying and selling construction equipment, work trucks, trailers, and commercial vehicles.",
    path: "/equipment-sales",
    keywords: ["TQL Equipment Sales", "construction equipment sales", "commercial vehicle sales"],
  },
  vision: {
    title: "Vision & Values | The TQL Family",
    description:
      "Discover the vision, mission, and core values that guide the TQL Family of Companies.",
    path: "/vision-values",
    keywords: ["TQL vision", "TQL values", "business integrity"],
  },
  resources: {
    title: "Resources | The TQL Family",
    description:
      "Articles, guides, and resources on leadership, technology, acquisitions, equipment, and business growth from the TQL Family.",
    path: "/resources",
    keywords: ["business resources", "entrepreneur guides", "TQL articles"],
  },
  contact: {
    title: "Contact | The TQL Family",
    description:
      "Connect with the TQL Family. Contact us for business coaching, software projects, acquisition support, or future equipment interest.",
    path: "/contact",
    keywords: ["contact TQL", "TQL Family contact", "business inquiry"],
  },
};
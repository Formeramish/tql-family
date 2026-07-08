export type CompanyStatus = "active" | "coming-soon";

export interface Company {
  id: string;
  name: string;
  shortName: string;
  slug: string;
  status: CompanyStatus;
  accentColor: string;
  accentClass: string;
  focus: string;
  description: string;
  longDescription: string;
  whoItHelps: string[];
  websiteUrl: string;
  internalPath: string;
  cta: string;
  complianceNote?: string;
}

export const companies: Company[] = [
  {
    id: "business",
    name: "TQL Business Solutions",
    shortName: "Business",
    slug: "business-solutions",
    status: "active",
    accentColor: "#D4A437",
    accentClass: "text-tql-gold",
    focus: "Leadership, business coaching, team management, strategic planning, and business growth.",
    description:
      "Helps business owners and organizations grow through leadership, strategy, coaching, and operational clarity.",
    longDescription:
      "TQL Business Solutions helps business owners and organizations grow through leadership, strategy, business coaching, team development, management systems, and operational clarity.",
    whoItHelps: [
      "Business owners",
      "Managers",
      "Teams",
      "Family-owned businesses",
      "Growing companies",
      "Service businesses",
      "Contractors",
      "Organizations needing leadership clarity",
    ],
    websiteUrl: "https://tqlbusiness.com",
    internalPath: "/business-solutions",
    cta: "Visit TQL Business Solutions",
  },
  {
    id: "software",
    name: "TQL Software Solutions",
    shortName: "Software",
    slug: "software-solutions",
    status: "active",
    accentColor: "#19B8A6",
    accentClass: "text-software-teal",
    focus: "Websites, software, AI, hardware, servers, VOIP, CRM, ERP, accounting integrations, apps, dashboards, and automation.",
    description:
      "Helps businesses modernize through websites, custom software, AI integration, and business technology.",
    longDescription:
      "TQL Software Solutions helps businesses modernize through websites, software, AI integration, hardware, servers, CRM, ERP, accounting integration, VOIP, apps, dashboards, and automation.",
    whoItHelps: [
      "Startups",
      "Small businesses",
      "Growing companies",
      "Corporations",
      "Companies needing AI integration",
      "Businesses with outdated systems",
      "Companies needing websites or custom software",
    ],
    websiteUrl: "https://tqlsoftware.com",
    internalPath: "/software-solutions",
    cta: "Visit TQL Software Solutions",
  },
  {
    id: "acquisition",
    name: "TQL Acquisition Solutions",
    shortName: "Acquisition",
    slug: "acquisition-solutions",
    status: "active",
    accentColor: "#12715B",
    accentClass: "text-acquisition-emerald",
    focus: "Buying businesses, selling businesses, valuation guidance, due diligence preparation, succession planning, acquisition strategy, and transition support.",
    description:
      "Helps entrepreneurs and business owners buy, sell, evaluate, prepare, and transition businesses with clarity and care.",
    longDescription:
      "TQL Acquisition Solutions helps entrepreneurs and business owners buy, sell, evaluate, prepare, and transition businesses with clarity, strategy, and care.",
    whoItHelps: [
      "Entrepreneurs",
      "Business owners",
      "Buyers",
      "Sellers",
      "Investors",
      "Family businesses",
      "Companies preparing for transition",
    ],
    websiteUrl: "https://tqlacquisition.com",
    internalPath: "/acquisition-solutions",
    cta: "Visit TQL Acquisition Solutions",
    complianceNote:
      "TQL Acquisition Solutions provides strategic acquisition support and business transition guidance. It does not provide legal, tax, accounting, investment, securities, or licensed brokerage services unless later confirmed by qualified credentials.",
  },
  {
    id: "equipment",
    name: "TQL Equipment Sales",
    shortName: "Equipment",
    slug: "equipment-sales",
    status: "coming-soon",
    accentColor: "#B36B2C",
    accentClass: "text-equipment-bronze",
    focus: "Buying and selling construction equipment, commercial vehicles, work trucks, trailers, machinery, and business-use equipment.",
    description:
      "A future planned TQL company focused on equipment and vehicle buying and selling for contractors and business owners.",
    longDescription:
      "TQL Equipment Sales is a future planned company designed to help contractors, business owners, and equipment buyers buy and sell construction equipment, work vehicles, trailers, machinery, and commercial-use equipment with confidence.",
    whoItHelps: [
      "Contractors",
      "Construction companies",
      "Landscapers",
      "Farmers",
      "Small business owners",
      "Fleet operators",
      "Equipment buyers",
      "Equipment sellers",
    ],
    websiteUrl: "https://tqlequipment.com",
    internalPath: "/equipment-sales",
    cta: "Coming Soon",
  },
];

export const businessQuestions = [
  { question: "How do I lead better?", company: "TQL Business Solutions" },
  { question: "How do I grow better?", company: "TQL Business Solutions" },
  { question: "How do I modernize my technology?", company: "TQL Software Solutions" },
  { question: "How do I integrate AI?", company: "TQL Software Solutions" },
  { question: "How do I buy or sell a business?", company: "TQL Acquisition Solutions" },
  { question: "How do I prepare my company for the future?", company: "The TQL Family" },
  { question: "How do I find the right equipment or vehicles?", company: "TQL Equipment Sales (Coming Soon)" },
];

export const ideaBehindTql = [
  {
    question: "Questions about leadership",
    answer: "TQL Business Solutions",
    color: "#D4A437",
  },
  {
    question: "Questions about technology",
    answer: "TQL Software Solutions",
    color: "#19B8A6",
  },
  {
    question: "Questions about buying or selling businesses",
    answer: "TQL Acquisition Solutions",
    color: "#12715B",
  },
  {
    question: "Questions about equipment and vehicles",
    answer: "TQL Equipment Sales (Coming Soon)",
    color: "#B36B2C",
  },
];

export function getCompanyBySlug(slug: string): Company | undefined {
  return companies.find((c) => c.slug === slug);
}

export function getActiveCompanies(): Company[] {
  return companies.filter((c) => c.status === "active");
}
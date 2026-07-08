export interface ResourceArticle {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  slug: string;
}

export interface DownloadableResource {
  id: string;
  title: string;
  description: string;
  category: string;
  format: string;
  placeholder: boolean;
}

export const resourceCategories = [
  "Leadership",
  "Business coaching",
  "Software and AI",
  "Business systems",
  "Acquisitions",
  "Selling a business",
  "Buying a business",
  "Equipment and vehicles",
  "Entrepreneurship",
  "Business growth",
  "Technology planning",
];

export const articles: ResourceArticle[] = [
  {
    id: "1",
    title: "How Leadership, Technology, and Opportunity Work Together",
    excerpt: "Explore how strong leadership and modern technology create lasting business opportunity.",
    category: "Leadership",
    readTime: "6 min",
    slug: "leadership-technology-opportunity",
  },
  {
    id: "2",
    title: "Why Strong Businesses Need Strong Systems",
    excerpt: "Operational systems are the backbone of sustainable growth for any organization.",
    category: "Business systems",
    readTime: "5 min",
    slug: "strong-business-systems",
  },
  {
    id: "3",
    title: "How AI Is Changing Small Business",
    excerpt: "Practical ways entrepreneurs can adopt AI without losing the human side of business.",
    category: "Software and AI",
    readTime: "7 min",
    slug: "ai-changing-small-business",
  },
  {
    id: "4",
    title: "When a Business Owner Should Consider Selling",
    excerpt: "Key signals and preparation steps for owners thinking about a future transition.",
    category: "Selling a business",
    readTime: "8 min",
    slug: "when-to-consider-selling",
  },
  {
    id: "5",
    title: "What Buyers Look for in a Business",
    excerpt: "Understanding buyer priorities helps sellers prepare with clarity and confidence.",
    category: "Buying a business",
    readTime: "6 min",
    slug: "what-buyers-look-for",
  },
  {
    id: "6",
    title: "Why Equipment Matters for Growing Companies",
    excerpt: "The right equipment supports productivity, safety, and long-term operational strength.",
    category: "Equipment and vehicles",
    readTime: "5 min",
    slug: "equipment-matters",
  },
  {
    id: "7",
    title: "The Future Vision of the TQL Family",
    excerpt: "Where the TQL Family is headed and how each company fits the bigger mission.",
    category: "Business growth",
    readTime: "4 min",
    slug: "future-vision-tql",
  },
  {
    id: "8",
    title: "How TQL Helps Businesses at Different Stages",
    excerpt: "From startup to transition, TQL companies serve distinct needs across the business lifecycle.",
    category: "Entrepreneurship",
    readTime: "6 min",
    slug: "business-stages",
  },
  {
    id: "9",
    title: "Business Growth Requires More Than One Solution",
    excerpt: "Leadership, technology, and strategy work best when they are connected.",
    category: "Business growth",
    readTime: "5 min",
    slug: "growth-more-than-one-solution",
  },
  {
    id: "10",
    title: "Building Companies That Help Companies Grow",
    excerpt: "The founding idea behind the TQL Family and what it means for business owners.",
    category: "Entrepreneurship",
    readTime: "5 min",
    slug: "building-companies-that-help",
  },
];

export const downloads: DownloadableResource[] = [
  {
    id: "d1",
    title: "TQL Family Overview PDF",
    description: "A summary of the TQL Family of Companies and how each company serves business owners.",
    category: "Business growth",
    format: "PDF",
    placeholder: true,
  },
  {
    id: "d2",
    title: "Business Growth Readiness Checklist",
    description: "A practical checklist for evaluating your business growth priorities.",
    category: "Business growth",
    format: "PDF",
    placeholder: true,
  },
  {
    id: "d3",
    title: "AI Readiness Checklist",
    description: "Questions to help you assess whether your business is ready for practical AI integration.",
    category: "Software and AI",
    format: "PDF",
    placeholder: true,
  },
  {
    id: "d4",
    title: "Acquisition Readiness Guide",
    description: "An overview of preparation steps for buying or selling a business.",
    category: "Acquisitions",
    format: "PDF",
    placeholder: true,
  },
  {
    id: "d5",
    title: "Leadership Clarity Worksheet",
    description: "A worksheet for clarifying leadership priorities and team direction.",
    category: "Leadership",
    format: "PDF",
    placeholder: true,
  },
  {
    id: "d6",
    title: "Equipment Buyer Interest Form",
    description: "Express interest in future TQL Equipment Sales launch updates.",
    category: "Equipment and vehicles",
    format: "PDF",
    placeholder: true,
  },
  {
    id: "d7",
    title: "Business Systems Audit",
    description: "A framework for reviewing your current business systems and technology gaps.",
    category: "Business systems",
    format: "PDF",
    placeholder: true,
  },
  {
    id: "d8",
    title: "TQL Company Directory",
    description: "A quick reference guide to all current and future TQL companies.",
    category: "Business growth",
    format: "PDF",
    placeholder: true,
  },
];
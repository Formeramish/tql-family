export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export const faqs: FAQ[] = [
  {
    id: "what-is-tql",
    question: "What is the TQL Family?",
    answer:
      "The TQL Family is a growing group of companies built to help business owners lead, modernize, transition, and grow. It includes TQL Business Solutions, TQL Software Solutions, TQL Acquisition Solutions, and the future planned TQL Equipment Sales.",
    category: "general",
  },
  {
    id: "which-company",
    question: "Which TQL company should I contact?",
    answer:
      "For leadership and coaching, contact TQL Business Solutions. For websites, software, and AI, contact TQL Software Solutions. For buying or selling a business, contact TQL Acquisition Solutions. For future equipment interest, visit the TQL Equipment Sales page or contact us through the interest list.",
    category: "general",
  },
  {
    id: "equipment-status",
    question: "Is TQL Equipment Sales currently operating?",
    answer:
      "No. TQL Equipment Sales is a future planned company and is not yet publicly launched. You can join the interest list to receive launch updates.",
    category: "equipment",
  },
  {
    id: "acquisition-services",
    question: "Does TQL Acquisition Solutions provide legal or brokerage services?",
    answer:
      "TQL Acquisition Solutions provides strategic acquisition support and business transition guidance. It does not provide legal, tax, accounting, investment, securities, or licensed brokerage services unless later confirmed by qualified credentials.",
    category: "acquisition",
  },
  {
    id: "contact-general",
    question: "How do I contact the TQL Family?",
    answer:
      "You can reach the TQL Family at hello@tqlfamily.com or through the contact form on this website. Our office is located at 65 Mill St, Fawn Grove, PA 17321.",
    category: "contact",
  },
  {
    id: "ecosystem",
    question: "How do the TQL companies work together?",
    answer:
      "Each TQL company serves a different part of the business journey — leadership, technology, acquisition, and future equipment needs — while sharing a common mission of helping businesses grow with clarity and practical support.",
    category: "general",
  },
];
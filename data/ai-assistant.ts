export const assistantConfig = {
  name: "TQL Family Assistant",
  greeting:
    "Hello! I'm the TQL Family Assistant. I can help you understand our companies, find the right fit for your needs, and guide you to the right contact.",
  placeholder: "Ask about TQL companies, services, or how to connect...",
  humanHandoffMessage:
    "For personalized support, please use our contact form or email hello@tqlfamily.com. A team member will follow up with you.",
};

export const suggestedPrompts = [
  "What is the TQL Family?",
  "Which TQL company should I contact?",
  "I need business coaching.",
  "I need a website or AI system.",
  "I want to buy or sell a business.",
  "Tell me about TQL Equipment Sales.",
  "I want to buy construction equipment.",
  "How do I contact TQL?",
];

export interface AIResponse {
  keywords: string[];
  response: string;
  routeTo?: string;
  routeLabel?: string;
  routeExternal?: string;
}

export const aiResponses: AIResponse[] = [
  {
    keywords: ["what is tql", "tql family", "who is tql", "about tql"],
    response:
      "The TQL Family is a growing group of companies built to help business owners lead, modernize, transition, and grow. It includes TQL Business Solutions (leadership & coaching), TQL Software Solutions (technology & AI), TQL Acquisition Solutions (buying & selling businesses), and the future planned TQL Equipment Sales.",
    routeTo: "/about",
    routeLabel: "Learn More About TQL",
  },
  {
    keywords: ["which company", "who should i contact", "not sure", "help me choose"],
    response:
      "I'd be happy to help you find the right fit:\n\n• Leadership, coaching, or team growth → TQL Business Solutions\n• Websites, software, or AI → TQL Software Solutions\n• Buying or selling a business → TQL Acquisition Solutions\n• Equipment or vehicles (future) → TQL Equipment Sales interest list\n\nWhich area matches your need?",
  },
  {
    keywords: ["coaching", "leadership", "management", "team", "growth", "strategy", "planning", "accountability"],
    response:
      "For leadership development, business coaching, team management, and strategic planning, TQL Business Solutions is the right fit. They help business owners and organizations grow with clarity and practical support.",
    routeTo: "/business-solutions",
    routeLabel: "Explore TQL Business Solutions",
    routeExternal: "https://tqlbusiness.com",
  },
  {
    keywords: ["website", "software", "ai", "crm", "erp", "voip", "automation", "server", "app", "dashboard", "technology", "hardware"],
    response:
      "For websites, custom software, AI integration, CRM, ERP, VOIP, automation, and business technology, TQL Software Solutions can help your business modernize with practical, well-built systems.",
    routeTo: "/software-solutions",
    routeLabel: "Explore TQL Software Solutions",
    routeExternal: "https://tqlsoftware.com",
  },
  {
    keywords: ["buy business", "sell business", "acquisition", "valuation", "due diligence", "succession", "transition", "merger"],
    response:
      "For buying, selling, valuing, or transitioning a business, TQL Acquisition Solutions provides strategic acquisition support and transition guidance. Note: TQL does not provide legal, tax, or licensed brokerage services.",
    routeTo: "/acquisition-solutions",
    routeLabel: "Explore TQL Acquisition Solutions",
    routeExternal: "https://tqlacquisition.com",
  },
  {
    keywords: ["equipment", "construction", "truck", "trailer", "machinery", "vehicle", "fleet", "skid steer", "excavator", "loader"],
    response:
      "TQL Equipment Sales is a future planned company — not yet publicly launched. It is planned to help contractors and business owners buy and sell construction equipment, work trucks, trailers, and commercial vehicles. You can join the interest list for launch updates.",
    routeTo: "/equipment-sales",
    routeLabel: "Join Equipment Interest List",
  },
  {
    keywords: ["contact", "email", "phone", "reach", "talk to", "get in touch"],
    response:
      "You can reach the TQL Family at hello@tqlfamily.com or through our contact form. Our office is at 65 Mill St, Fawn Grove, PA 17321.",
    routeTo: "/contact",
    routeLabel: "Go to Contact Page",
  },
  {
    keywords: ["equipment interest", "notify", "launch", "coming soon", "interest list"],
    response:
      "TQL Equipment Sales is coming soon. Join the interest list on our Equipment Sales page or contact page to receive future launch updates. Current inquiries are for planning and interest only.",
    routeTo: "/contact",
    routeLabel: "Join Interest List",
  },
];

export const defaultAIResponse =
  "I'm here to help you navigate the TQL Family. You can ask about our companies, services, or how to get in touch. Try one of the suggested prompts below, or tell me what you're looking for.";
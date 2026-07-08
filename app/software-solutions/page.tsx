import type { Metadata } from "next";
import { CompanyPageTemplate } from "@/components/sections/CompanyPageTemplate";
import { StructuredData } from "@/components/seo/StructuredData";
import { buildMetadata } from "@/lib/seo";
import { pageSEO } from "@/data/seo";
import { getCompanyBySlug } from "@/data/companies";

export const metadata: Metadata = buildMetadata(pageSEO.software);

const company = getCompanyBySlug("software-solutions")!;

const services = [
  { title: "Website Development", description: "Professional, responsive websites that represent your brand and convert visitors into customers." },
  { title: "Custom Software", description: "Tailored software solutions built around your workflows, not the other way around." },
  { title: "Practical AI Integration", description: "AI tools and systems integrated thoughtfully into your business operations for real productivity gains." },
  { title: "AI-Enabled Servers", description: "Hardware and server infrastructure designed to support AI workloads and modern business applications." },
  { title: "CRM, ERP & VOIP Systems", description: "Customer relationship management, enterprise resource planning, and communication systems that connect your business." },
  { title: "Accounting Integrations", description: "Connecting your financial systems with the rest of your business technology for accurate, timely reporting." },
  { title: "Business Automation", description: "Automating repetitive tasks and workflows so your team can focus on high-value work." },
  { title: "Technology Consulting", description: "Strategic guidance on technology planning, system selection, and digital transformation roadmaps." },
];

export default function SoftwareSolutionsPage() {
  return (
    <>
      <StructuredData breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Our Companies", path: "/companies" },
        { name: "TQL Software Solutions", path: "/software-solutions" },
      ]} />
      <CompanyPageTemplate
        company={company}
        heroSubheadline="Helping businesses modernize through websites, software, AI integration, hardware, servers, CRM, ERP, accounting integration, VOIP, apps, dashboards, and automation."
        services={services}
        connectionText="TQL Software Solutions is the technology pillar of the TQL Family. Strong leadership from TQL Business Solutions and clear transition planning from TQL Acquisition Solutions both depend on modern, reliable technology — and Software Solutions provides the systems that make growth scalable and sustainable."
      />
    </>
  );
}
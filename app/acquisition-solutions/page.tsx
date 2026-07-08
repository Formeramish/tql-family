import type { Metadata } from "next";
import { CompanyPageTemplate } from "@/components/sections/CompanyPageTemplate";
import { StructuredData } from "@/components/seo/StructuredData";
import { buildMetadata } from "@/lib/seo";
import { pageSEO } from "@/data/seo";
import { getCompanyBySlug } from "@/data/companies";

export const metadata: Metadata = buildMetadata(pageSEO.acquisition);

const company = getCompanyBySlug("acquisition-solutions")!;

const services = [
  { title: "Buy-Side Acquisition Support", description: "Guidance for entrepreneurs and buyers evaluating, structuring, and executing business acquisitions." },
  { title: "Sell-Side Transition Support", description: "Preparing business owners to sell with organized documentation, clear positioning, and transition planning." },
  { title: "Business Valuation Guidance", description: "Helping owners understand what their business may be worth and what factors influence valuation." },
  { title: "Due Diligence Preparation", description: "Organizing financial, operational, and legal documentation to support thorough due diligence processes." },
  { title: "Acquisition Strategy", description: "Developing clear acquisition strategies aligned with your business goals, risk tolerance, and growth vision." },
  { title: "Succession Planning", description: "Planning for leadership and ownership transitions within family businesses and closely held companies." },
  { title: "Transition Planning", description: "Structured transition plans that protect business continuity, employees, customers, and owner interests." },
];

export default function AcquisitionSolutionsPage() {
  return (
    <>
      <StructuredData breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Our Companies", path: "/companies" },
        { name: "TQL Acquisition Solutions", path: "/acquisition-solutions" },
      ]} />
      <CompanyPageTemplate
        company={company}
        heroSubheadline="Helping entrepreneurs and business owners buy, sell, evaluate, prepare, and transition businesses with clarity, strategy, and care."
        services={services}
        connectionText="TQL Acquisition Solutions is the transition pillar of the TQL Family. Business transitions require strong leadership (TQL Business Solutions) and often depend on modern technology systems (TQL Software Solutions) — Acquisition Solutions ties these elements together with strategic guidance for one of the most significant decisions a business owner can make."
      />
    </>
  );
}
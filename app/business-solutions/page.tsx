import type { Metadata } from "next";
import { CompanyPageTemplate } from "@/components/sections/CompanyPageTemplate";
import { StructuredData } from "@/components/seo/StructuredData";
import { buildMetadata } from "@/lib/seo";
import { pageSEO } from "@/data/seo";
import { getCompanyBySlug } from "@/data/companies";

export const metadata: Metadata = buildMetadata(pageSEO.business);

const company = getCompanyBySlug("business-solutions")!;

const services = [
  { title: "Business Coaching", description: "One-on-one and team coaching to help owners and leaders grow with clarity, accountability, and purpose." },
  { title: "Business Success Coaching", description: "Structured coaching programs focused on achieving measurable business outcomes and sustainable growth." },
  { title: "Leadership Development", description: "Building leadership skills at every level — from front-line managers to business owners and executives." },
  { title: "Strategic Planning", description: "Clear, actionable strategic plans that align teams, priorities, and resources with long-term business goals." },
  { title: "Team Management Solutions", description: "Systems and practices for building accountable, high-performing teams that deliver consistent results." },
  { title: "Operational Improvement", description: "Practical approaches to streamlining operations, reducing waste, and improving day-to-day efficiency." },
  { title: "Culture & Accountability", description: "Creating workplace cultures where people take ownership, communicate honestly, and pursue excellence together." },
];

export default function BusinessSolutionsPage() {
  return (
    <>
      <StructuredData breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Our Companies", path: "/companies" },
        { name: "TQL Business Solutions", path: "/business-solutions" },
      ]} />
      <CompanyPageTemplate
        company={company}
        heroSubheadline="Helping business owners and organizations grow through leadership, strategy, business coaching, team development, management systems, and operational clarity."
        services={services}
        connectionText="TQL Business Solutions is the leadership and coaching pillar of the TQL Family. When business owners need to lead better, grow their teams, or gain strategic clarity, Business Solutions provides the human-centered foundation that supports every other area of business growth — including technology modernization and business transitions."
      />
    </>
  );
}
import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/HeroSection";
import { CompanyCard } from "@/components/sections/CompanyCard";
import { CTASection } from "@/components/sections/CTASection";
import { StructuredData } from "@/components/seo/StructuredData";
import { buildMetadata } from "@/lib/seo";
import { pageSEO } from "@/data/seo";
import { companies } from "@/data/companies";

export const metadata: Metadata = buildMetadata(pageSEO.companies);

export default function CompaniesPage() {
  return (
    <>
      <StructuredData breadcrumbs={[{ name: "Home", path: "/" }, { name: "Our Companies", path: "/companies" }]} />

      <HeroSection
        eyebrow="The TQL Ecosystem"
        headline="Our Companies"
        subheadline="A connected family of companies serving leadership, technology, acquisition, and future equipment needs — each built to help businesses grow."
        primaryCta={{ label: "Contact TQL", href: "/contact" }}
        showGraphic={true}
        compact
      />

      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8">
            {companies.map((company, i) => (
              <CompanyCard key={company.id} company={company} variant="detailed" index={i} />
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Not Sure Which Company Fits?"
        description="Use our AI assistant or contact form, and we'll help you connect with the right TQL company."
        primaryCta={{ label: "Contact TQL", href: "/contact" }}
        secondaryCta={{ label: "Learn About TQL", href: "/about" }}
      />
    </>
  );
}
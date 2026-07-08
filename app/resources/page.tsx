import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/HeroSection";
import { ArticleCard, DownloadCard } from "@/components/sections/ResourceCard";
import { CTASection } from "@/components/sections/CTASection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StructuredData } from "@/components/seo/StructuredData";
import { buildMetadata } from "@/lib/seo";
import { pageSEO } from "@/data/seo";
import { articles, downloads, resourceCategories } from "@/data/resources";

export const metadata: Metadata = buildMetadata(pageSEO.resources);

export default function ResourcesPage() {
  return (
    <>
      <StructuredData breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Resources", path: "/resources" },
      ]} />

      <HeroSection
        eyebrow="Knowledge Center"
        headline="Resources"
        subheadline="Articles, guides, and tools to help business owners navigate leadership, technology, acquisitions, equipment, and growth."
        primaryCta={{ label: "Contact TQL", href: "/contact" }}
        showGraphic={false}
        compact
      />

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 justify-center">
            {resourceCategories.map((cat) => (
              <span key={cat} className="text-xs px-3 py-1.5 rounded-full border border-card-border text-muted">
                {cat}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Articles"
            title="Insights & Guides"
            subtitle="Sample articles connecting leadership, technology, acquisitions, and business growth. Full articles coming soon."
          />
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article, i) => (
              <ArticleCard key={article.id} article={article} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-soft-blue/30 dark:bg-navy/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Downloads"
            title="Downloadable Resources"
            subtitle="Placeholder resources until final PDFs are uploaded and published."
          />
          <div className="mt-12 grid sm:grid-cols-2 gap-4 max-w-4xl mx-auto">
            {downloads.map((resource, i) => (
              <DownloadCard key={resource.id} resource={resource} index={i} />
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Need Personalized Guidance?"
        description="Our AI assistant and contact team can help you find the right TQL company for your specific needs."
        primaryCta={{ label: "Contact TQL", href: "/contact" }}
        secondaryCta={{ label: "Our Companies", href: "/companies" }}
      />
    </>
  );
}
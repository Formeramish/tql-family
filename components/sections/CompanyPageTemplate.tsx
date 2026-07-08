import { ExternalLink } from "lucide-react";
import { HeroSection } from "./HeroSection";
import { CTASection } from "./CTASection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import type { Company } from "@/data/companies";

interface ServiceSection {
  title: string;
  description: string;
}

interface CompanyPageTemplateProps {
  company: Company;
  heroSubheadline: string;
  services: ServiceSection[];
  connectionText: string;
}

export function CompanyPageTemplate({
  company,
  heroSubheadline,
  services,
  connectionText,
}: CompanyPageTemplateProps) {
  const isComingSoon = company.status === "coming-soon";

  return (
    <>
      <HeroSection
        eyebrow={isComingSoon ? "Future Planned Company" : "TQL Family Company"}
        headline={company.name}
        subheadline={heroSubheadline}
        primaryCta={
          isComingSoon
            ? { label: "Join Interest List", href: "/contact" }
            : { label: company.cta, href: company.websiteUrl, external: true }
        }
        secondaryCta={{ label: "View All Companies", href: "/companies" }}
        showGraphic={false}
        compact
      />

      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <SectionHeading
                align="left"
                title={`What ${company.name} Does`}
                subtitle={company.longDescription}
              />

              <div className="mt-12 grid sm:grid-cols-2 gap-6">
                {services.map((service) => (
                  <div
                    key={service.title}
                    className="p-5 rounded-xl border border-card-border bg-card"
                  >
                    <h3 className="font-semibold text-foreground mb-2">{service.title}</h3>
                    <p className="text-sm text-muted leading-relaxed">{service.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <div className="rounded-2xl border border-card-border bg-card p-6">
                <h3 className="font-semibold text-foreground mb-4">
                  {isComingSoon ? "Who It Will Help" : "Who It Helps"}
                </h3>
                <ul className="space-y-2">
                  {company.whoItHelps.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-muted">
                      <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: company.accentColor }} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {!isComingSoon && (
                <div className="rounded-2xl p-6 text-white" style={{ backgroundColor: company.accentColor }}>
                  <h3 className="font-semibold mb-2">Visit the Full Website</h3>
                  <p className="text-sm text-white/80 mb-4">
                    Explore services, resources, and contact options on the dedicated {company.shortName} site.
                  </p>
                  <Button href={company.websiteUrl} external variant="outline" className="border-white/30 text-white hover:bg-white/10 w-full">
                    {company.cta}
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                </div>
              )}

              {company.complianceNote && (
                <p className="text-xs text-muted leading-relaxed p-4 rounded-lg bg-navy/5 dark:bg-white/5">
                  {company.complianceNote}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-soft-blue/30 dark:bg-navy/20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionHeading
            title="How It Connects to the TQL Family"
            subtitle={connectionText}
          />
        </div>
      </section>

      <CTASection
        title={isComingSoon ? "Stay Updated on TQL Equipment Sales" : `Ready to Connect With ${company.shortName}?`}
        description={
          isComingSoon
            ? "Join the interest list to receive launch updates for this future planned company."
            : `Visit ${company.name} or contact the TQL Family to get started.`
        }
        primaryCta={
          isComingSoon
            ? { label: "Join Interest List", href: "/contact" }
            : { label: company.cta, href: company.websiteUrl, external: true }
        }
        secondaryCta={{ label: "Contact TQL Family", href: "/contact" }}
      />
    </>
  );
}
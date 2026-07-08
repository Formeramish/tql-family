import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/HeroSection";
import { ContactForm } from "@/components/sections/ContactForm";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { StructuredData } from "@/components/seo/StructuredData";
import { buildMetadata } from "@/lib/seo";
import { pageSEO } from "@/data/seo";
import { contact } from "@/data/contact";
import { companies } from "@/data/companies";
import { faqs } from "@/data/faqs";
import { Mail, MapPin, ExternalLink } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = buildMetadata(pageSEO.contact);

export default function ContactPage() {
  return (
    <>
      <StructuredData breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Contact", path: "/contact" },
      ]} includeLocalBusiness />

      <HeroSection
        eyebrow="Get In Touch"
        headline="Connect With the TQL Family"
        subheadline="Whether you need business coaching, technology solutions, acquisition support, or want to join the future equipment interest list — we're here to help you find the right path forward."
        showGraphic={false}
        compact
      />

      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="space-y-8">
              <div>
                <h2 className="font-display text-xl font-bold text-foreground mb-4">TQL Family Office</h2>
                <address className="not-italic space-y-3 text-muted">
                  <p className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-tql-gold shrink-0 mt-0.5" />
                    <span>
                      {contact.office.street}<br />
                      {contact.office.city}, {contact.office.state} {contact.office.zip}
                    </span>
                  </p>
                  <p className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-tql-gold shrink-0" />
                    <a href={`mailto:${contact.email}`} className="hover:text-tql-gold transition-colors">
                      {contact.email}
                    </a>
                  </p>
                </address>
                <p className="mt-4 text-xs text-muted">{contact.launchNote}</p>
              </div>

              <div>
                <h3 className="font-semibold text-foreground mb-3">TQL Companies</h3>
                <ul className="space-y-2">
                  {companies.map((company) => (
                    <li key={company.id}>
                      <Link
                        href={company.internalPath}
                        className="text-sm text-muted hover:text-tql-gold transition-colors flex items-center gap-2"
                      >
                        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: company.accentColor }} />
                        {company.name}
                        {company.status === "coming-soon" && (
                          <span className="text-xs text-equipment-bronze">(Coming Soon)</span>
                        )}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-foreground mb-3">External Websites</h3>
                <ul className="space-y-2">
                  {companies.filter((c) => c.status === "active").map((company) => (
                    <li key={company.id}>
                      <a
                        href={company.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-muted hover:text-tql-gold transition-colors flex items-center gap-1"
                      >
                        {company.websiteUrl.replace("https://", "")}
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-2">
              <div className="rounded-2xl border border-card-border bg-card p-6 lg:p-8">
                <h2 className="font-display text-xl font-bold text-foreground mb-6">Send Us a Message</h2>
                <ContactForm showEquipmentNote />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-soft-blue/30 dark:bg-navy/20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-foreground text-center mb-8">Frequently Asked Questions</h2>
          <FAQAccordion items={faqs} />
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl overflow-hidden border border-card-border aspect-video">
            <iframe
              title="TQL Family Office Location"
              src={contact.mapEmbedUrl}
              className="w-full h-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </>
  );
}
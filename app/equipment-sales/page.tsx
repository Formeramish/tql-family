import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/HeroSection";
import { CTASection } from "@/components/sections/CTASection";
import { ContactForm } from "@/components/sections/ContactForm";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { StructuredData } from "@/components/seo/StructuredData";
import { buildMetadata } from "@/lib/seo";
import { pageSEO } from "@/data/seo";
import { Truck, HardHat, Wrench, Package } from "lucide-react";

export const metadata: Metadata = buildMetadata(pageSEO.equipment);

const plannedFocus = [
  "Construction equipment",
  "Skid steers",
  "Excavators",
  "Loaders",
  "Work trucks",
  "Commercial vehicles",
  "Trailers",
  "Fleet vehicles",
  "Business-use equipment",
  "Machinery",
  "Equipment listings",
  "Equipment sourcing",
  "Selling used equipment",
  "Helping buyers find reliable equipment",
];

export default function EquipmentSalesPage() {
  return (
    <>
      <StructuredData breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "TQL Equipment Sales", path: "/equipment-sales" },
      ]} />

      <HeroSection
        eyebrow="Future Planned Company"
        headline="TQL Equipment Sales Is Coming Soon"
        subheadline="A future TQL company planned to help contractors, business owners, and equipment buyers buy and sell construction equipment, work vehicles, trailers, machinery, and commercial-use equipment with confidence."
        primaryCta={{ label: "Join the Interest List", href: "#interest-form" }}
        secondaryCta={{ label: "Contact TQL", href: "/contact" }}
        showGraphic={false}
        compact
      />

      <section className="py-12">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <Badge variant="coming-soon" className="mb-4">Not Yet Publicly Launched</Badge>
          <p className="text-muted leading-relaxed">
            TQL Equipment Sales is a future planned company within the TQL Family. It is not currently operating,
            does not have inventory, and is not offering buying or selling services at this time. All references to
            services on this page describe planned future focus areas.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Built for People Who Build"
            subtitle="Contractors, builders, operators, farmers, landscapers, tradesmen, and business owners who depend on reliable equipment to do their work."
          />
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: HardHat, title: "Contractors & Builders", desc: "Equipment that supports construction, renovation, and trades work." },
              { icon: Truck, title: "Fleet Operators", desc: "Work trucks, commercial vehicles, and fleet assets for business operations." },
              { icon: Wrench, title: "Equipment Sellers", desc: "A future platform for listing and selling used business equipment." },
              { icon: Package, title: "Equipment Buyers", desc: "Sourcing reliable equipment and vehicles for business needs." },
            ].map((item) => (
              <div key={item.title} className="p-6 rounded-2xl border border-equipment-bronze/20 bg-equipment-bronze/5">
                <item.icon className="w-8 h-8 text-equipment-bronze mb-4" />
                <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-soft-blue/30 dark:bg-navy/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Future Buying and Selling Support"
            subtitle="The planned goal is to create a trusted place where businesses can buy and sell useful equipment and vehicles — with transparency, practical support, and a focus on business owners who depend on their tools every day."
          />
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {plannedFocus.map((item) => (
              <div key={item} className="flex items-center gap-3 p-3 rounded-lg bg-card border border-card-border">
                <span className="w-2 h-2 rounded-full bg-equipment-bronze shrink-0" />
                <span className="text-sm text-muted">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionHeading
            title="Why Equipment Fits the TQL Family"
            subtitle="Leadership, technology, acquisitions, and equipment all connect to one bigger mission: helping businesses operate, grow, and move forward. A contractor who leads well, uses modern systems, and has the right equipment is better positioned for every opportunity — including buying, selling, or transitioning their business when the time is right."
          />
        </div>
      </section>

      <section id="interest-form" className="py-16 lg:py-24 bg-soft-blue/30 dark:bg-navy/20">
        <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Join the Interest List"
            subtitle="Notify me when TQL Equipment Sales launches. Current inquiries are for future interest and planning only."
          />
          <div className="mt-8">
            <ContactForm
              defaultCompany="TQL Equipment Sales Interest List"
              showEquipmentNote
            />
          </div>
        </div>
      </section>

      <CTASection
        title="Stay Connected With TQL"
        description="Join the interest list or contact the TQL Family about future equipment opportunities."
        primaryCta={{ label: "Contact TQL", href: "/contact" }}
        secondaryCta={{ label: "Explore TQL Companies", href: "/companies" }}
      />
    </>
  );
}
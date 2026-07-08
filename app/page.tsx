import { HeroSection } from "@/components/sections/HeroSection";
import { CompanyCard } from "@/components/sections/CompanyCard";
import { IdeaBehindTQL } from "@/components/sections/IdeaBehindTQL";
import { FutureCompanySection } from "@/components/sections/FutureCompanySection";
import { CTASection } from "@/components/sections/CTASection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { companies } from "@/data/companies";
import { brand } from "@/data/brand";

export default function HomePage() {
  return (
    <>
      <HeroSection
        eyebrow="TQL Family of Companies"
        headline="A Growing Family of Companies Built to Help Businesses Lead, Modernize, Transition, and Grow"
        subheadline="The TQL Family brings together business coaching, software solutions, AI integration, acquisition support, and future equipment sales to help entrepreneurs and business owners move forward with clarity and confidence."
        primaryCta={{ label: "Explore Our Companies", href: "/companies" }}
        secondaryCta={{ label: "Connect With TQL", href: "/contact" }}
        tertiaryCta={{ label: "See What We Are Building", href: "/about" }}
      />

      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Who We Are"
            title="What Is the TQL Family?"
            subtitle="TQL is a growing company family designed to serve business owners at different stages of growth — from leadership and coaching to technology modernization, business transitions, and future equipment needs."
          />
          <div className="mt-12 max-w-3xl mx-auto text-center">
            <p className="text-muted leading-relaxed">
              The TQL Family is not just a collection of separate businesses. It is a connected ecosystem built to help
              entrepreneurs, business owners, operators, and growing organizations answer the questions that matter most —
              and move forward with practical direction.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-soft-blue/30 dark:bg-navy/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Ecosystem"
            title="Our Companies"
            subtitle="Each TQL company serves a distinct part of the business journey, united by a shared commitment to growth."
          />
          <div className="mt-16 grid md:grid-cols-2 gap-6 lg:gap-8">
            {companies.map((company, i) => (
              <CompanyCard key={company.id} company={company} index={i} />
            ))}
          </div>
        </div>
      </section>

      <IdeaBehindTQL />

      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <SectionHeading
              align="left"
              eyebrow="Our Audience"
              title="Built for Entrepreneurs"
              subtitle="The TQL Family is designed for people who build, lead, and grow real businesses."
            />
            <div className="space-y-4 text-muted leading-relaxed">
              <p>
                Whether you are a business owner seeking leadership clarity, a growing company ready to modernize
                your technology, an entrepreneur preparing to buy or sell, or a contractor planning for future equipment
                needs — TQL is being built to serve you.
              </p>
              <p>
                We focus on entrepreneurs, operators, managers, family-owned businesses, contractors, service companies,
                manufacturers, startups, and organizations that want practical support — not empty promises.
              </p>
              <p className="text-sm italic text-tql-gold">{brand.taglines[4]}</p>
            </div>
          </div>
        </div>
      </section>

      <FutureCompanySection />

      <CTASection
        title="Ready to Explore the TQL Family?"
        description="Discover which TQL company fits your needs, or connect with us to start the conversation."
        primaryCta={{ label: "Explore Our Companies", href: "/companies" }}
        secondaryCta={{ label: "Connect With TQL", href: "/contact" }}
      />
    </>
  );
}
import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/HeroSection";
import { CTASection } from "@/components/sections/CTASection";
import { StructuredData } from "@/components/seo/StructuredData";
import { buildMetadata } from "@/lib/seo";
import { pageSEO } from "@/data/seo";

export const metadata: Metadata = buildMetadata(pageSEO.about);

export default function AboutPage() {
  return (
    <>
      <StructuredData breadcrumbs={[{ name: "Home", path: "/" }, { name: "About TQL", path: "/about" }]} />

      <HeroSection
        eyebrow="Our Story"
        headline="About the TQL Family"
        subheadline="A growing family of companies built to help business owners turn questions into leadership, logic, and opportunity."
        primaryCta={{ label: "Explore Our Companies", href: "/companies" }}
        secondaryCta={{ label: "Our Vision & Values", href: "/vision-values" }}
        showGraphic={false}
        compact
      />

      <article className="py-16 lg:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-lg dark:prose-invert">
          <section className="mb-12">
            <h2 className="font-display text-2xl font-bold text-foreground mb-4">Why TQL Exists</h2>
            <p className="text-muted leading-relaxed mb-4">
              Every business owner faces questions. Some arrive quietly in the early morning before the workday begins.
              Others surface during a difficult conversation with a team member, a supplier, or a customer. Some questions
              are about leadership — how to lead with clarity when the path forward is uncertain. Others are about growth —
              how to scale without losing the quality and culture that made the business worth building in the first place.
            </p>
            <p className="text-muted leading-relaxed mb-4">
              Technology raises its own set of questions. How do you modernize systems that have served your business for
              years but no longer keep pace with what customers expect? How do you integrate artificial intelligence in ways
              that are practical, ethical, and genuinely useful — rather than trendy and distracting? How do you build
              websites, software, and business systems that actually support the work your people do every day?
            </p>
            <p className="text-muted leading-relaxed mb-4">
              Then there are the questions about transition. Should you buy another business to accelerate growth? Is it time
              to sell the company you have spent years building? How do you prepare for succession when the next generation
              is not yet ready — or when no clear successor exists? What is your business actually worth, and how do you
              find out without making costly mistakes?
            </p>
            <p className="text-muted leading-relaxed">
              And finally, there are the practical questions about tools and equipment. Do you have the right vehicles,
              machinery, and equipment to do the job safely and efficiently? When is it time to upgrade, and how do you find
              reliable equipment without overpaying or buying something that will cost more in repairs than it saves in productivity?
            </p>
            <p className="text-muted leading-relaxed mt-4 font-medium text-foreground">
              The TQL Family exists to help turn those questions into clear direction.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="font-display text-2xl font-bold text-foreground mb-4">A Growing Company Family</h2>
            <p className="text-muted leading-relaxed mb-4">
              TQL is being built as a connected group of companies — not isolated businesses operating in separate silos.
              Each company within the family serves a different part of the business journey, and together they form an
              ecosystem designed to support business owners across multiple dimensions of growth.
            </p>
            <p className="text-muted leading-relaxed mb-4">
              <strong className="text-foreground">TQL Business Solutions</strong> helps owners and organizations lead
              their businesses with greater clarity, stronger teams, and more intentional strategy. When the question is
              about leadership, culture, accountability, or operational direction, Business Solutions provides the coaching,
              planning, and management support that helps businesses grow from the inside out.
            </p>
            <p className="text-muted leading-relaxed mb-4">
              <strong className="text-foreground">TQL Software Solutions</strong> helps businesses modernize through
              technology. Websites, custom software, AI integration, CRM and ERP systems, VOIP, accounting integrations,
              dashboards, automation, and hardware infrastructure — when the question is about technology, Software
              Solutions provides practical, well-built answers.
            </p>
            <p className="text-muted leading-relaxed mb-4">
              <strong className="text-foreground">TQL Acquisition Solutions</strong> helps entrepreneurs and business
              owners navigate the complex world of buying, selling, and transitioning businesses. Valuation guidance,
              due diligence preparation, succession planning, and acquisition strategy — when the question is about
              transition, Acquisition Solutions provides strategic support and careful guidance.
            </p>
            <p className="text-muted leading-relaxed mb-4">
              And <strong className="text-foreground">TQL Equipment Sales</strong>, a future planned company, is being
              developed to help contractors, builders, and business owners buy and sell the equipment and vehicles they
              need to do their work. When the question is about tools, machinery, and fleet assets, Equipment Sales will
              provide a trusted marketplace — though it is important to note that this company is not yet publicly launched.
            </p>
            <p className="text-muted leading-relaxed">
              Each company serves a distinct purpose: lead the business, modernize the business, buy or sell or transition
              the business, and equip the business for the work ahead. Together, they represent a vision of integrated
              business support that respects the complexity of real entrepreneurship.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="font-display text-2xl font-bold text-foreground mb-4">Practical Business Focus</h2>
            <p className="text-muted leading-relaxed mb-4">
              TQL is not built for abstract corporate theory or glossy consulting presentations that never translate into
              action. It is built for real businesses with real challenges — the small business owner who wears twelve hats
              and still finds time to think about the future; the family-owned company navigating generational transition;
              the contractor who needs better systems but does not have time to become a technology expert; the service
              company that has outgrown its processes but has not yet outgrown its commitment to quality.
            </p>
            <p className="text-muted leading-relaxed mb-4">
              We focus on entrepreneurs who are willing to work hard, make honest assessments, and invest in improvement.
              We focus on managers who want their teams to succeed. We focus on growing organizations that need partners
              who understand both the opportunity and the weight of responsibility that comes with building something meaningful.
            </p>
            <p className="text-muted leading-relaxed">
              Whether you run a startup finding its footing, a manufacturer refining its operations, a contractor scaling
              your crew, or a professional services firm strengthening your client relationships — TQL is being built to
              meet you where you are and help you move forward with practical, grounded support.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="font-display text-2xl font-bold text-foreground mb-4">Built for the Future</h2>
            <p className="text-muted leading-relaxed mb-4">
              Business is changing quickly. Artificial intelligence is reshaping how companies operate, communicate, and
              compete. Software and automation are no longer luxuries for large corporations — they are necessities for
              businesses of every size. Leadership expectations are evolving as younger generations enter the workforce
              with different values and communication styles. Acquisition activity continues to create opportunities for
              buyers and sellers who are prepared. Equipment and vehicle needs shift as industries adapt to new regulations,
              technologies, and market conditions.
            </p>
            <p className="text-muted leading-relaxed mb-4">
              In this environment, business owners do not need more noise. They need clarity. They need partners who
              understand both the time-tested principles of good business and the emerging tools that can make those
              principles more achievable. They need support that is wise without being overwhelming, innovative without
              being reckless, and practical without being simplistic.
            </p>
            <p className="text-muted leading-relaxed">
              TQL is being built to help business owners adapt with wisdom instead of confusion. We believe the future
              belongs to businesses that combine strong leadership, modern technology, thoughtful transition planning,
              and the right tools for the work — and we are building a family of companies to support exactly that combination.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-foreground mb-4">The TQL Promise</h2>
            <p className="text-muted leading-relaxed mb-4">
              TQL is committed to serving businesses with integrity, practical solutions, professional standards, and
              long-term thinking. We do not promise outcomes we cannot deliver. We do not claim credentials we have not
              earned. We do not present future services as if they are already available.
            </p>
            <p className="text-muted leading-relaxed mb-4">
              What we do promise is a genuine commitment to helping business owners find direction. We promise to build
              companies that earn trust through consistent, quality work. We promise to think beyond the immediate
              transaction and consider the long-term health of the businesses we serve.
            </p>
            <p className="text-muted leading-relaxed">
              The TQL Family is still growing. New capabilities will be added. New companies may join the family. New
              partnerships and opportunities will emerge. But the direction is clear: build companies that help other
              companies grow — with integrity, practicality, and a vision for the future that business owners can believe in.
            </p>
          </section>
        </div>
      </article>

      <CTASection
        title="Discover the TQL Ecosystem"
        description="Explore our companies and find the right fit for your business needs."
        primaryCta={{ label: "Our Companies", href: "/companies" }}
        secondaryCta={{ label: "Contact Us", href: "/contact" }}
      />
    </>
  );
}
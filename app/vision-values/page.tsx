import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/HeroSection";
import { CTASection } from "@/components/sections/CTASection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StructuredData } from "@/components/seo/StructuredData";
import { buildMetadata } from "@/lib/seo";
import { pageSEO } from "@/data/seo";
import { visionMission, coreValues } from "@/data/vision-values";
import {
  Shield, Compass, Lightbulb, Wrench, Star, Heart, Handshake,
  TrendingUp, DoorOpen, Clock,
} from "lucide-react";

export const metadata: Metadata = buildMetadata(pageSEO.vision);

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  shield: Shield,
  compass: Compass,
  lightbulb: Lightbulb,
  wrench: Wrench,
  star: Star,
  heart: Heart,
  handshake: Handshake,
  "trending-up": TrendingUp,
  "door-open": DoorOpen,
  clock: Clock,
};

export default function VisionValuesPage() {
  return (
    <>
      <StructuredData breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Vision & Values", path: "/vision-values" },
      ]} />

      <HeroSection
        eyebrow="What Guides Us"
        headline="Vision & Values"
        subheadline="The principles and long-term direction that shape every company in the TQL Family."
        primaryCta={{ label: "About TQL", href: "/about" }}
        showGraphic={false}
        compact
      />

      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            <div className="p-8 rounded-2xl border border-tql-gold/30 bg-tql-gold/5">
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Vision</h2>
              <p className="text-muted leading-relaxed text-lg">{visionMission.vision}</p>
            </div>
            <div className="p-8 rounded-2xl border border-card-border bg-card">
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Mission</h2>
              <p className="text-muted leading-relaxed text-lg">{visionMission.mission}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-soft-blue/30 dark:bg-navy/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="What We Stand For"
            title="Core Values"
            subtitle="These values guide how we build companies, serve clients, and plan for the future."
          />
          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreValues.map((value) => {
              const Icon = iconMap[value.icon] || Star;
              return (
                <div key={value.title} className="p-6 rounded-2xl border border-card-border bg-card">
                  <div className="w-10 h-10 rounded-lg bg-tql-gold/15 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-tql-gold" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-foreground mb-2">{value.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection
        title="Join Us on the Journey"
        description="The TQL Family is growing with purpose. Explore our companies or connect with us to learn more."
        primaryCta={{ label: "Our Companies", href: "/companies" }}
        secondaryCta={{ label: "Contact TQL", href: "/contact" }}
      />
    </>
  );
}
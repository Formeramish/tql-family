"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { EcosystemGraphic } from "./EcosystemGraphic";

interface HeroSectionProps {
  eyebrow?: string;
  headline: string;
  subheadline: string;
  primaryCta?: { label: string; href: string; external?: boolean };
  secondaryCta?: { label: string; href: string; external?: boolean };
  tertiaryCta?: { label: string; href: string; external?: boolean };
  showGraphic?: boolean;
  compact?: boolean;
}

export function HeroSection({
  eyebrow,
  headline,
  subheadline,
  primaryCta,
  secondaryCta,
  tertiaryCta,
  showGraphic = true,
  compact = false,
}: HeroSectionProps) {
  return (
    <section className={`relative overflow-hidden gradient-hero ${compact ? "pt-28 pb-16" : "pt-32 pb-24 lg:pt-40 lg:pb-32"}`}>
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 bg-tql-gold/20 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-software-teal/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`grid ${showGraphic ? "lg:grid-cols-2" : ""} gap-12 items-center`}>
          <div>
            {eyebrow && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-tql-gold/15 border border-tql-gold/30 text-tql-gold text-sm font-medium mb-6"
              >
                <Sparkles className="w-4 h-4" />
                {eyebrow}
              </motion.div>
            )}

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-display text-3xl sm:text-4xl lg:text-5xl xl:text-[3.25rem] font-bold text-white leading-tight tracking-tight"
            >
              {headline}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-6 text-lg text-white/80 leading-relaxed max-w-xl"
            >
              {subheadline}
            </motion.p>

            {(primaryCta || secondaryCta || tertiaryCta) && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="mt-8 flex flex-wrap gap-4"
              >
                {primaryCta && (
                  <Button href={primaryCta.href} external={primaryCta.external} variant="gold" size="lg">
                    {primaryCta.label}
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                )}
                {secondaryCta && (
                  <Button href={secondaryCta.href} external={secondaryCta.external} variant="outline" size="lg" className="border-white/30 text-white hover:border-tql-gold hover:text-tql-gold">
                    {secondaryCta.label}
                  </Button>
                )}
                {tertiaryCta && (
                  <Button href={tertiaryCta.href} external={tertiaryCta.external} variant="ghost" size="lg" className="text-white/70 hover:text-tql-gold">
                    {tertiaryCta.label}
                  </Button>
                )}
              </motion.div>
            )}
          </div>

          {showGraphic && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="hidden lg:block"
            >
              <EcosystemGraphic />
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
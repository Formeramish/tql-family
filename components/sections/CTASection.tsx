"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";

interface CTASectionProps {
  title: string;
  description: string;
  primaryCta: { label: string; href: string; external?: boolean };
  secondaryCta?: { label: string; href: string; external?: boolean };
}

export function CTASection({ title, description, primaryCta, secondaryCta }: CTASectionProps) {
  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative rounded-3xl gradient-hero px-8 py-16 lg:px-16 lg:py-20 text-center overflow-hidden"
        >
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 right-0 w-64 h-64 bg-tql-gold rounded-full blur-3xl" />
          </div>
          <div className="relative">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">{title}</h2>
            <p className="text-white/80 text-lg max-w-2xl mx-auto mb-8">{description}</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button href={primaryCta.href} external={primaryCta.external} variant="gold" size="lg">{primaryCta.label}</Button>
              {secondaryCta && (
                <Button href={secondaryCta.href} external={secondaryCta.external} variant="outline" size="lg" className="border-white/30 text-white hover:border-tql-gold hover:text-tql-gold">
                  {secondaryCta.label}
                </Button>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
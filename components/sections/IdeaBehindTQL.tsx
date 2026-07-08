"use client";

import { motion } from "framer-motion";
import { ideaBehindTql } from "@/data/companies";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function IdeaBehindTQL() {
  return (
    <section className="py-20 lg:py-28 bg-soft-blue/50 dark:bg-navy/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Origin"
          title="The Idea Behind TQL"
          subtitle="TQL was built around turning business questions into practical answers."
        />

        <div className="mt-16 grid md:grid-cols-2 gap-6">
          {ideaBehindTql.map((item, i) => (
            <motion.div
              key={item.question}
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex items-start gap-4 p-6 rounded-2xl bg-card border border-card-border"
            >
              <div
                className="w-1 self-stretch rounded-full shrink-0"
                style={{ backgroundColor: item.color }}
              />
              <div>
                <p className="text-sm text-muted mb-1">{item.question}</p>
                <p className="font-display text-lg font-semibold text-foreground">{item.answer}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
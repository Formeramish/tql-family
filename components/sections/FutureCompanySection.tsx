"use client";

import { motion } from "framer-motion";
import { Truck, HardHat, Wrench } from "lucide-react";
import { getCompanyBySlug } from "@/data/companies";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

const equipment = getCompanyBySlug("equipment-sales");

const focusAreas = [
  "Construction equipment",
  "Work trucks & commercial vehicles",
  "Trailers & fleet vehicles",
  "Machinery & business-use equipment",
];

export function FutureCompanySection() {
  if (!equipment) return null;

  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Badge variant="coming-soon" className="mb-4">Future Planned Company</Badge>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Where We Are Headed
            </h2>
            <p className="text-lg text-muted leading-relaxed mb-6">
              {equipment.name} is a future planned TQL company focused on helping contractors, business owners,
              and equipment buyers buy and sell construction equipment, work vehicles, trailers, and commercial-use equipment.
            </p>
            <p className="text-sm text-muted mb-8">
              This company is not yet publicly launched. Current inquiries are for future interest and launch updates only.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button href="/equipment-sales" variant="outline" className="border-equipment-bronze/40 text-equipment-bronze hover:border-equipment-bronze">
                Learn About Equipment Sales
              </Button>
              <Button href="/contact" variant="gold">Join Interest List</Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative"
          >
            <div className="rounded-2xl border border-equipment-bronze/30 bg-equipment-bronze/5 p-8">
              <div className="flex gap-4 mb-6">
                {[Truck, HardHat, Wrench].map((Icon, i) => (
                  <div key={i} className="w-12 h-12 rounded-xl bg-equipment-bronze/15 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-equipment-bronze" />
                  </div>
                ))}
              </div>
              <h3 className="font-semibold text-foreground mb-4">Planned Focus Areas</h3>
              <ul className="space-y-3">
                {focusAreas.map((area) => (
                  <li key={area} className="flex items-center gap-3 text-muted">
                    <span className="w-2 h-2 rounded-full bg-equipment-bronze shrink-0" />
                    {area}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
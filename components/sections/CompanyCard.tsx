"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import type { Company } from "@/data/companies";
import { cn } from "@/lib/utils";

interface CompanyCardProps {
  company: Company;
  variant?: "default" | "detailed";
  index?: number;
}

export function CompanyCard({ company, variant = "default", index = 0 }: CompanyCardProps) {
  const isComingSoon = company.status === "coming-soon";

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={cn(
        "group relative rounded-2xl border border-card-border bg-card p-6 lg:p-8 transition-all duration-300 hover:shadow-lg hover:border-transparent",
        "hover:ring-2 hover:ring-offset-2 dark:hover:ring-offset-deep-ink"
      )}
      style={{ ["--hover-ring" as string]: company.accentColor }}
    >
      <div
        className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl"
        style={{ backgroundColor: company.accentColor }}
      />

      <div className="flex items-start justify-between gap-4 mb-4">
        <div>
          <h3 className="font-display text-xl font-bold text-foreground">{company.name}</h3>
          {isComingSoon && <Badge variant="coming-soon" className="mt-2">Coming Soon</Badge>}
        </div>
        <div
          className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
          style={{ backgroundColor: `${company.accentColor}20` }}
        >
          <span className="text-sm font-bold" style={{ color: company.accentColor }}>
            {company.shortName.charAt(0)}
          </span>
        </div>
      </div>

      <p className="text-sm font-medium mb-2" style={{ color: company.accentColor }}>
        {company.focus.split(",")[0]}
      </p>

      <p className="text-muted text-sm leading-relaxed mb-4">
        {variant === "detailed" ? company.longDescription : company.description}
      </p>

      {variant === "detailed" && (
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted mb-2">
            {isComingSoon ? "Who it will help" : "Who it helps"}
          </p>
          <ul className="flex flex-wrap gap-2">
            {company.whoItHelps.slice(0, 4).map((item) => (
              <li key={item} className="text-xs px-2 py-1 rounded-md bg-navy/5 dark:bg-white/5 text-muted">
                {item}
              </li>
            ))}
            {company.whoItHelps.length > 4 && (
              <li className="text-xs px-2 py-1 text-muted">+{company.whoItHelps.length - 4} more</li>
            )}
          </ul>
        </div>
      )}

      <div className="flex flex-wrap gap-3 mt-auto">
        <Button
          href={company.internalPath}
          variant="outline"
          size="sm"
          className="group-hover:border-current"
          style={{ borderColor: `${company.accentColor}40`, color: company.accentColor }}
        >
          Learn More
          <ArrowRight className="w-3.5 h-3.5" />
        </Button>
        {!isComingSoon ? (
          <Button href={company.websiteUrl} external variant="ghost" size="sm">
            {company.cta}
            <ExternalLink className="w-3.5 h-3.5" />
          </Button>
        ) : (
          <Link href="/contact" className="text-sm font-medium text-equipment-bronze hover:underline">
            Join Interest List
          </Link>
        )}
      </div>
    </motion.article>
  );
}
"use client";

import { motion } from "framer-motion";
import { Clock, Download, FileText } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import type { ResourceArticle, DownloadableResource } from "@/data/resources";

export function ArticleCard({ article, index = 0 }: { article: ResourceArticle; index?: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group rounded-2xl border border-card-border bg-card p-6 hover:shadow-md transition-shadow"
    >
      <Badge variant="gold" className="mb-3">{article.category}</Badge>
      <h3 className="font-display text-lg font-semibold text-foreground group-hover:text-tql-gold transition-colors mb-2">
        {article.title}
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-4">{article.excerpt}</p>
      <div className="flex items-center gap-2 text-xs text-muted">
        <Clock className="w-3.5 h-3.5" />
        {article.readTime} read
        <span className="ml-2 px-2 py-0.5 rounded bg-navy/5 text-muted">Placeholder</span>
      </div>
    </motion.article>
  );
}

export function DownloadCard({ resource, index = 0 }: { resource: DownloadableResource; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="flex items-start gap-4 rounded-2xl border border-card-border bg-card p-5"
    >
      <div className="w-10 h-10 rounded-lg bg-tql-gold/15 flex items-center justify-center shrink-0">
        <FileText className="w-5 h-5 text-tql-gold" />
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-foreground text-sm">{resource.title}</h3>
        <p className="text-xs text-muted mt-1">{resource.description}</p>
        <div className="flex items-center gap-2 mt-2">
          <Badge variant="default">{resource.format}</Badge>
          {resource.placeholder && (
            <span className="text-xs text-muted flex items-center gap-1">
              <Download className="w-3 h-3" /> Coming soon
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
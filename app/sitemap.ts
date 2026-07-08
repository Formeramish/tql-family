import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/companies",
    "/business-solutions",
    "/software-solutions",
    "/acquisition-solutions",
    "/equipment-sales",
    "/vision-values",
    "/resources",
    "/contact",
  ];

  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
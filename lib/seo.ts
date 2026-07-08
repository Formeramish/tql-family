import type { Metadata } from "next";
import { defaultSEO, siteUrl, type PageSEO } from "@/data/seo";
import { brand } from "@/data/brand";

export function buildMetadata(page?: PageSEO): Metadata {
  const title = page?.title ?? defaultSEO.title;
  const description = page?.description ?? defaultSEO.description;
  const path = page?.path ?? "/";
  const keywords = page?.keywords ?? defaultSEO.keywords;
  const url = `${siteUrl}${path}`;

  return {
    title,
    description,
    keywords,
    authors: [{ name: brand.legalName }],
    creator: brand.legalName,
    publisher: brand.legalName,
    metadataBase: new URL(siteUrl),
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: brand.name,
      type: "website",
      locale: "en_US",
      images: [{ url: defaultSEO.ogImage, width: 1200, height: 630, alt: brand.name }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [defaultSEO.ogImage],
      creator: defaultSEO.twitterHandle,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true },
    },
  };
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: brand.legalName,
    alternateName: brand.name,
    url: siteUrl,
    logo: `${siteUrl}/logo/tql-family-icon.svg`,
    description: defaultSEO.description,
    email: "hello@tqlfamily.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "65 Mill St",
      addressLocality: "Fawn Grove",
      addressRegion: "PA",
      postalCode: "17321",
      addressCountry: "US",
    },
    sameAs: [
      "https://tqlbusiness.com",
      "https://tqlsoftware.com",
      "https://tqlacquisition.com",
    ],
    subOrganization: [
      { "@type": "Organization", name: "TQL Business Solutions", url: "https://tqlbusiness.com" },
      { "@type": "Organization", name: "TQL Software Solutions", url: "https://tqlsoftware.com" },
      { "@type": "Organization", name: "TQL Acquisition Solutions", url: "https://tqlacquisition.com" },
    ],
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: brand.name,
    url: siteUrl,
    description: defaultSEO.description,
    publisher: { "@type": "Organization", name: brand.legalName },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  };
}

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: brand.legalName,
    image: `${siteUrl}/logo/tql-family-icon.svg`,
    url: siteUrl,
    email: "hello@tqlfamily.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "65 Mill St",
      addressLocality: "Fawn Grove",
      addressRegion: "PA",
      postalCode: "17321",
      addressCountry: "US",
    },
  };
}
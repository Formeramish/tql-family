import { organizationSchema, websiteSchema, breadcrumbSchema, localBusinessSchema } from "@/lib/seo";

interface StructuredDataProps {
  breadcrumbs?: { name: string; path: string }[];
  includeLocalBusiness?: boolean;
}

export function StructuredData({ breadcrumbs, includeLocalBusiness = false }: StructuredDataProps) {
  const schemas = [
    organizationSchema(),
    websiteSchema(),
    ...(breadcrumbs ? [breadcrumbSchema(breadcrumbs)] : []),
    ...(includeLocalBusiness ? [localBusinessSchema()] : []),
  ];

  return (
    <>
      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}
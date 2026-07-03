import { getSiteUrl } from "@/lib/env";
import { SITE_DESCRIPTION, SITE_TITLE } from "@/lib/metadata";

export function DocsJsonLd() {
  const siteUrl = getSiteUrl();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: siteUrl,
    publisher: {
      "@type": "Organization",
      name: "Buxmate",
      url: "https://buxmate.com",
      logo: `${siteUrl}/logo/logo.png`,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

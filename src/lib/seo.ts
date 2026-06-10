import { siteConfig } from "@/data/site";
import { es } from "@/i18n/messages/es";

export function getJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        name: siteConfig.name,
        jobTitle: es.brand.title,
        url: siteConfig.url,
        email: siteConfig.email,
        address: {
          "@type": "PostalAddress",
          addressCountry: "UY",
        },
        sameAs: [siteConfig.github, siteConfig.linkedin],
      },
      {
        "@type": "WebSite",
        name: siteConfig.logo,
        url: siteConfig.url,
        description: es.meta.description,
      },
      {
        "@type": "ProfessionalService",
        name: siteConfig.logo,
        url: siteConfig.url,
        description: es.meta.description,
        areaServed: ["Uruguay", "Europe"],
        serviceType: [
          "SaaS Development",
          "Enterprise Software",
          "Automation",
          "AI Integration",
        ],
      },
    ],
  };
}

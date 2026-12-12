import { company, services, SITE_URL, whatsappHref } from "@/lib/site-config";

export function LocalBusinessJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#entreprise`,
    name: company.name,
    legalName: company.legalName,
    description: company.shortDescription,
    url: SITE_URL,
    logo: `${SITE_URL}/apple-icon.png`,
    image: `${SITE_URL}/images/og.jpg`,
    email: company.email,
    telephone: company.phones.map((p) => p.tel),
    address: {
      "@type": "PostalAddress",
      addressLocality: company.city,
      addressCountry: company.countryCode,
    },
    areaServed: { "@type": "Country", name: company.country },
    priceRange: "$$",
    sameAs: [whatsappHref()],
    contactPoint: company.phones.map((p) => ({
      "@type": "ContactPoint",
      telephone: p.tel,
      contactType: "customer service",
      availableLanguage: ["Arabic", "French"],
      areaServed: company.countryCode,
    })),
    employee: {
      "@type": "Person",
      name: company.manager,
      alternateName: company.managerLatin,
      jobTitle: company.managerTitle,
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.title,
          description: s.short,
          url: `${SITE_URL}/services/${s.slug}`,
        },
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
      }}
    />
  );
}

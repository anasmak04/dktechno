import { brand, GEO, MAP_LINK_URL, SITE_URL, whatsappHref } from "@/lib/site-config";
import { getDictionary, localePath, type Locale } from "@/lib/i18n";

export function LocalBusinessJsonLd({ locale }: { locale: Locale }) {
  const { company: info, services, meta } = getDictionary(locale);
  const company = { ...brand, ...info };
  const pageUrl = (path: string) => `${SITE_URL}${localePath(locale, path)}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#entreprise`,
    name: company.name,
    legalName: company.legalName,
    description: company.shortDescription,
    url: pageUrl("/"),
    inLanguage: meta.htmlLang,
    logo: `${SITE_URL}/apple-icon.png`,
    image: `${SITE_URL}/images/og.jpg`,
    email: company.email,
    telephone: company.phones.map((p) => p.tel),
    address: {
      "@type": "PostalAddress",
      addressLocality: company.city,
      addressCountry: company.countryCode,
    },
    geo: { "@type": "GeoCoordinates", latitude: GEO.lat, longitude: GEO.lng },
    hasMap: MAP_LINK_URL,
    areaServed: { "@type": "Country", name: company.country },
    priceRange: "$$",
    sameAs: company.whatsapps.map((w) => whatsappHref(undefined, w.number)),
    contactPoint: company.phones.map((p) => ({
      "@type": "ContactPoint",
      telephone: p.tel,
      contactType: "customer service",
      availableLanguage: ["Arabic", "French", "English"],
      areaServed: company.countryCode,
    })),
    employee: {
      "@type": "Person",
      name: company.manager,
      ...(company.manager !== company.managerLatin && { alternateName: company.managerLatin }),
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
          url: pageUrl(`/services/${s.slug}`),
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

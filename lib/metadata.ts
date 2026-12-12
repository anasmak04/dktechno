import type { Metadata } from "next";
import { brand, SITE_URL } from "@/lib/site-config";
import { getDictionary, getService, localePath, locales, type Locale } from "@/lib/i18n";

/** hreflang : chaque langue + x-default (arabe, langue par défaut). */
export function languageAlternates(path: string) {
  return {
    ...Object.fromEntries(
      locales.map((l) => [getDictionary(l).meta.htmlLang, localePath(l, path)]),
    ),
    "x-default": path,
  };
}

/** Métadonnées communes à toutes les pages d'une langue (layout racine). */
export function layoutMetadata(locale: Locale): Metadata {
  const { seo, meta } = getDictionary(locale);
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: seo.title, template: `%s | ${brand.name}` },
    description: seo.description,
    keywords: seo.keywords,
    applicationName: brand.name,
    openGraph: {
      type: "website",
      locale: meta.ogLocale,
      alternateLocale: locales.filter((l) => l !== locale).map((l) => getDictionary(l).meta.ogLocale),
      url: localePath(locale, "/"),
      siteName: brand.name,
      title: seo.title,
      description: seo.description,
      images: [{ url: brand.ogImage, width: 1200, height: 630, alt: brand.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
      images: [brand.ogImage],
    },
    formatDetection: { telephone: true },
  };
}

export function homeMetadata(locale: Locale): Metadata {
  return {
    alternates: { canonical: localePath(locale, "/"), languages: languageAlternates("/") },
  };
}

export function serviceMetadata(locale: Locale, slug: string): Metadata {
  const service = getService(locale, slug);
  if (!service) return {};
  const { seo, meta } = getDictionary(locale);
  const path = `/services/${service.slug}`;
  const title = `${service.title} ${seo.serviceTitleSuffix}`;
  return {
    title,
    description: `${service.short} ${seo.serviceDescriptionSuffix}`,
    alternates: { canonical: localePath(locale, path), languages: languageAlternates(path) },
    openGraph: {
      type: "website",
      locale: meta.ogLocale,
      siteName: brand.name,
      title: `${title} | ${brand.name}`,
      description: service.short,
      url: localePath(locale, path),
      images: [{ url: service.image, width: 1200, height: 900, alt: service.title }],
    },
  };
}

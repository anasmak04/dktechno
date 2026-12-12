import type { MetadataRoute } from "next";
import { SITE_URL, serviceSlugs } from "@/lib/site-config";
import { getDictionary, localePath, locales } from "@/lib/i18n";

// Requis pour l'export statique (output: "export").
export const dynamic = "force-static";

// Même forme d'URL que les pages (trailingSlash activé en export statique).
const trailing = process.env.STATIC_EXPORT === "true";
const url = (path: string) => `${SITE_URL}${path}${trailing && !path.endsWith("/") ? "/" : ""}`;

function entry(path: string, priority: number): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    locales.map((l) => [getDictionary(l).meta.htmlLang, url(localePath(l, path))]),
  );
  return locales.map((l) => ({
    url: url(localePath(l, path)),
    changeFrequency: "monthly" as const,
    priority,
    alternates: { languages },
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...entry("/", 1),
    ...serviceSlugs.flatMap((slug) => entry(`/services/${slug}`, 0.8)),
  ];
}

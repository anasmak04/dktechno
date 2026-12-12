/**
 * Langues du site.
 * - ar (par défaut) : servi à la racine  → /, /services/…
 * - fr, en          : servis sous préfixe → /fr/, /en/services/…
 */
export const locales = ["ar", "fr", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "ar";

/** Langues servies sous un préfixe (toutes sauf la langue par défaut). */
export const prefixedLocales = locales.filter((l) => l !== defaultLocale);

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Libellés du sélecteur de langue (toujours dans leur propre langue). */
export const localeNames: Record<Locale, { label: string; short: string; flag: string }> = {
  ar: { label: "العربية", short: "ع", flag: "/images/morocco-flag.png" },
  fr: { label: "Français", short: "FR", flag: "/images/france-flag.png" },
  en: { label: "English", short: "EN", flag: "/images/english-flag.png" },
};

/**
 * Chemin localisé.
 * localePath("fr", "/")           → "/fr"
 * localePath("fr", "/#services")  → "/fr/#services"
 * localePath("ar", "/services/x") → "/services/x"
 */
export function localePath(locale: Locale, path = "/") {
  if (locale === defaultLocale) return path;
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}

/** Retire le préfixe de langue d'un chemin : "/fr/services/x/" → "/services/x/". */
export function stripLocale(pathname: string) {
  const first = pathname.split("/")[1] ?? "";
  if (first !== defaultLocale && isLocale(first)) {
    return pathname.slice(first.length + 1) || "/";
  }
  return pathname || "/";
}

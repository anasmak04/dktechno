/**
 * DK Technologies — configuration partagée par toutes les langues.
 *
 * Les textes traduits (arabe, français, anglais) sont dans lib/i18n/{ar,fr,en}.ts.
 * Ici : uniquement ce qui ne dépend pas de la langue (numéros, email, URL…).
 */

/**
 * Numéros WhatsApp (format international, sans "+" ni espaces).
 * qr : QR code qui ouvre directement la discussion (https://wa.me/<numéro>).
 * Pour changer un numéro, régénérer aussi son QR code dans /public/images/qr/.
 */
export const WHATSAPP_NUMBERS = [
  { number: "212662328269", display: "+212 6 62 32 82 69", qr: "/images/qr/whatsapp-1.svg" },
  { number: "212623637307", display: "+212 6 23 63 73 07", qr: "/images/qr/whatsapp-2.svg" },
] as const;

/** Numéro WhatsApp principal (bouton flottant, boutons "Devis"). */
export const WHATSAPP_NUMBER = WHATSAPP_NUMBERS[0].number;

/**
 * URL publique du site (SEO, sitemap, Open Graph).
 * Ordre : variable NEXT_PUBLIC_SITE_URL → URL Vercel automatique → domaine par défaut.
 * TODO: quand le domaine définitif est prêt, définir NEXT_PUBLIC_SITE_URL.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://www.dktechnologies.ma");

/** Coordonnées GPS de l'entreprise (35°41'05.7"N 5°50'28.7"W). */
export const GEO = { lat: 35.6849061, lng: -5.8412969 } as const;

/** Carte Google Maps intégrée (section Contact), centrée sur l'entreprise. */
export const MAP_EMBED_URL = `https://maps.google.com/maps?q=${GEO.lat},${GEO.lng}&z=16&output=embed`;

/** Lien pour ouvrir l'emplacement / l'itinéraire dans Google Maps. */
export const MAP_LINK_URL = `https://www.google.com/maps/search/?api=1&query=${GEO.lat},${GEO.lng}`;

/** Indicatif pays proposé par défaut dans le champ téléphone du formulaire. */
export const DEFAULT_DIAL_CODE = "+212";

/** Données de l'entreprise identiques dans toutes les langues. */
export const brand = {
  name: "DK Technologies",
  legalName: "DK TECHNOLOGIES",
  managerLatin: "Mohammed Doukkali",
  countryCode: "MA",
  email: "dktechnologiesw@gmail.com",
  phones: [
    { display: "+212 6 62 32 82 69", tel: "+212662328269" },
    { display: "+212 6 23 63 73 07", tel: "+212623637307" },
  ],
  whatsapp: WHATSAPP_NUMBER,
  whatsapps: WHATSAPP_NUMBERS,
  ogImage: "/images/og.jpg",
} as const;

/** Préfixe un chemin de /public avec le basePath (nécessaire pour next/image sur GitHub Pages). */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;

export const telHref = (tel: string) => `tel:${tel}`;
export const mailHref = `mailto:${brand.email}`;

/** Construit un lien wa.me avec un message pré-rempli. */
export function whatsappHref(message?: string, number: string = WHATSAPP_NUMBER) {
  const base = `https://wa.me/${number}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** Slugs des pages services (identiques dans toutes les langues). */
export const serviceSlugs = [
  "electricite",
  "plomberie",
  "cameras-surveillance",
  "climatisation",
  "piscine",
  "reseau-informatique",
  "energie-solaire",
  "domotique",
] as const;

import { ar } from "./ar";
import { en } from "./en";
import { fr } from "./fr";
import type { Locale } from "./config";
import type { Dictionary } from "./types";

export * from "./config";
export type { Dictionary, Service, ServiceIconName } from "./types";

const dictionaries: Record<Locale, Dictionary> = { ar, fr, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export function getService(locale: Locale, slug: string) {
  return dictionaries[locale].services.find((s) => s.slug === slug);
}

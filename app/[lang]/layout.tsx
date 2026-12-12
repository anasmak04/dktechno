import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/layout/SiteShell";
import { isLocale, prefixedLocales } from "@/lib/i18n";
import { layoutMetadata } from "@/lib/metadata";
import "../globals.css";

// Français (/fr) et anglais (/en). L'arabe est servi à la racine par app/(ar).
export const dynamicParams = false;

export function generateStaticParams() {
  return prefixedLocales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  return isLocale(lang) ? layoutMetadata(lang) : {};
}

export const viewport: Viewport = { themeColor: "#2F6FBF" };

export default async function LocaleLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <SiteShell locale={lang}>{children}</SiteShell>;
}

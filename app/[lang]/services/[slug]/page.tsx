import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServicePage } from "@/components/pages/ServicePage";
import { isLocale } from "@/lib/i18n";
import { serviceMetadata } from "@/lib/metadata";
import { serviceSlugs } from "@/lib/site-config";

export const dynamicParams = false;

export function generateStaticParams() {
  return serviceSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/services/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  return isLocale(lang) ? serviceMetadata(lang, slug) : {};
}

export default async function Page({ params }: PageProps<"/[lang]/services/[slug]">) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  return <ServicePage locale={lang} slug={slug} />;
}

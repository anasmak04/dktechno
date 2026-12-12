import type { Metadata } from "next";
import { ServicePage } from "@/components/pages/ServicePage";
import { serviceMetadata } from "@/lib/metadata";
import { serviceSlugs } from "@/lib/site-config";

// Seules les 7 pages de services existent (requis aussi pour l'export statique).
export const dynamicParams = false;

export function generateStaticParams() {
  return serviceSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return serviceMetadata("ar", slug);
}

export default async function Page({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  return <ServicePage locale="ar" slug={slug} />;
}

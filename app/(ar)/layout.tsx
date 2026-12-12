import type { Metadata, Viewport } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { layoutMetadata } from "@/lib/metadata";
import "../globals.css";

// Arabe : langue par défaut, servie à la racine du site (/).
export const metadata: Metadata = layoutMetadata("ar");

export const viewport: Viewport = { themeColor: "#2F6FBF" };

export default function ArabicLayout({ children }: LayoutProps<"/">) {
  return <SiteShell locale="ar">{children}</SiteShell>;
}

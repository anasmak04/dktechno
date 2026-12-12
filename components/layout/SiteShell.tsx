import type { ReactNode } from "react";
import { Tajawal } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { LocalBusinessJsonLd } from "@/components/layout/LocalBusinessJsonLd";
import { getDictionary, type Locale } from "@/lib/i18n";

// Tajawal couvre l'arabe et le latin : une seule police pour les 3 langues.
export const tajawal = Tajawal({
  variable: "--font-tajawal",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "700", "800"],
  display: "swap",
});

/** <html> + en-tête / pied de page, partagé par les layouts racine de chaque langue. */
export function SiteShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  const { meta, ui } = getDictionary(locale);
  return (
    <html lang={meta.htmlLang} dir={meta.dir} className={`${tajawal.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans text-ink">
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-brand-blue focus:shadow-lg"
        >
          {ui.skipToContent}
        </a>
        <LocalBusinessJsonLd locale={locale} />
        <Header locale={locale} />
        <main id="contenu" className="flex-1">
          {children}
        </main>
        <Footer locale={locale} />
        <WhatsAppFloat locale={locale} />
      </body>
    </html>
  );
}

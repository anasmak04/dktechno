import type { Metadata } from "next";
import Link from "next/link";
import { tajawal } from "@/components/layout/SiteShell";
import { Logo } from "@/components/ui/Logo";
import { buttonStyles } from "@/components/ui/button-styles";
import { getDictionary, localePath, locales, localeNames } from "@/lib/i18n";
import "./globals.css";

// 404 pour les URL qui ne correspondent à aucune route (plusieurs layouts racine : un par langue).
export const metadata: Metadata = {
  title: "404 | DK Technologies",
};

export default function GlobalNotFound() {
  const ar = getDictionary("ar").ui;
  return (
    <html lang="ar" dir="rtl" className={`${tajawal.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col items-center justify-center bg-brand-gray px-4 py-16 text-center font-sans text-ink">
        <Logo size="lg" />
        <p className="mt-10 text-7xl font-extrabold text-brand-blue">404</p>
        <h1 className="mt-4 text-2xl font-bold text-brand-deep">{ar.notFoundTitle}</h1>
        <p className="mt-3 max-w-md text-muted">{ar.notFoundText}</p>
        <ul className="mt-8 flex flex-wrap justify-center gap-3">
          {locales.map((l) => (
            <li key={l} lang={l} dir={getDictionary(l).meta.dir}>
              <Link href={localePath(l, "/")} hrefLang={l} className={buttonStyles.primary}>
                {getDictionary(l).ui.backHome}
                <span className="sr-only"> ({localeNames[l].label})</span>
              </Link>
            </li>
          ))}
        </ul>
      </body>
    </html>
  );
}

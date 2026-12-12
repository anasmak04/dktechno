import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { Logo } from "@/components/ui/Logo";
import { brand, mailHref, telHref, whatsappHref } from "@/lib/site-config";
import { getDictionary, localePath, type Locale } from "@/lib/i18n";

/** Année de build (définie dans next.config.ts) : compatible avec l'export statique. */
const year = process.env.NEXT_PUBLIC_BUILD_YEAR;

export function Footer({ locale }: { locale: Locale }) {
  const { company: info, footer, navLinks, services, ui } = getDictionary(locale);
  const company = { ...brand, ...info };
  return (
    <footer className="bg-brand-deep text-white">
      <div className="h-1.5 bg-linear-to-r from-brand-blue via-brand-light to-brand-orange" />
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="space-y-4">
          <Link href={localePath(locale, "/")} aria-label={company.name} className="inline-block rounded-lg">
            <Logo variant="white" />
          </Link>
          <p className="text-sm leading-relaxed text-blue-100">{footer.description}</p>
        </div>

        <nav aria-label={footer.linksTitle}>
          <h2 className="mb-4 text-base font-semibold">{footer.linksTitle}</h2>
          <ul className="space-y-2 text-sm text-blue-100">
            {navLinks.map((l) => (
              <li key={l.hash}>
                <Link href={localePath(locale, `/${l.hash}`)} className="hover:text-white hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={footer.servicesTitle}>
          <h2 className="mb-4 text-base font-semibold">{footer.servicesTitle}</h2>
          <ul className="space-y-2 text-sm text-blue-100">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={localePath(locale, `/services/${s.slug}`)} className="hover:text-white hover:underline">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="mb-4 text-base font-semibold">{footer.contactTitle}</h2>
          <ul className="space-y-3 text-sm text-blue-100">
            {company.phones.map((p) => (
              <li key={p.tel}>
                <a
                  href={telHref(p.tel)}
                  className="inline-flex items-center gap-2 hover:text-white"
                >
                  <Phone className="size-4 shrink-0 text-brand-orange" aria-hidden="true" />
                  <span dir="ltr">{p.display}</span>
                </a>
              </li>
            ))}
            <li>
              <a
                href={mailHref}
                className="inline-flex items-center gap-2 break-all hover:text-white"
              >
                <Mail className="size-4 shrink-0 text-brand-orange" aria-hidden="true" />
                <span dir="ltr">{company.email}</span>{" "}
                <span className="text-blue-200">(Gmail)</span>
              </a>
            </li>
            {company.whatsapps.map((w) => (
              <li key={w.number}>
                <a
                  href={whatsappHref(undefined, w.number)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white"
                >
                  <WhatsAppIcon className="size-4 shrink-0 text-brand-orange" />
                  {ui.whatsapp} · <span dir="ltr">{w.display}</span>
                </a>
              </li>
            ))}
            <li className="inline-flex items-center gap-2">
              <MapPin className="size-4 shrink-0 text-brand-orange" aria-hidden="true" />
              {company.location}
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-4 py-5 text-center text-sm text-blue-100 sm:px-6 lg:px-8">
          © {year} {company.name}. {footer.rights}
        </p>
      </div>
    </footer>
  );
}

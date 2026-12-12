import Link from "next/link";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { Icon } from "@/components/ui/Icon";
import { LogoMark } from "@/components/ui/Logo";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { buttonStyles } from "@/components/ui/button-styles";
import { brand as company, mailHref, telHref, whatsappHref } from "@/lib/site-config";
import { getDictionary, localePath, type Locale } from "@/lib/i18n";

export function Hero({ locale }: { locale: Locale }) {
  const { hero, services, ui, whatsapp } = getDictionary(locale);
  return (
    <section
      id="accueil"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-brand-blue text-white"
    >
      <LogoMark className="pointer-events-none absolute -end-24 bottom-0 -z-10 hidden size-[32rem] opacity-[0.07] lg:block" />

      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
        <div className="text-center lg:col-span-7 lg:text-start">
          <Reveal>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium ring-1 ring-white/20">
              <span className="size-2 rounded-full bg-brand-orange" aria-hidden="true" />
              {hero.eyebrow}
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1
              id="hero-title"
              className="text-3xl leading-snug font-extrabold sm:text-5xl sm:leading-tight lg:text-6xl"
            >
              {hero.title}
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-blue-50 sm:mt-6 sm:text-xl lg:mx-0">
              {hero.subtitle}
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <Link href={localePath(locale, "/#contact")} className={buttonStyles.red}>
                {ui.quote}
                <ArrowRight className="size-5 rtl:rotate-180" aria-hidden="true" />
              </Link>
              <a
                href={whatsappHref(whatsapp.default)}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonStyles.whatsapp}
              >
                <WhatsAppIcon className="size-5" />
                {ui.whatsapp}
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <ul className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-3 sm:mt-8 lg:justify-start">
              {hero.badges.map((b) => (
                <li key={b.label} className="inline-flex items-center gap-2 text-sm font-medium">
                  <span className="grid size-8 place-items-center rounded-full bg-white/15">
                    <Icon name={b.icon} className="size-4" />
                  </span>
                  {b.label}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.2} className="lg:col-span-5">
          <div className="rounded-3xl bg-white p-5 text-ink shadow-2xl shadow-brand-deep/40 sm:p-8">
            <p className="text-lg font-bold text-brand-deep">{ui.callUs}</p>
            <div className="mt-4 space-y-3">
              {company.phones.map((p) => (
                <a
                  key={p.tel}
                  href={telHref(p.tel)}
                  className="group flex items-center gap-3 rounded-2xl border border-gray-100 bg-brand-gray p-3 transition-colors hover:border-brand-blue sm:gap-4 sm:p-4"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand-blue text-white transition-colors group-hover:bg-brand-red sm:size-11">
                    <Phone className="size-5" aria-hidden="true" />
                  </span>
                  <span
                    dir="ltr"
                    className="text-lg font-bold tracking-wide text-brand-deep sm:text-xl"
                  >
                    {p.display}
                  </span>
                </a>
              ))}
              <a
                href={mailHref}
                className="group flex items-center gap-3 rounded-2xl border border-gray-100 bg-brand-gray p-3 transition-colors hover:border-brand-blue sm:gap-4 sm:p-4"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand-red text-white transition-colors group-hover:bg-brand-blue sm:size-11">
                  <Mail className="size-5" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-semibold text-muted">{ui.gmail}</span>
                  <span
                    dir="ltr"
                    className="block truncate text-sm font-bold text-brand-deep sm:text-base"
                  >
                    {company.email}
                  </span>
                </span>
              </a>
            </div>
            <ul className="mt-5 grid grid-cols-2 gap-1.5 text-sm sm:mt-6 sm:gap-2">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={localePath(locale, `/services/${s.slug}`)}
                    className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-muted transition-colors hover:bg-brand-gray hover:text-brand-blue"
                  >
                    <Icon name={s.icon} className="size-4 shrink-0 text-brand-blue" />
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

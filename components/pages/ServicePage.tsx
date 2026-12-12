import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { Contact } from "@/components/sections/Contact";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { buttonStyles } from "@/components/ui/button-styles";
import { asset, brand as company, SITE_URL, telHref, whatsappHref } from "@/lib/site-config";
import { getDictionary, getService, localePath, type Locale } from "@/lib/i18n";
import { sectorIcons, sectorKeys } from "@/lib/icons";

export function ServicePage({ locale, slug }: { locale: Locale; slug: string }) {
  const service = getService(locale, slug);
  if (!service) notFound();
  const { services, ui, whatsapp } = getDictionary(locale);
  const href = (path: string) => localePath(locale, path);

  const others = services.filter((s) => s.slug !== service.slug);
  const waMessage = whatsapp.service(service.title);

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: ui.home, item: `${SITE_URL}${href("/")}` },
      { "@type": "ListItem", position: 2, name: ui.services, item: `${SITE_URL}${href("/#services")}` },
      {
        "@type": "ListItem",
        position: 3,
        name: service.title,
        item: `${SITE_URL}${href(`/services/${service.slug}`)}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb).replace(/</g, "\\u003c") }}
      />

      <section
        aria-labelledby="service-title"
        className="relative isolate overflow-hidden bg-linear-to-br from-brand-deep via-brand-blue to-brand-light text-white"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -end-32 -top-32 -z-10 size-[26rem] rounded-full bg-brand-orange/30 blur-3xl"
        />
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <Link
            href={href("/#services")}
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-blue-100 hover:text-white"
          >
            <ArrowLeft className="size-4 rtl:rotate-180" aria-hidden="true" />
            {ui.allServices}
          </Link>
          <Reveal>
            <span className="mb-6 grid size-16 place-items-center rounded-2xl bg-white/15 ring-1 ring-white/25">
              <Icon name={service.icon} className="size-8" />
            </span>
            <h1 id="service-title" className="text-3xl leading-snug font-extrabold sm:text-5xl">
              {service.title}
            </h1>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-blue-50 sm:text-xl">
              {service.description}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="#contact" className={buttonStyles.accent}>
                {ui.quote}
                <ArrowRight className="size-5 rtl:rotate-180" aria-hidden="true" />
              </Link>
              <a href={telHref(company.phones[0].tel)} className={buttonStyles.outlineLight}>
                <Phone className="size-5" aria-hidden="true" />
                <span dir="ltr">{company.phones[0].display}</span>
              </a>
              <a
                href={whatsappHref(waMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonStyles.whatsapp}
              >
                <WhatsAppIcon className="size-5" />
                {ui.whatsapp}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="sectors-title" className="bg-brand-gray py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id="sectors-title" className="text-3xl font-bold text-brand-deep">
            {ui.sectorsTitle}
          </h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {sectorKeys.map((k, i) => (
              <Reveal as="li" key={k} delay={i * 0.06} className="h-full">
                <div className="flex h-full flex-col gap-3 rounded-2xl bg-white p-6 shadow-sm">
                  <span className="grid size-12 place-items-center rounded-full bg-brand-blue/10 text-brand-blue">
                    <Icon name={sectorIcons[k]} className="size-6" />
                  </span>
                  <h3 className="text-lg font-semibold text-brand-deep">{ui.sectors[k]}</h3>
                  <p className="leading-relaxed text-muted">{service.sectors[k]}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="included-title" className="bg-white py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <h2 id="included-title" className="text-3xl font-bold text-brand-deep">
              {ui.included}
            </h2>
            <ul className="mt-6 space-y-4">
              {service.features.map((f) => (
                <li key={f} className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 size-6 shrink-0 text-brand-blue"
                    aria-hidden="true"
                  />
                  <span className="text-lg text-ink">{f}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-xl shadow-brand-deep/10">
              <Image
                src={asset(service.image)}
                alt={`${service.title} — ${company.name}`}
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section
        aria-labelledby="others-title"
        className="border-t border-gray-100 bg-white pb-12 sm:pb-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id="others-title" className="mb-6 text-2xl font-bold text-brand-deep">
            {ui.otherServices}
          </h2>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((s) => (
              <li key={s.slug}>
                <Link
                  href={href(`/services/${s.slug}`)}
                  className="group flex items-center gap-3 rounded-2xl border-2 border-gray-100 p-4 transition-all hover:-translate-y-0.5 hover:border-brand-blue"
                >
                  <span className="grid size-11 place-items-center rounded-full bg-brand-blue/10 text-brand-blue transition-colors group-hover:bg-brand-red group-hover:text-white">
                    <Icon name={s.icon} className="size-5" />
                  </span>
                  <span className="font-semibold text-brand-deep">{s.title}</span>
                  <ArrowRight
                    className="ms-auto size-4 text-brand-blue transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Contact locale={locale} defaultService={service.slug} />
    </>
  );
}

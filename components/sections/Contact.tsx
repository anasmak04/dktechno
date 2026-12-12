import { Clock, Mail, MapPin, MessageCircle, Phone, type LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "./ContactForm";
import {
  company,
  contactSection,
  defaultWhatsappMessage,
  mailHref,
  MAP_EMBED_URL,
  telHref,
  whatsappHref,
} from "@/lib/site-config";

function InfoCard({
  icon: IconCmp,
  title,
  children,
}: {
  icon: LucideIcon;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-4 rounded-2xl bg-white p-5 shadow-sm">
      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-brand-blue/10 text-brand-blue">
        <IconCmp className="size-5" aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <p className="text-sm font-semibold text-muted">{title}</p>
        <div className="mt-0.5 font-semibold text-brand-deep">{children}</div>
      </div>
    </div>
  );
}

export function Contact({ defaultService }: { defaultService?: string }) {
  const c = contactSection.cards;
  const link = "hover:text-brand-red transition-colors";

  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-brand-gray py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="contact-title"
          eyebrow={contactSection.eyebrow}
          title={contactSection.title}
          subtitle={contactSection.subtitle}
        />
        <div className="grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <ContactForm defaultService={defaultService} />
          </Reveal>

          <Reveal delay={0.1} className="space-y-4 lg:col-span-5">
            <InfoCard icon={Phone} title={c.phone}>
              <ul className="space-y-0.5">
                {company.phones.map((p) => (
                  <li key={p.tel}>
                    <a href={telHref(p.tel)} className={link}>
                      {p.display}
                    </a>
                  </li>
                ))}
              </ul>
            </InfoCard>
            <InfoCard icon={MessageCircle} title={c.whatsapp}>
              <a
                href={whatsappHref(defaultWhatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className={link}
              >
                {c.whatsappText} · {company.phones[0].display}
              </a>
            </InfoCard>
            <InfoCard icon={Mail} title={c.email}>
              <a href={mailHref} className={`${link} break-all`}>
                {company.email}
              </a>
            </InfoCard>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <InfoCard icon={MapPin} title={c.location}>
                {company.city}, {company.country}
              </InfoCard>
              <InfoCard icon={Clock} title={c.hours}>
                {company.hours}
              </InfoCard>
            </div>
            {/* TODO: remplacer MAP_EMBED_URL dans lib/site-config.ts par le lien Google Maps réel */}
            <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
              <iframe
                src={MAP_EMBED_URL}
                title={contactSection.mapTitle}
                className="h-64 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

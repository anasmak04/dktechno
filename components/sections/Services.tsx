import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getDictionary, localePath, type Locale } from "@/lib/i18n";

export function Services({ locale }: { locale: Locale }) {
  const { services, servicesSection, ui } = getDictionary(locale);
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="bg-brand-gray py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading id="services-title" {...servicesSection} />
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {services.map((s, i) => (
            <Reveal as="li" key={s.slug} delay={(i % 4) * 0.06} className="h-full">
              <Link
                href={localePath(locale, `/services/${s.slug}`)}
                className="group flex h-full flex-col rounded-2xl border-2 border-transparent bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-blue hover:shadow-xl hover:shadow-brand-blue/10"
              >
                <span className="mb-5 grid size-14 place-items-center rounded-full bg-brand-blue/10 text-brand-blue transition-colors duration-300 group-hover:bg-linear-to-br group-hover:from-brand-red group-hover:to-brand-orange group-hover:text-white">
                  <Icon name={s.icon} className="size-7" />
                </span>
                <h3 className="text-xl font-semibold text-brand-deep">{s.title}</h3>
                <p className="mt-2 flex-1 text-[15px] leading-relaxed text-muted">{s.short}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue group-hover:text-brand-red">
                  {ui.learnMore}
                  <ArrowRight
                    className="size-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

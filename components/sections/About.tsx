import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getDictionary, type Locale } from "@/lib/i18n";

export function About({ locale }: { locale: Locale }) {
  const { about, company } = getDictionary(locale);
  return (
    <section id="a-propos" aria-labelledby="about-title" className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="about-title"
          eyebrow={about.eyebrow}
          title={about.title}
          subtitle={about.intro}
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {about.points.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <div className="h-full rounded-2xl border border-gray-100 bg-white p-6 text-center shadow-sm">
                <span className="mx-auto mb-4 grid size-14 place-items-center rounded-2xl bg-linear-to-br from-brand-blue to-brand-light text-white shadow-md shadow-brand-blue/25">
                  <Icon name={p.icon} className="size-7" />
                </span>
                <h3 className="text-lg font-semibold text-brand-deep">{p.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10 text-center">
          <h3 className="text-lg font-semibold text-brand-deep">{about.clientsTitle}</h3>
          <ul className="mt-4 flex flex-wrap justify-center gap-3">
            {about.clients.map((c) => (
              <li
                key={c.label}
                className="flex items-center gap-2 rounded-full bg-brand-gray px-4 py-2 text-sm font-semibold text-ink"
              >
                <Icon name={c.icon} className="size-5 text-brand-blue" />
                {c.label}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal className="mt-6 text-center text-muted">
          <p>
            <span className="font-semibold text-brand-deep">{company.manager}</span> —{" "}
            {company.managerTitle}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

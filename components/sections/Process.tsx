import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getDictionary, type Locale } from "@/lib/i18n";

export function Process({ locale }: { locale: Locale }) {
  const { processSection } = getDictionary(locale);
  return (
    <section aria-labelledby="process-title" className="bg-brand-gray py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="process-title"
          eyebrow={processSection.eyebrow}
          title={processSection.title}
        />
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute top-8 right-[12.5%] left-[12.5%] hidden h-0.5 bg-linear-to-r from-brand-blue rtl:bg-linear-to-l via-brand-light to-brand-orange lg:block"
          />
          <ol className="relative grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {processSection.steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 0.1} className="relative text-center">
                <span className="relative mx-auto grid size-16 place-items-center rounded-full bg-white text-brand-blue shadow-md ring-4 ring-brand-gray">
                  <Icon name={s.icon} className="size-7" />
                  <span className="absolute -end-1 -top-1 grid size-6 place-items-center rounded-full bg-brand-red text-xs font-bold text-white">
                    {i + 1}
                  </span>
                </span>
                <h3 className="mt-5 text-lg font-semibold text-brand-deep">{s.title}</h3>
                <p className="mx-auto mt-2 max-w-xs text-[15px] leading-relaxed text-muted">
                  {s.text}
                </p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

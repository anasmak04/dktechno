import { Quote, Star } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getDictionary, type Locale } from "@/lib/i18n";

// TODO: les témoignages affichés ici sont des exemples (voir lib/i18n/*.ts) — à remplacer par de vrais avis clients.
export function Testimonials({ locale }: { locale: Locale }) {
  const { testimonials, testimonialsSection, ui } = getDictionary(locale);
  return (
    <section aria-labelledby="testimonials-title" className="bg-brand-gray py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading id="testimonials-title" {...testimonialsSection} />
        <ul className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal as="li" key={t.name} delay={i * 0.08}>
              <figure className="flex h-full flex-col rounded-2xl bg-white p-7 shadow-sm">
                <Quote className="size-9 text-brand-blue/20" aria-hidden="true" />
                <div className="mt-3 flex gap-0.5" role="img" aria-label={ui.rating(t.rating)}>
                  {Array.from({ length: 5 }, (_, k) => (
                    <Star
                      key={k}
                      aria-hidden="true"
                      className={`size-4 ${k < t.rating ? "fill-brand-orange text-brand-orange" : "text-gray-300"}`}
                    />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 leading-relaxed text-ink">
                  {ui.quoteOpen}
                  {t.text}
                  {ui.quoteClose}
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-gray-100 pt-5">
                  <span
                    aria-hidden="true"
                    className="grid size-11 place-items-center rounded-full bg-linear-to-br from-brand-blue to-brand-light font-heading font-semibold text-white"
                  >
                    {t.name.charAt(0)}
                  </span>
                  <span>
                    <span className="block font-semibold text-brand-deep">{t.name}</span>
                    <span className="block text-sm text-muted">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

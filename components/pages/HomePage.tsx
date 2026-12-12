import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { About } from "@/components/sections/About";
import { Process } from "@/components/sections/Process";
import { Realisations } from "@/components/sections/Realisations";
import { Stats } from "@/components/sections/Stats";
import { Testimonials } from "@/components/sections/Testimonials";
import { Contact } from "@/components/sections/Contact";
import type { Locale } from "@/lib/i18n";

export function HomePage({ locale }: { locale: Locale }) {
  return (
    <>
      <Hero locale={locale} />
      <Services locale={locale} />
      <About locale={locale} />
      <Process locale={locale} />
      <Realisations locale={locale} />
      <Stats locale={locale} />
      <Testimonials locale={locale} />
      <Contact locale={locale} />
    </>
  );
}

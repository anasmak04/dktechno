import Link from "next/link";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { Icon } from "@/components/ui/Icon";
import { LogoMark } from "@/components/ui/Logo";
import { Reveal } from "@/components/ui/Reveal";
import { buttonStyles } from "@/components/ui/button-styles";
import {
  company,
  defaultWhatsappMessage,
  hero,
  services,
  telHref,
  ui,
  whatsappHref,
} from "@/lib/site-config";

export function Hero() {
  return (
    <section
      id="accueil"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-linear-to-br from-brand-deep via-brand-blue to-brand-light text-white"
    >
      {/* Halo chaud discret */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-32 -z-10 size-[28rem] rounded-full bg-brand-orange/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-24 -z-10 size-[26rem] rounded-full bg-brand-light/40 blur-3xl"
      />
      <LogoMark className="pointer-events-none absolute -right-24 bottom-0 -z-10 hidden size-[32rem] opacity-[0.07] lg:block" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-12 lg:px-8 lg:py-28">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium ring-1 ring-white/20">
              <span className="size-2 rounded-full bg-brand-orange" aria-hidden="true" />
              {hero.eyebrow}
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1
              id="hero-title"
              className="text-4xl leading-tight font-extrabold tracking-tight sm:text-5xl lg:text-6xl"
            >
              {hero.title}
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-blue-50 sm:text-xl">
              {hero.subtitle}
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/#contact" className={buttonStyles.accent}>
                {ui.quote}
                <ArrowRight className="size-5" aria-hidden="true" />
              </Link>
              <a
                href={whatsappHref(defaultWhatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonStyles.whatsapp}
              >
                <MessageCircle className="size-5" aria-hidden="true" />
                {ui.whatsapp}
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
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
          <div className="rounded-3xl bg-white p-6 text-ink shadow-2xl shadow-brand-deep/40 sm:p-8">
            <p className="font-heading text-lg font-semibold text-brand-deep">{ui.callUs}</p>
            <div className="mt-4 space-y-3">
              {company.phones.map((p) => (
                <a
                  key={p.tel}
                  href={telHref(p.tel)}
                  className="group flex items-center gap-4 rounded-2xl border border-gray-100 bg-brand-gray p-4 transition-colors hover:border-brand-blue"
                >
                  <span className="grid size-11 place-items-center rounded-full bg-brand-blue text-white transition-colors group-hover:bg-brand-red">
                    <Phone className="size-5" aria-hidden="true" />
                  </span>
                  <span className="font-heading text-xl font-bold tracking-wide text-brand-deep">
                    {p.display}
                  </span>
                </a>
              ))}
            </div>
            <ul className="mt-6 grid grid-cols-2 gap-2 text-sm">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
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

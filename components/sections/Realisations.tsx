"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { asset } from "@/lib/site-config";
import { getDictionary, type Locale } from "@/lib/i18n";

export function Realisations({ locale }: { locale: Locale }) {
  const { projects, projectsSection, services, ui } = getDictionary(locale);
  const serviceTitle = (slug: string) => services.find((s) => s.slug === slug)?.title ?? slug;
  const [filter, setFilter] = useState<string>("all");
  const usedServices = services.filter((s) => projects.some((p) => p.service === s.slug));
  const visible = filter === "all" ? projects : projects.filter((p) => p.service === filter);

  const filters = [
    { value: "all", label: projectsSection.all },
    ...usedServices.map((s) => ({ value: s.slug, label: s.title })),
  ];

  return (
    <section
      id="realisations"
      aria-labelledby="realisations-title"
      className="bg-white py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="realisations-title"
          eyebrow={projectsSection.eyebrow}
          title={projectsSection.title}
          subtitle={projectsSection.subtitle}
        />

        <div
          role="group"
          aria-label={ui.filterLabel}
          className="-mx-4 mb-6 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0"
        >
          {filters.map((f) => {
            const active = filter === f.value;
            return (
              <button
                key={f.value}
                type="button"
                onClick={() => setFilter(f.value)}
                aria-pressed={active}
                className={`shrink-0 rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? "bg-brand-blue text-white shadow-md shadow-brand-blue/25"
                    : "bg-brand-gray text-ink hover:bg-brand-blue/10 hover:text-brand-blue"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        <motion.ul layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((p) => (
              <motion.li
                key={p.image}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-brand-gray shadow-sm"
              >
                <Image
                  src={asset(p.image)}
                  alt={`${p.title} — ${serviceTitle(p.service)}`}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-brand-deep/90 via-brand-deep/50 to-transparent p-5 pt-16 text-white">
                  <p className="text-xs font-bold text-brand-orange">{serviceTitle(p.service)}</p>
                  <h3 className="mt-1 text-lg font-semibold">{p.title}</h3>
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  );
}

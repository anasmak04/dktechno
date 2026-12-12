"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { getDictionary, type Locale } from "@/lib/i18n";

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || !inView) return;
    if (reduce) {
      el.textContent = `${value}${suffix}`;
      return;
    }
    const controls = animate(0, value, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (v) => {
        el.textContent = `${Math.round(v)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, reduce, value, suffix]);

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
}

export function Stats({ locale }: { locale: Locale }) {
  const { stats, ui } = getDictionary(locale);
  return (
    <section
      aria-label={ui.statsLabel}
      className="relative overflow-hidden bg-linear-to-r from-brand-deep via-brand-blue to-brand-light py-10 sm:py-12 text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 end-0 size-72 rounded-full bg-brand-orange/25 blur-3xl"
      />
      <dl className="relative mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col text-center">
            <dt className="order-2 mt-2 text-sm font-medium text-blue-100 sm:text-base">
              {s.label}
            </dt>
            <dd className="order-1 font-heading text-4xl font-extrabold tracking-tight sm:text-5xl">
              <Counter value={s.value} suffix={s.suffix} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

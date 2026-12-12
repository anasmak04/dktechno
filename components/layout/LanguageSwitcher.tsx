"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Check, ChevronDown } from "lucide-react";
import { asset } from "@/lib/site-config";
import {
  getDictionary,
  localeNames,
  localePath,
  locales,
  stripLocale,
  type Locale,
} from "@/lib/i18n";

/** Drapeau rond de la langue (décoratif : le nom de la langue est toujours affiché ou annoncé). */
function Flag({ locale, size = 20 }: { locale: Locale; size?: number }) {
  return (
    <Image
      src={asset(localeNames[locale].flag)}
      alt=""
      width={size}
      height={size}
      className="shrink-0 rounded-full ring-1 ring-black/10"
    />
  );
}

/** Lien vers la même page dans une autre langue. */
function useAlternateHref() {
  const pathname = usePathname() ?? "/";
  const rest = stripLocale(pathname).replace(/\/+$/, "") || "/";
  return (target: Locale) => localePath(target, rest);
}

/** Sélecteur compact (drapeau seul ; le nom de la langue est dans l'aria-label) avec menu déroulant. */
export function LanguageSwitcher({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const menuId = useId();
  const hrefFor = useAlternateHref();
  const t = getDictionary(locale).ui;

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={`${t.language}: ${localeNames[locale].label}`}
        className="inline-flex h-11 min-w-11 items-center justify-center gap-1 rounded-full border border-gray-200 px-2 text-brand-deep transition-colors hover:border-brand-blue hover:text-brand-blue sm:px-2.5"
      >
        <Flag locale={locale} size={26} />
        <ChevronDown
          className={`hidden size-4 transition-transform sm:block ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>
      {open && (
        <ul
          id={menuId}
          className="absolute end-0 top-full z-50 mt-2 w-44 overflow-hidden rounded-2xl border border-gray-100 bg-white py-1.5 shadow-xl shadow-brand-deep/10"
        >
          {locales.map((l) => (
            <li key={l}>
              <Link
                href={hrefFor(l)}
                hrefLang={l}
                lang={l}
                aria-current={l === locale ? "true" : undefined}
                onClick={() => setOpen(false)}
                className={`flex items-center justify-between gap-3 px-4 py-2.5 text-[15px] font-semibold transition-colors hover:bg-brand-gray hover:text-brand-blue ${
                  l === locale ? "text-brand-blue" : "text-ink"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Flag locale={l} />
                  {localeNames[l].label}
                </span>
                {l === locale && <Check className="size-4" aria-hidden="true" />}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** Liste complète des langues (menu mobile). */
export function LanguageList({ locale }: { locale: Locale }) {
  const hrefFor = useAlternateHref();
  const t = getDictionary(locale).ui;

  return (
    <div role="group" aria-label={t.language}>
      <ul className="grid grid-cols-3 gap-2">
        {locales.map((l) => (
          <li key={l}>
            <Link
              href={hrefFor(l)}
              hrefLang={l}
              lang={l}
              aria-current={l === locale ? "true" : undefined}
              className={`flex items-center justify-center gap-1.5 rounded-xl border-2 px-2 py-2 text-sm font-bold transition-colors ${
                l === locale
                  ? "border-brand-blue bg-brand-blue text-white"
                  : "border-gray-200 text-brand-deep hover:border-brand-blue hover:text-brand-blue"
              }`}
            >
              <Flag locale={l} size={18} />
              {localeNames[l].label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

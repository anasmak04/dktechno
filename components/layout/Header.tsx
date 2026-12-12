"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Mail, Menu, Phone, X } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { Logo } from "@/components/ui/Logo";
import { LanguageList, LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { brand as company, mailHref, telHref, whatsappHref } from "@/lib/site-config";
import { getDictionary, localePath, type Locale } from "@/lib/i18n";

export function Header({ locale }: { locale: Locale }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const mainPhone = company.phones[0];
  const { ui, navLinks: links, whatsapp } = getDictionary(locale);
  const navLinks = links.map((l) => ({ label: l.label, href: localePath(locale, `/${l.hash}`) }));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 bg-white/95 backdrop-blur transition-shadow duration-300 ${
        scrolled ? "shadow-md shadow-brand-deep/10" : ""
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-2 px-3 min-[360px]:px-4 sm:h-24 sm:px-6 lg:px-8 xl:h-28">
        <Link
          href={localePath(locale, "/")}
          aria-label={`${company.name} — ${ui.backHome}`}
          className="min-w-0 shrink rounded-lg"
        >
          <Logo size="lg" />
        </Link>

        <nav aria-label={ui.mainNav} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="rounded-lg px-3 py-2 text-[15px] font-medium text-ink transition-colors hover:bg-brand-gray hover:text-brand-blue"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <LanguageSwitcher locale={locale} />
          <a
            href={telHref(mainPhone.tel)}
            aria-label={`${ui.call} ${mainPhone.display}`}
            className="hidden h-11 items-center gap-2 rounded-full min-[440px]:inline-flex bg-brand-blue px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-red sm:px-5"
          >
            <Phone className="size-4" aria-hidden="true" />
            <span className="hidden sm:inline lg:hidden xl:inline">{ui.call}</span>
          </a>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label={ui.openMenu}
            aria-expanded={open}
            aria-controls="menu-mobile"
            className="grid size-11 place-items-center rounded-lg text-brand-deep hover:bg-brand-gray lg:hidden"
          >
            <Menu className="size-6" aria-hidden="true" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="backdrop"
              className="fixed inset-0 z-50 bg-brand-deep/50 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              key="drawer"
              id="menu-mobile"
              role="dialog"
              aria-modal="true"
              aria-label={ui.menu}
              className="fixed inset-y-0 right-0 z-50 flex h-dvh w-[85%] max-w-sm flex-col bg-white shadow-2xl lg:hidden"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3, ease: "easeOut" }}
            >
              <div className="flex h-20 items-center justify-between border-b border-gray-100 px-4">
                <Logo />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label={ui.closeMenu}
                  autoFocus
                  className="grid size-11 place-items-center rounded-lg text-brand-deep hover:bg-brand-gray"
                >
                  <X className="size-6" aria-hidden="true" />
                </button>
              </div>
              <nav aria-label={ui.mobileNav} className="flex-1 overflow-y-auto px-4 py-6">
                <ul className="space-y-1">
                  {navLinks.map((l, i) => (
                    <motion.li
                      key={l.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 * i + 0.1 }}
                    >
                      <Link
                        href={l.href}
                        onClick={() => setOpen(false)}
                        className="block rounded-xl px-4 py-3 text-center text-lg font-medium text-ink hover:bg-brand-gray hover:text-brand-blue"
                      >
                        {l.label}
                      </Link>
                    </motion.li>
                  ))}
                </ul>
                <div className="mt-6 border-t border-gray-100 pt-6">
                  <LanguageList locale={locale} />
                </div>
              </nav>
              <div className="space-y-3 border-t border-gray-100 p-4">
                {company.phones.map((p) => (
                  <a
                    key={p.tel}
                    href={telHref(p.tel)}
                    className="flex items-center justify-center gap-2 rounded-full bg-brand-blue px-5 py-3 font-semibold text-white hover:bg-brand-deep"
                  >
                    <Phone className="size-5" aria-hidden="true" />
                    <span dir="ltr">{p.display}</span>
                  </a>
                ))}
                {company.whatsapps.map((w) => (
                  <a
                    key={w.number}
                    href={whatsappHref(whatsapp.default, w.number)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-full bg-whatsapp px-5 py-3 font-semibold text-white hover:brightness-95"
                  >
                    <WhatsAppIcon className="size-5" />
                    {ui.whatsapp} · <span dir="ltr">{w.display}</span>
                  </a>
                ))}
                <a
                  href={mailHref}
                  className="flex items-center justify-center gap-2 rounded-full border-2 border-brand-blue px-5 py-2.5 font-semibold text-brand-blue hover:bg-brand-gray"
                >
                  <Mail className="size-5" aria-hidden="true" />
                  <span dir="ltr" className="truncate text-sm">
                    {company.email}
                  </span>
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}

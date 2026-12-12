"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Mail, Menu, Phone, X } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { Logo } from "@/components/ui/Logo";
import {
  mailHref,
  company,
  defaultWhatsappMessage,
  navLinks,
  telHref,
  ui,
  whatsappHref,
} from "@/lib/site-config";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const mainPhone = company.phones[0];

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
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-20 sm:px-6 lg:px-8">
        <Link href="/" aria-label={`${company.name} — ${ui.backHome}`} className="rounded-lg">
          <Logo />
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

        <div className="flex items-center gap-2">
          <a
            href={telHref(mainPhone.tel)}
            className="inline-flex items-center gap-2 rounded-full bg-brand-blue px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-red sm:px-5"
          >
            <Phone className="size-4" aria-hidden="true" />
            <span className="hidden sm:inline">{ui.call}</span>
            <span className="sr-only sm:hidden">
              {ui.call} <span dir="ltr">{mainPhone.display}</span>
            </span>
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
              <div className="flex h-16 items-center justify-between border-b border-gray-100 px-4">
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
                        className="block rounded-xl px-4 py-3 text-lg font-medium text-ink hover:bg-brand-gray hover:text-brand-blue"
                      >
                        {l.label}
                      </Link>
                    </motion.li>
                  ))}
                </ul>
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
                <a
                  href={whatsappHref(defaultWhatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-full bg-whatsapp px-5 py-3 font-semibold text-white hover:brightness-95"
                >
                  <WhatsAppIcon className="size-5" />
                  {ui.whatsapp}
                </a>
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

"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { DEFAULT_DIAL_CODE, whatsappHref } from "@/lib/site-config";
import { getDictionary, type Locale } from "@/lib/i18n";

type FormText = ReturnType<typeof getDictionary>["contactSection"]["form"];

type Fields = { name: string; phone: string; email: string; service: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

/** Normalise un numéro : supprime espaces/séparateurs, 00 → +, +2120… → +212… */
function normalizePhone(raw: string) {
  let p = raw.replace(/[\s.\-()]/g, "").replace(/^00/, "+");
  if (p.startsWith("+2120")) p = "+212" + p.slice(5);
  return p;
}

function isValidPhone(raw: string) {
  const p = normalizePhone(raw);
  return /^\+212[5-7]\d{8}$/.test(p) || /^0[5-7]\d{8}$/.test(p) || /^\+(?!212)\d{8,14}$/.test(p);
}

function validate(f: Fields, t: FormText): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = t.errors.name;
  if (!isValidPhone(f.phone)) e.phone = t.errors.phone;
  if (f.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim()))
    e.email = t.errors.email;
  if (!f.service) e.service = t.errors.service;
  if (f.message.trim().length < 10) e.message = t.errors.message;
  return e;
}

const inputBase =
  "mt-1.5 block w-full rounded-xl border bg-white px-4 py-3 text-base text-ink placeholder:text-gray-400 transition-colors focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 focus:outline-none";

export function ContactForm({
  locale,
  defaultService = "",
}: {
  locale: Locale;
  defaultService?: string;
}) {
  const { contactSection, services, whatsapp } = getDictionary(locale);
  const t = contactSection.form;
  const [fields, setFields] = useState<Fields>({
    name: "",
    phone: `${DEFAULT_DIAL_CODE} `,
    email: "",
    service: defaultService,
    message: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const update =
    (key: keyof Fields) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      setFields((f) => ({ ...f, [key]: e.target.value }));
      if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
      setSent(false);
    };

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const errs = validate(fields, t);
    setErrors(errs);
    const firstError = Object.keys(errs)[0];
    if (firstError) {
      document.getElementById(`contact-${firstError}`)?.focus();
      return;
    }
    const serviceTitle = services.find((s) => s.slug === fields.service)?.title ?? fields.service;
    const lines = [
      whatsapp.default,
      "",
      `${t.name}: ${fields.name.trim()}`,
      `${t.phone}: ${normalizePhone(fields.phone)}`,
      fields.email.trim() ? `${t.emailShort}: ${fields.email.trim()}` : null,
      `${t.service}: ${serviceTitle}`,
      "",
      `${t.message}: ${fields.message.trim()}`,
    ].filter((l) => l !== null);
    const url = whatsappHref(lines.join("\n"));
    const win = window.open(url, "_blank");
    if (win) win.opener = null;
    else window.location.assign(url);
    setSent(true);
  }

  const field = (key: keyof Fields) => ({
    id: `contact-${key}`,
    name: key,
    value: fields[key],
    onChange: update(key),
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `contact-${key}-error` : undefined,
    className: `${inputBase} ${errors[key] ? "border-brand-red" : "border-gray-200"}`,
  });

  const errorMsg = (key: keyof Fields) =>
    errors[key] ? (
      <p id={`contact-${key}-error`} className="mt-1.5 text-sm font-medium text-brand-red">
        {errors[key]}
      </p>
    ) : null;

  const label = "block text-sm font-semibold text-brand-deep";

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      className="rounded-3xl bg-white p-6 shadow-xl shadow-brand-deep/5 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className={label}>
            {t.name}{" "}
            <span className="text-brand-red" aria-hidden="true">
              *
            </span>
          </label>
          <input
            type="text"
            autoComplete="name"
            required
            placeholder={t.namePlaceholder}
            {...field("name")}
          />
          {errorMsg("name")}
        </div>
        <div>
          <label htmlFor="contact-phone" className={label}>
            {t.phone}{" "}
            <span className="text-brand-red" aria-hidden="true">
              *
            </span>
          </label>
          <input
            type="tel"
            dir="ltr"
            inputMode="tel"
            autoComplete="tel"
            required
            placeholder={t.phonePlaceholder}
            {...field("phone")}
          />
          {errorMsg("phone")}
        </div>
        <div>
          <label htmlFor="contact-email" className={label}>
            {t.email}
          </label>
          <input
            type="email"
            dir="ltr"
            autoComplete="email"
            placeholder={t.emailPlaceholder}
            {...field("email")}
          />
          {errorMsg("email")}
        </div>
        <div>
          <label htmlFor="contact-service" className={label}>
            {t.service}{" "}
            <span className="text-brand-red" aria-hidden="true">
              *
            </span>
          </label>
          <select required {...field("service")}>
            <option value="" disabled>
              {t.servicePlaceholder}
            </option>
            {services.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.title}
              </option>
            ))}
          </select>
          {errorMsg("service")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="contact-message" className={label}>
            {t.message}{" "}
            <span className="text-brand-red" aria-hidden="true">
              *
            </span>
          </label>
          <textarea rows={5} required placeholder={t.messagePlaceholder} {...field("message")} />
          {errorMsg("message")}
        </div>
      </div>

      <button
        type="submit"
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-whatsapp px-6 py-4 text-base font-semibold text-white shadow-lg shadow-black/10 transition hover:brightness-95 sm:w-auto"
      >
        <WhatsAppIcon className="size-5" />
        {t.submit}
      </button>

      <p role="status" aria-live="polite" className="mt-4 min-h-6 text-sm">
        {sent && (
          <span className="inline-flex items-start gap-2 font-medium text-green-700">
            <CheckCircle2 className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            {t.success}
          </span>
        )}
      </p>
    </form>
  );
}

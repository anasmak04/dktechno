import Link from "next/link";
import { buttonStyles } from "@/components/ui/button-styles";
import { getDictionary, localePath, type Locale } from "@/lib/i18n";

export function NotFoundContent({ locale }: { locale: Locale }) {
  const { ui } = getDictionary(locale);
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center px-4 py-16 text-center">
      <p className="text-6xl font-extrabold text-brand-blue">404</p>
      <h1 className="mt-4 text-2xl font-bold text-brand-deep">{ui.notFoundTitle}</h1>
      <p className="mt-3 text-muted">{ui.notFoundText}</p>
      <Link href={localePath(locale, "/")} className={`${buttonStyles.primary} mt-8`}>
        {ui.backHome}
      </Link>
    </section>
  );
}

import Link from "next/link";
import { buttonStyles } from "@/components/ui/button-styles";
import { ui } from "@/lib/site-config";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center">
      <p className="font-heading text-6xl font-extrabold text-brand-blue">404</p>
      <h1 className="mt-4 text-2xl font-bold text-brand-deep">Page introuvable</h1>
      <p className="mt-3 text-muted">
        La page que vous recherchez n&apos;existe pas ou a été déplacée.
      </p>
      <Link href="/" className={`${buttonStyles.primary} mt-8`}>
        {ui.backHome}
      </Link>
    </section>
  );
}

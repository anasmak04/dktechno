import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { whatsappHref } from "@/lib/site-config";
import { getDictionary, type Locale } from "@/lib/i18n";

export function WhatsAppFloat({ locale }: { locale: Locale }) {
  const { ui, whatsapp } = getDictionary(locale);
  return (
    <a
      href={whatsappHref(whatsapp.default)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ui.whatsappFloat}
      title={ui.whatsappFloat}
      className="fixed end-4 bottom-4 z-40 grid size-14 place-items-center rounded-full bg-whatsapp text-white shadow-lg shadow-black/20 transition-transform hover:scale-105 sm:end-6 sm:bottom-6 sm:size-16"
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 animate-pulse-ring rounded-full bg-whatsapp motion-reduce:hidden"
      />
      <WhatsAppIcon className="relative size-7 sm:size-8" />
    </a>
  );
}

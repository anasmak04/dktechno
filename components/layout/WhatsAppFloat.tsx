import { MessageCircle } from "lucide-react";
import { defaultWhatsappMessage, ui, whatsappHref } from "@/lib/site-config";

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappHref(defaultWhatsappMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ui.whatsappFloat}
      title={ui.whatsappFloat}
      className="fixed right-4 bottom-4 z-40 grid size-14 place-items-center rounded-full bg-whatsapp text-white shadow-lg shadow-black/20 transition-transform hover:scale-105 sm:right-6 sm:bottom-6 sm:size-16"
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 animate-pulse-ring rounded-full bg-whatsapp motion-reduce:hidden"
      />
      <MessageCircle className="relative size-7 sm:size-8" aria-hidden="true" />
    </a>
  );
}

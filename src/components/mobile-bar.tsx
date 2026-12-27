"use client";

import { Phone } from "lucide-react";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/data/site-config";
import { whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./brand-icons";

/** Кнопки связи внизу экрана телефона. На странице контактов не нужны */
export function MobileBar() {
  if (usePathname().startsWith("/contacts")) return null;
  return (
    <div className="sticky bottom-0 z-40 flex gap-2 border-t border-line bg-bg px-4 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] lg:hidden">
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-12 flex-1 items-center justify-center gap-2.5 rounded-lg bg-violet font-medium"
      >
        <WhatsAppIcon className="size-5" /> Обсудить в WhatsApp
      </a>
      <a
        href={`tel:${siteConfig.contacts.phone}`}
        aria-label={`Позвонить ${siteConfig.contacts.phoneLabel}`}
        className="grid size-12 place-items-center rounded-lg border border-white/25"
      >
        <Phone className="size-5" aria-hidden="true" />
      </a>
    </div>
  );
}

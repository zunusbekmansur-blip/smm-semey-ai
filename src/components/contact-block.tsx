import { Phone } from "lucide-react";
import type { ReactNode } from "react";
import { siteConfig } from "@/data/site-config";
import { whatsappLink } from "@/lib/site";
import { InstagramIcon, TikTokIcon, WhatsAppIcon } from "./brand-icons";
import { LeadForm } from "./lead-form";

function Row({ href, icon, label, value }: { href?: string; icon: ReactNode; label: string; value: string }) {
  const body = (
    <>
      {icon}
      <span>
        <span className="block text-[0.9375rem]">{label}</span>
        <span className="block text-lg font-medium">{value}</span>
      </span>
    </>
  );
  const cls = "flex items-center gap-4 border-b border-white/35 py-4";
  if (!href) return <div className={cls}>{body}</div>;
  return (
    <a
      href={href}
      className={`${cls} transition-colors hover:border-white`}
      {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
    >
      {body}
    </a>
  );
}

export function ContactBlock({ title, text, as: Title = "h2" }: { title: string; text: string; as?: "h1" | "h2" }) {
  const { contacts } = siteConfig;
  return (
    <section className="bg-violet">
      <div className="wrap section-y grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="flex flex-col justify-between gap-12">
          <div>
            <Title className={Title === "h1" ? "h-page" : "h-section"}>{title}</Title>
            <p className="mt-6 max-w-md text-lg">{text}</p>
          </div>
          <div className="border-t border-white/35">
            <Row href={whatsappLink()} icon={<WhatsAppIcon className="size-6" />} label="WhatsApp" value={contacts.phoneLabel} />
            <Row href={contacts.instagram} icon={<InstagramIcon className="size-6" />} label="Instagram" value={contacts.instagramLabel} />
            <Row
              href={contacts.tiktok || undefined}
              icon={<TikTokIcon className="size-6" />}
              label="TikTok"
              value={contacts.tiktokLabel || "[УКАЗАТЬ ССЫЛКУ]"}
            />
            <Row href={`tel:${contacts.phone}`} icon={<Phone className="size-6" aria-hidden="true" />} label="Телефон" value={contacts.phoneLabel} />
          </div>
        </div>
        <div id="form" className="self-start">
          <LeadForm />
        </div>
      </div>
    </section>
  );
}

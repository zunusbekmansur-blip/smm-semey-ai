import Link from "next/link";
import { siteConfig } from "@/data/site-config";
import { nav, whatsappLink } from "@/lib/site";

export function Footer() {
  const { contacts } = siteConfig;
  const links = [
    { href: whatsappLink(), label: "WhatsApp" },
    { href: contacts.instagram, label: "Instagram" },
    ...(contacts.tiktok ? [{ href: contacts.tiktok, label: "TikTok" }] : []),
    { href: `tel:${contacts.phone}`, label: contacts.phoneLabel },
  ];
  return (
    <footer className="overflow-hidden border-t border-line pt-14">
      <div className="wrap grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <p className="max-w-sm text-lg">
          SMM, контент и AI-решения для бизнеса в Семее и по всему Казахстану.
        </p>
        <nav aria-label="Меню в подвале" className="grid grid-cols-2 gap-x-6 self-start text-muted">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="py-1.5 transition-colors hover:text-white">{n.label}</Link>
          ))}
        </nav>
        <ul className="self-start text-muted">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                className="inline-block py-1.5 transition-colors hover:text-white"
                {...(l.href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="wrap mt-14 flex flex-wrap justify-between gap-x-8 gap-y-1 text-[0.9375rem] text-muted">
        <p>© {new Date().getFullYear()} {siteConfig.name}</p>
        <p>{siteConfig.city}, {siteConfig.country}</p>
      </div>
      <p aria-hidden="true" className="mt-6 -mb-[0.17em] text-center font-display text-[13.6vw] leading-none font-semibold tracking-[-0.06em] whitespace-nowrap text-line select-none">
        SMM Semey AI
      </p>
    </footer>
  );
}

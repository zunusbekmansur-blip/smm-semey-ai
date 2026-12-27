"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/data/site-config";
import { nav, whatsappLink } from "@/lib/site";
import { InstagramIcon, WhatsAppIcon } from "./brand-icons";
import { ButtonLink } from "./button";
import { Logo } from "./logo";

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    const desktop = window.matchMedia("(min-width: 64rem)");
    const onWide = () => desktop.matches && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onWide);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onWide);
    };
  }, [open]);

  const isActive = (href: string) => pathname.startsWith(href.replace(/\/$/, ""));

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg">
      <div className="wrap flex h-18 items-center justify-between gap-6">
        <Link href="/" aria-label="SMM Semey AI, на главную" className="rounded" onClick={() => setOpen(false)}>
          <Logo />
        </Link>
        <nav aria-label="Основное меню" className="hidden items-center gap-7 lg:flex">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={isActive(n.href) ? "page" : undefined}
              className="rounded py-2 text-muted transition-colors hover:text-white aria-[current=page]:text-white"
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hidden lg:block">
          <ButtonLink href="/contacts/#form" className="min-h-11! px-5!">Обсудить проект</ButtonLink>
        </div>
        <button
          ref={toggle}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Закрыть меню" : "Открыть меню"}
          onClick={() => setOpen(!open)}
          className="-mr-2.5 grid size-12 place-items-center rounded lg:hidden"
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="absolute inset-x-0 top-full h-[calc(100dvh-4.5rem)] overflow-y-auto bg-bg lg:hidden"
      >
        <div className="wrap flex min-h-full flex-col justify-between gap-10 py-6">
          <nav aria-label="Мобильное меню">
            {nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                aria-current={isActive(n.href) ? "page" : undefined}
                className="block border-b border-line py-3.5 font-display text-3xl font-medium tracking-tight aria-[current=page]:text-sky"
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="grid gap-3 pb-4">
            <ButtonLink href={whatsappLink()}>
              <WhatsAppIcon className="size-5" /> Написать в WhatsApp
            </ButtonLink>
            <ButtonLink href={siteConfig.contacts.instagram} variant="outline">
              <InstagramIcon className="size-5" /> Instagram
            </ButtonLink>
          </div>
        </div>
      </div>
    </header>
  );
}

import type { Metadata } from "next";
import { siteConfig } from "@/data/site-config";

/** Netlify сам подставляет URL во время сборки */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.URL ||
  "https://smm-semey-ai.netlify.app"
).replace(/\/$/, "");

export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: siteConfig.name,
      locale: "ru_KZ",
      type: "website",
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: siteConfig.name }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/og.jpg"] },
  };
}

export function whatsappLink(text: string = siteConfig.whatsappGreeting) {
  return `https://wa.me/${siteConfig.contacts.whatsapp}?text=${encodeURIComponent(text)}`;
}

export const orderLink = (query: { service?: string; plan?: string }) =>
  `/contacts/?${new URLSearchParams(query as Record<string, string>)}#form`;

export const nav = [
  { href: "/portfolio/", label: "Портфолио" },
  { href: "/services/", label: "Услуги" },
  { href: "/pricing/", label: "Цены" },
  { href: "/cases/", label: "Кейсы" },
  { href: "/about/", label: "О нас" },
  { href: "/contacts/", label: "Контакты" },
];

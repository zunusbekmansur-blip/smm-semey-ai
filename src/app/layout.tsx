import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { MobileBar } from "@/components/mobile-bar";
import { MotionProvider } from "@/components/motion";
import { services } from "@/data/services";
import { siteConfig } from "@/data/site-config";
import { pageMetadata, siteUrl } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  ...pageMetadata(siteConfig.seo.title, siteConfig.seo.description, "/"),
  applicationName: siteConfig.name,
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#111318", colorScheme: "dark", viewportFit: "cover" };

const { contacts } = siteConfig;
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: siteConfig.name,
  description: siteConfig.seo.description,
  url: siteUrl,
  image: `${siteUrl}/og.jpg`,
  telephone: contacts.phone,
  address: { "@type": "PostalAddress", addressLocality: siteConfig.city, addressCountry: "KZ" },
  areaServed: [
    { "@type": "City", name: siteConfig.city },
    { "@type": "Country", name: siteConfig.country },
  ],
  sameAs: [contacts.instagram, contacts.tiktok].filter(Boolean),
  makesOffer: services.map((s) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name: s.title, description: s.description },
  })),
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru" data-scroll-behavior="smooth">
      <body>
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <a href="#main" className="sr-only z-[60] rounded bg-white px-4 py-3 text-bg focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
          Перейти к содержанию
        </a>
        <MotionProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <MobileBar />
        </MotionProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}

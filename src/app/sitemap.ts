import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { nav, siteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", ...nav.map((n) => n.href), ...projects.map((p) => `/portfolio/${p.slug}/`)];
  return pages.map((path) => ({ url: `${siteUrl}${path}` }));
}

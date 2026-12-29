import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n";
import { site } from "@/lib/site";
import { services } from "@/content/services";
import { articles } from "@/content/articles";
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/services", ...services.map((s) => `/services/${s.slug}`), "/plan", "/guide", "/packages", "/about", "/faq", "/contact", "/resources", ...articles.map((a) => `/resources/${a.slug}`), "/privacy", "/terms", "/disclaimer"];
  return paths.flatMap((p) => locales.map((l) => ({ url: `${site.url}/${l}${p}`, priority: p === "" ? 1 : p.split("/").length > 2 ? 0.6 : 0.8, alternates: { languages: Object.fromEntries(locales.map((x) => [x, `${site.url}/${x}${p}`])) } })));
}

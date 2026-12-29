import "server-only";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { cache } from "react";
import { hasLocale, locales, localeTags, localize, type Locale, type Localized } from "./i18n";
import { ui } from "@/content/ui";
import { links, type LinkId } from "@/content/links";
import { site } from "./site";

/** Narrows the [lang] segment or renders the 404 page. */
export function asLocale(v: string): Locale {
  if (!hasLocale(v)) notFound();
  return v;
}
export type Ui = Localized<typeof ui>;
export const getUi = cache((lang: Locale): Ui => localize(ui, lang));

export type ResolvedLink = { id: LinkId; label: string; href: string; en: boolean };
export function getLinks(ids: LinkId[], lang: Locale): ResolvedLink[] {
  return ids.map((id) => {
    const link = links[id];
    const href = typeof link.href === "string" ? link.href : link.href[lang];
    return { id, label: link.label[lang], href, en: lang !== "en" && (("en" in link && link.en === true) || (lang === "ar" && typeof link.href !== "string")) };
  });
}

/** Metadata with canonical, hreflang and Open Graph for one localized path ("" = home). */
export function pageMeta(lang: Locale, path: string, title: string, description: string, image = "/images/montreal-panorama.jpg"): Metadata {
  const full = title.includes(site.name) ? title : `${title} | ${site.name}`;
  return {
    title: { absolute: full }, description,
    alternates: { canonical: `/${lang}${path}`, languages: { ...Object.fromEntries(locales.map((x) => [x, `/${x}${path}`])), "x-default": `/fr${path}` } },
    openGraph: { title: full, description, url: `/${lang}${path}`, siteName: site.name, type: "website", locale: localeTags[lang].replace("-", "_"), images: [{ url: image }] },
    twitter: { card: "summary_large_image", title: full, description, images: [image] },
  };
}

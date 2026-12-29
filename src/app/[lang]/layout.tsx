import type { Metadata, Viewport } from "next";
import { Manrope, Readex_Pro } from "next/font/google";
import { ViewTransition } from "react";
import "../globals.css";
import { dirOf, locales, localeTags } from "@/lib/i18n";
import { asLocale, getUi } from "@/lib/content";
import { site } from "@/lib/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Experience } from "@/components/layout/Experience";

const manrope = Manrope({ subsets: ["latin", "latin-ext"], variable: "--font-manrope" });
const readex = Readex_Pro({ subsets: ["arabic"], variable: "--font-readex", preload: false });

export const dynamicParams = false;
export const generateStaticParams = () => locales.map((lang) => ({ lang }));

export const viewport: Viewport = { themeColor: "#f7f5ef" };
export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const t = getUi(asLocale((await params).lang));
  return { metadataBase: new URL(site.url), title: t.meta.title, description: t.meta.description, applicationName: site.name, authors: [{ name: "AnnakStudio" }] };
}

export default async function LangLayout({ children, params }: LayoutProps<"/[lang]">) {
  const lang = asLocale((await params).lang);
  const t = getUi(lang);
  const at = (p: string) => `/${lang}${p}`;
  const org = {
    "@context": "https://schema.org", "@type": "Organization", name: site.name, url: site.url, email: site.email,
    description: t.meta.description, sameAs: [site.instagram.url], knowsLanguage: ["fr", "en", "ar"],
  };
  return (
    <html lang={localeTags[lang]} dir={dirOf(lang)} className={`${manrope.variable} ${readex.variable}`}>
      <body>
        <a href="#main" className="btn fixed start-4 top-3 z-[60] -translate-y-24 focus:translate-y-0">{t.nav.skip}</a>
        <Experience>
          <Header lang={lang}
            items={[{ href: at("/services"), label: t.nav.services }, { href: at("/guide"), label: t.nav.guide }, { href: at("/packages"), label: t.nav.packages }, { href: at("/resources"), label: t.nav.resources }, { href: at("/about"), label: t.nav.about }, { href: at("/faq"), label: t.nav.faq }]}
            plan={{ href: at("/plan"), label: t.nav.plan }} contact={{ href: at("/contact"), label: t.nav.contact }}
            t={{ label: t.nav.label, home: t.nav.home, open: t.nav.open, close: t.nav.close, language: t.nav.language }} />
          <ViewTransition><main id="main" tabIndex={-1} className="outline-none">{children}</main></ViewTransition>
          <Footer lang={lang} t={t} />
        </Experience>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}

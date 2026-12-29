import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { localize, localeTags } from "@/lib/i18n";
import { asLocale, getLinks, getUi, pageMeta } from "@/lib/content";
import { articles } from "@/content/articles";
import { serviceBySlug } from "@/content/services";
import { ArticleList } from "@/components/ArticleList";
import { OfficialLinks, Words } from "@/components/ui";

export const generateStaticParams = () => articles.map((a) => ({ slug: a.slug }));
export async function generateMetadata({ params }: PageProps<"/[lang]/resources/[slug]">): Promise<Metadata> {
  const p = await params; const lang = asLocale(p.lang); const a = articles.find((x) => x.slug === p.slug);
  return a ? pageMeta(lang, `/resources/${a.slug}`, a.title[lang], a.excerpt[lang], a.image) : {};
}
export default async function ArticlePage({ params }: PageProps<"/[lang]/resources/[slug]">) {
  const p = await params; const lang = asLocale(p.lang); const t = getUi(lang);
  const raw = articles.find((x) => x.slug === p.slug);
  if (!raw) notFound();
  const a = localize(raw, lang);
  const date = new Intl.DateTimeFormat(localeTags[lang], { dateStyle: "long", timeZone: "UTC" }).format(new Date(a.updated));
  const ld = { "@context": "https://schema.org", "@type": "Article", headline: a.title, description: a.excerpt, dateModified: a.updated, inLanguage: localeTags[lang], publisher: { "@type": "Organization", name: "Canavenir" } };
  return (
    <>
      <article>
        <header className="wrap pt-32 pb-12 md:pt-44">
          <Link href={`/${lang}/resources`} className="link font-semibold">{t.resources.all}</Link>
          <Words as="h1" className="display mt-6 max-w-[18ch]">{a.title}</Words>
          <p className="lead mt-7 max-w-[56ch] text-soft">{a.excerpt}</p>
          <p className="mt-5 text-soft"><time dateTime={a.updated}>{date}</time>, {a.minutes} {t.resources.read}</p>
        </header>
        <div className="wrap"><div className="relative aspect-[4/3] overflow-hidden rounded-[2.25rem] bg-mist md:aspect-[21/9]"><Image src={a.image} alt={a.alt} fill preload sizes="(width < 84rem) 96vw, 84rem" className="object-cover" /></div></div>
        <div className="wrap grid gap-16 py-20 lg:grid-cols-[1fr_20rem] lg:gap-24">
          <div className="max-w-[66ch] space-y-12">{a.sections.map((s) => <section key={s.h}><h2 className="heading font-semibold">{s.h}</h2><p className="lead mt-4 text-navy/85">{s.p}</p></section>)}</div>
          <div className="space-y-8 lg:sticky lg:top-28 lg:self-start">
            <OfficialLinks links={getLinks(raw.links, lang)} title={t.services.official} inEnglish={t.services.inEnglish} />
            <p><Link href={`/${lang}/services/${raw.service}`} className="link text-lg font-semibold">{serviceBySlug.get(raw.service)!.title[lang]}</Link></p>
          </div>
        </div>
      </article>
      <section className="wrap border-t border-line pt-16 pb-[clamp(5rem,11vw,10rem)]"><h2 className="title mb-10 font-semibold">{t.resources.more}</h2><ArticleList lang={lang} t={t} except={a.slug} /></section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
    </>
  );
}

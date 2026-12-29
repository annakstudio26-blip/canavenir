import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { localize } from "@/lib/i18n";
import { asLocale, getLinks, getUi, pageMeta } from "@/lib/content";
import { serviceBySlug, services } from "@/content/services";
import { Cta, Faq, OfficialLinks, Words } from "@/components/ui";

export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: PageProps<"/[lang]/services/[slug]">): Promise<Metadata> {
  const p = await params; const lang = asLocale(p.lang); const s = serviceBySlug.get(p.slug);
  return s ? pageMeta(lang, `/services/${s.slug}`, s.title[lang], s.short[lang], s.image) : {};
}
export default async function ServicePage({ params }: PageProps<"/[lang]/services/[slug]">) {
  const p = await params; const lang = asLocale(p.lang); const t = getUi(lang);
  const raw = serviceBySlug.get(p.slug);
  if (!raw) notFound();
  const s = localize(raw, lang);
  const support = s.kind === "support";
  const faqLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: s.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  return (
    <>
      <section className="wrap grid items-center gap-12 pt-32 pb-20 md:grid-cols-[1.45fr_1fr] md:pt-44 lg:gap-24">
        <div>
          <Link href={`/${lang}/services`} className="link font-semibold">{t.services.pageTitle}</Link>
          <Words as="h1" className="display mt-6">{s.title}</Words>
          <p className="lead mt-7 max-w-[56ch] text-soft">{s.intro}</p>
          <div className={`mt-9 max-w-[56ch] rounded-2xl p-5 ${support ? "bg-sage/45" : "bg-mist"}`}>
            <p className="font-semibold">{support ? t.services.support : t.services.guide}</p>
            <p className="mt-1 text-[0.98rem]">{support ? t.services.supportNote : t.services.guideNote}</p>
          </div>
        </div>
        <ViewTransition name={`service-${s.slug}`} share="window-morph">
          <div className="window relative mx-auto w-[min(70vw,24rem)] bg-mist"><Image src={s.image} alt={s.alt} fill preload sizes="(width < 48rem) 70vw, 32vw" className="object-cover" /></div>
        </ViewTransition>
      </section>

      <section className="on-dark section bg-navy text-cream">
        <div className="wrap">
          <Words className="title mb-14">{t.services.steps}</Words>
          <ol className="grid gap-x-16 md:grid-cols-2">
            {s.steps.map((x, i) => (
              <li key={x.title} className="grid grid-cols-[3.5rem_1fr] border-t border-cream/25 py-9">
                <span className="heading font-semibold text-sky tabular-nums">{i + 1}</span>
                <div><h3 className="heading font-semibold">{x.title}</h3><p className="mt-3 max-w-[46ch] text-cream/85">{x.text}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-16 lg:grid-cols-[1.6fr_1fr] lg:gap-24">
          <div><h2 className="title mb-9 font-semibold">{t.services.questions}</h2><Faq items={s.faq} /></div>
          <div className="lg:sticky lg:top-28 lg:self-start"><OfficialLinks links={getLinks(raw.links, lang)} title={t.services.official} note={t.services.officialNote} inEnglish={t.services.inEnglish} /></div>
        </div>
      </section>

      <section className="wrap pb-[clamp(5rem,11vw,10rem)]">
        <div className="grid items-center gap-8 rounded-[2.25rem] bg-sage/45 p-8 md:p-14 lg:grid-cols-[1fr_auto]">
          <div><h2 className="title font-semibold">{t.services.ctaTitle}</h2><p className="mt-4 max-w-[56ch]">{t.services.ctaText}</p></div>
          <Cta href={`/${lang}/contact?service=${s.slug}`} magnetic>{t.cta.write}</Cta>
        </div>
        <h2 className="heading mt-24 mb-6 font-semibold">{t.services.related}</h2>
        <ul className="grid gap-5 md:grid-cols-3">
          {raw.related.map((slug) => { const r = serviceBySlug.get(slug)!; return (
            <li key={slug}><Link href={`/${lang}/services/${slug}`} className="group flex items-center gap-5"><span className="window relative w-20 shrink-0 bg-mist"><Image src={r.image} alt="" fill sizes="80px" className="object-cover transition-transform duration-700 group-hover:scale-110" /></span><span className="text-lg leading-snug font-semibold underline-offset-4 group-hover:underline">{r.title[lang]}</span></Link></li>
          ); })}
        </ul>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd).replace(/</g, "\\u003c") }} />
    </>
  );
}

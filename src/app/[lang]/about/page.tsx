import type { Metadata } from "next";
import { Check, X } from "lucide-react";
import { asLocale, getLinks, getUi, pageMeta } from "@/lib/content";
import { site } from "@/lib/site";
import { OfficialLinks, WindowImage, Words } from "@/components/ui";
import { Closing } from "@/components/Closing";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const lang = asLocale((await params).lang); const t = getUi(lang);
  return pageMeta(lang, "/about", t.nav.about, t.about.lead);
}
export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const lang = asLocale((await params).lang); const t = getUi(lang);
  return (
    <>
      <section className="wrap grid items-center gap-14 pt-36 pb-24 md:pt-44 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
        <div><Words as="h1" className="display">{t.about.title}</Words><p className="lead mt-8 max-w-[52ch] text-soft">{t.about.lead}</p></div>
        <div className="flex justify-center gap-5">
          <WindowImage src="/images/plateau.jpg" alt={t.closing.imageAlt} sizes="(width < 64rem) 42vw, 19vw" className="w-[min(42vw,16rem)]" priority />
          <WindowImage src="/images/first-home.jpg" alt="" sizes="(width < 64rem) 42vw, 19vw" className="mt-16 w-[min(42vw,16rem)]" priority delay={0.15} />
        </div>
      </section>
      <section className="section on-dark bg-navy text-cream">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <Words className="title">{t.about.whyTitle}</Words>
          <div className="space-y-7 text-[clamp(1.25rem,1rem+0.9vw,1.75rem)] leading-normal">{t.about.why.map((p) => <p key={p}>{p}</p>)}</div>
        </div>
      </section>
      <section className="section">
        <div className="wrap grid gap-14 md:grid-cols-2 md:gap-20">
          <div><h2 className="title mb-8 font-semibold">{t.about.doTitle}</h2><ul className="border-t border-line">{t.about.does.map((x) => <li key={x} className="flex gap-4 border-b border-line py-5 text-lg leading-snug"><Check className="shrink-0 text-sage-deep" size={24} aria-hidden="true" />{x}</li>)}</ul></div>
          <div><h2 className="title mb-8 font-semibold">{t.about.dontTitle}</h2><ul className="border-t border-line">{t.about.donts.map((x) => <li key={x} className="flex gap-4 border-b border-line py-5 text-lg leading-snug"><X className="shrink-0 text-maple" size={24} aria-hidden="true" />{x}</li>)}</ul></div>
        </div>
        <div className="wrap mt-12"><OfficialLinks links={getLinks(["consultant", "unauthorized"], lang)} title={t.services.official} inEnglish={t.services.inEnglish} /></div>
      </section>
      <section className="wrap grid gap-14 pb-[clamp(5rem,11vw,10rem)] md:grid-cols-2 md:gap-20">
        <div><h2 className="title mb-6 font-semibold">{t.about.teamTitle}</h2><p className="rounded-3xl border-2 border-dashed border-soft/60 p-7 text-soft">{t.about.teamPlaceholder}</p></div>
        <div><h2 className="title mb-6 font-semibold">{t.about.followTitle}</h2><p className="lead text-soft">{t.about.followText}</p>
          <p className="mt-6 flex flex-wrap gap-x-7 gap-y-2 text-lg font-semibold" dir="ltr">{[site.instagram, site.creator].map((x) => <a key={x.handle} className="link" href={x.url} target="_blank" rel="noopener noreferrer">@{x.handle}</a>)}</p></div>
      </section>
      <Closing lang={lang} t={t} />
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { localize } from "@/lib/i18n";
import { asLocale, getLinks, getUi, pageMeta } from "@/lib/content";
import { stages, tasks } from "@/content/planner";
import { Cta, PageHead, WindowImage } from "@/components/ui";
import { Closing } from "@/components/Closing";

export async function generateMetadata({ params }: PageProps<"/[lang]/guide">): Promise<Metadata> {
  const lang = asLocale((await params).lang); const t = getUi(lang);
  return pageMeta(lang, "/guide", t.guide.title, t.guide.lead);
}
export default async function GuidePage({ params }: PageProps<"/[lang]/guide">) {
  const lang = asLocale((await params).lang); const t = getUi(lang);
  const list = localize(stages, lang);
  return (
    <>
      <PageHead title={t.guide.title} lead={t.guide.lead}>
        <nav aria-label={t.guide.contents} className="mt-10"><ol className="flex flex-wrap gap-2.5">{list.map((s, i) => <li key={s.id}><a href={`#${s.id}`} className="choice"><span className="text-sky-deep tabular-nums">{i + 1}</span>{s.title}</a></li>)}</ol></nav>
      </PageHead>
      <div className="wrap">
        {list.map((s, i) => (
          <section key={s.id} id={s.id} className="grid gap-10 border-t border-line py-16 md:py-24 lg:grid-cols-[20rem_1fr] lg:gap-20">
            <div><WindowImage src={s.image} alt={s.alt} sizes="(width < 64rem) 45vw, 20vw" className="w-44 lg:sticky lg:top-28 lg:w-full" /></div>
            <div>
              <h2 className="title font-semibold"><span className="me-4 text-[0.6em] text-sky-deep tabular-nums">{i + 1}</span>{s.title}</h2>
              <p className="lead mt-5 max-w-[56ch] text-soft">{s.text}</p>
              <ul className="mt-10">
                {tasks.filter((x) => x.stage === s.id).map((x) => {
                  const link = x.link ? getLinks([x.link], lang)[0] : null;
                  return (
                    <li key={x.id} className="border-t border-line py-6">
                      <h3 className="text-xl leading-snug font-semibold">{x.title[lang]}</h3>
                      <p className="mt-2 max-w-[62ch] text-soft">{x.text[lang]}</p>
                      {x.service || link ? <p className="mt-3 flex flex-wrap gap-x-6 gap-y-1.5 text-[0.98rem] font-semibold">
                        {x.service ? <Link className="link" href={`/${lang}/services/${x.service}`}>{t.guide.learn}<span className="sr-only"> : {x.title[lang]}</span></Link> : null}
                        {link ? <a className="link" href={link.href} target="_blank" rel="noopener noreferrer">{link.label}{link.en ? ` (${t.services.inEnglish})` : ""}</a> : null}
                      </p> : null}
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>
        ))}
        <div className="on-dark mb-24 grid items-center gap-8 rounded-[2.25rem] bg-navy p-8 text-cream md:p-14 lg:grid-cols-[1fr_auto]">
          <p className="heading max-w-[34ch] font-semibold">{t.guide.personal}</p><Cta href={`/${lang}/plan`} variant="light" magnetic>{t.cta.personalPlan}</Cta>
        </div>
      </div>
      <Closing lang={lang} t={t} />
    </>
  );
}

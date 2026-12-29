import type { Metadata } from "next";
import { localize } from "@/lib/i18n";
import { asLocale, getUi, pageMeta } from "@/lib/content";
import { site, whatsappLink } from "@/lib/site";
import { services } from "@/content/services";
import { packages } from "@/content/packages";
import { cities, planUi, provinces, tasks } from "@/content/planner";
import { ContactForm } from "@/components/ContactForm";
import { Cta, PageHead } from "@/components/ui";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const lang = asLocale((await params).lang); const t = getUi(lang);
  return pageMeta(lang, "/contact", t.contact.title, t.contact.lead);
}
export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const lang = asLocale((await params).lang); const t = getUi(lang); const wa = whatsappLink(t.contact.subject);
  return (
    <>
      <PageHead title={t.contact.title} lead={t.contact.lead} />
      <div className="wrap grid gap-14 pb-[clamp(5rem,11vw,10rem)] lg:grid-cols-[1.9fr_1fr] lg:gap-20">
        <ContactForm lang={lang} email={site.email} t={t.contact}
          services={services.map((s) => ({ slug: s.slug, title: s.title[lang] }))} packages={packages.map((p) => ({ id: p.id, name: p.name[lang] }))}
          plan={{ title: planUi.title[lang], cities: localize(cities, lang) as Record<string, string>, provinces: Object.fromEntries(provinces.map((p) => [p.id, p.label[lang]])), tasks: tasks.map((x) => ({ id: x.id, title: x.title[lang], when: x.when })) }} />
        <aside>
          <h2 className="heading font-semibold">{t.contact.directTitle}</h2>
          <dl className="mt-7 border-t border-line [&>div]:border-b [&>div]:border-line [&>div]:py-5">
            <div><dt className="text-soft">{t.contact.email}</dt><dd className="mt-1 text-lg font-semibold break-words"><a className="link" href={`mailto:${site.email}`}>{site.email}</a></dd></div>
            <div id="whatsapp"><dt className="text-soft">WhatsApp</dt><dd className="mt-1 text-lg font-semibold">{wa ? <a className="link" href={wa} target="_blank" rel="noopener noreferrer">{t.cta.whatsapp}</a> : <span className="font-medium">{t.contact.whatsappPending}</span>}</dd></div>
            <div><dt className="text-soft">Instagram</dt><dd className="mt-1 space-y-1 text-lg font-semibold" dir="ltr">{[site.instagram, site.creator].map((x) => <a key={x.handle} className="link block w-fit rtl:ms-auto" href={x.url} target="_blank" rel="noopener noreferrer">@{x.handle}</a>)}</dd></div>
          </dl>
          {site.bookingUrl ? <div className="mt-8"><Cta href={site.bookingUrl}>{t.cta.consult}</Cta></div> : null}
          <p className="mt-8 text-[0.95rem] text-soft">{t.footer.disclaimer}</p>
        </aside>
      </div>
    </>
  );
}

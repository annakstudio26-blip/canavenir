import type { Metadata } from "next";
import { localize } from "@/lib/i18n";
import { asLocale, getLinks, getUi, pageMeta } from "@/lib/content";
import { faq } from "@/content/faq";
import { Faq, OfficialLinks, PageHead } from "@/components/ui";
import { Closing } from "@/components/Closing";

export async function generateMetadata({ params }: PageProps<"/[lang]/faq">): Promise<Metadata> {
  const lang = asLocale((await params).lang); const t = getUi(lang);
  return pageMeta(lang, "/faq", t.faq.title, t.faq.lead);
}
export default async function FaqPage({ params }: PageProps<"/[lang]/faq">) {
  const lang = asLocale((await params).lang); const t = getUi(lang); const groups = localize(faq, lang);
  const ld = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: groups.flatMap((g) => g.items).map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  return (
    <>
      <PageHead title={t.faq.title} lead={t.faq.lead} />
      <div className="wrap space-y-20 pb-[clamp(5rem,11vw,10rem)]">
        {groups.map((g) => <section key={g.id} id={g.id} className="grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16"><h2 className="heading font-semibold">{g.title}</h2><Faq items={g.items} /></section>)}
        <OfficialLinks links={getLinks(["settle", "freeServices", "quebecSettle", "consultant"], lang)} title={t.services.official} note={t.services.officialNote} inEnglish={t.services.inEnglish} />
      </div>
      <Closing lang={lang} t={t} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
    </>
  );
}

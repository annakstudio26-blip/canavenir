import { localize, type Locale } from "@/lib/i18n";
import { getLinks, getUi } from "@/lib/content";
import { legal, type LegalId } from "@/content/legal";
import { OfficialLinks, PageHead } from "./ui";

export function LegalPage({ id, lang }: { id: LegalId; lang: Locale }) {
  const t = getUi(lang); const doc = localize(legal[id], lang);
  return (
    <>
      <PageHead title={doc.title} />
      <div className="wrap max-w-[72ch]! space-y-12 pb-[clamp(5rem,11vw,10rem)] lg:ms-[max(3rem,calc((100vw-84rem)/2))]">
        <p className="rounded-2xl border-2 border-dashed border-soft/60 p-5 text-soft">{t.legalNote}</p>
        {doc.sections.map((s) => <section key={s.h}><h2 className="heading font-semibold">{s.h}</h2><p className="lead mt-3 text-soft">{s.p}</p></section>)}
        {id === "disclaimer" ? <OfficialLinks links={getLinks(["consultant", "unauthorized", "settle"], lang)} title={t.services.official} inEnglish={t.services.inEnglish} /> : null}
      </div>
    </>
  );
}

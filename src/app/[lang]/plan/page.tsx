import type { Metadata } from "next";
import { localize, localeTags } from "@/lib/i18n";
import { asLocale, getLinks, getUi, pageMeta } from "@/lib/content";
import { cities, planUi, provinces, questions, stages, tasks } from "@/content/planner";
import { PageHead } from "@/components/ui";
import { Planner } from "@/components/plan/Planner";

export async function generateMetadata({ params }: PageProps<"/[lang]/plan">): Promise<Metadata> {
  const lang = asLocale((await params).lang);
  return pageMeta(lang, "/plan", planUi.title[lang], planUi.lead[lang]);
}
export default async function PlanPage({ params }: PageProps<"/[lang]/plan">) {
  const lang = asLocale((await params).lang); const t = getUi(lang);
  return (
    <>
      <div className="no-print"><PageHead title={planUi.title[lang]} lead={planUi.lead[lang]} /></div>
      <div className="wrap pb-[clamp(5rem,11vw,10rem)]">
        <Planner base={`/${lang}`} locale={localeTags[lang]} data={{
          ui: localize(planUi, lang), questions: localize(questions, lang), provinces: localize(provinces, lang), cities: localize(cities, lang) as Record<string, string>,
          stages: localize(stages, lang).map(({ id, title, from, to }) => ({ id, title, from, to })),
          tasks: tasks.map((x) => ({ id: x.id, stage: x.stage, title: x.title[lang], text: x.text[lang], when: x.when, service: x.service, link: x.link ? getLinks([x.link], lang).map(({ href, label }) => ({ href, label }))[0] : undefined })),
          cta: t.cta.personalPlan, loading: t.loading,
        }} />
      </div>
    </>
  );
}

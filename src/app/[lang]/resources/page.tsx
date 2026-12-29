import type { Metadata } from "next";
import { asLocale, getUi, pageMeta } from "@/lib/content";
import { ArticleList } from "@/components/ArticleList";
import { PageHead } from "@/components/ui";
import { Closing } from "@/components/Closing";

export async function generateMetadata({ params }: PageProps<"/[lang]/resources">): Promise<Metadata> {
  const lang = asLocale((await params).lang); const t = getUi(lang);
  return pageMeta(lang, "/resources", t.resources.pageTitle, t.resources.pageLead);
}
export default async function ResourcesPage({ params }: PageProps<"/[lang]/resources">) {
  const lang = asLocale((await params).lang); const t = getUi(lang);
  return (<><PageHead title={t.resources.pageTitle} lead={t.resources.pageLead} /><div className="wrap pb-[clamp(5rem,11vw,10rem)]"><ArticleList lang={lang} t={t} /></div><Closing lang={lang} t={t} /></>);
}

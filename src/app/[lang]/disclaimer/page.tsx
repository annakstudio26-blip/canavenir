import type { Metadata } from "next";
import { asLocale, pageMeta } from "@/lib/content";
import { legal } from "@/content/legal";
import { LegalPage } from "@/components/LegalPage";

export async function generateMetadata({ params }: PageProps<"/[lang]/disclaimer">): Promise<Metadata> {
  const lang = asLocale((await params).lang);
  return pageMeta(lang, "/disclaimer", legal.disclaimer.title[lang], legal.disclaimer.sections[0].p[lang]);
}
export default async function Page({ params }: PageProps<"/[lang]/disclaimer">) {
  return <LegalPage id="disclaimer" lang={asLocale((await params).lang)} />;
}

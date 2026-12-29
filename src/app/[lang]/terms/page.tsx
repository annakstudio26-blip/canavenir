import type { Metadata } from "next";
import { asLocale, pageMeta } from "@/lib/content";
import { legal } from "@/content/legal";
import { LegalPage } from "@/components/LegalPage";

export async function generateMetadata({ params }: PageProps<"/[lang]/terms">): Promise<Metadata> {
  const lang = asLocale((await params).lang);
  return pageMeta(lang, "/terms", legal.terms.title[lang], legal.terms.sections[0].p[lang]);
}
export default async function Page({ params }: PageProps<"/[lang]/terms">) {
  return <LegalPage id="terms" lang={asLocale((await params).lang)} />;
}

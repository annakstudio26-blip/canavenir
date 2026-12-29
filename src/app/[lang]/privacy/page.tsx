import type { Metadata } from "next";
import { asLocale, pageMeta } from "@/lib/content";
import { legal } from "@/content/legal";
import { LegalPage } from "@/components/LegalPage";

export async function generateMetadata({ params }: PageProps<"/[lang]/privacy">): Promise<Metadata> {
  const lang = asLocale((await params).lang);
  return pageMeta(lang, "/privacy", legal.privacy.title[lang], legal.privacy.sections[0].p[lang]);
}
export default async function Page({ params }: PageProps<"/[lang]/privacy">) {
  return <LegalPage id="privacy" lang={asLocale((await params).lang)} />;
}

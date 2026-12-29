import type { Metadata } from "next";
import { localize } from "@/lib/i18n";
import { asLocale, getUi, pageMeta } from "@/lib/content";
import { services } from "@/content/services";
import { PageHead } from "@/components/ui";
import { ServiceWall } from "@/components/ServiceWall";
import { Closing } from "@/components/Closing";

export async function generateMetadata({ params }: PageProps<"/[lang]/services">): Promise<Metadata> {
  const lang = asLocale((await params).lang); const t = getUi(lang);
  return pageMeta(lang, "/services", t.services.pageTitle, t.services.pageLead);
}
export default async function ServicesPage({ params }: PageProps<"/[lang]/services">) {
  const lang = asLocale((await params).lang); const t = getUi(lang);
  return (
    <>
      <PageHead title={t.services.pageTitle} lead={t.services.pageLead} />
      <section className="wrap pb-[clamp(5rem,11vw,10rem)]">
        <ServiceWall base={`/${lang}/services`} t={t.services} items={localize(services, lang).map(({ slug, title, short, image, alt, kind }) => ({ slug, title, short, image, alt, kind }))} />
      </section>
      <Closing lang={lang} t={t} />
    </>
  );
}

import type { Metadata } from "next";
import { Check, Minus } from "lucide-react";
import { localize } from "@/lib/i18n";
import { asLocale, getUi, pageMeta } from "@/lib/content";
import { comparison, packages } from "@/content/packages";
import { PackageCards } from "@/components/PackageCards";
import { PageHead, Words } from "@/components/ui";
import { Closing } from "@/components/Closing";

export async function generateMetadata({ params }: PageProps<"/[lang]/packages">): Promise<Metadata> {
  const lang = asLocale((await params).lang); const t = getUi(lang);
  return pageMeta(lang, "/packages", t.packages.pageTitle, t.packages.lead);
}
export default async function PackagesPage({ params }: PageProps<"/[lang]/packages">) {
  const lang = asLocale((await params).lang); const t = getUi(lang);
  const cell = { yes: t.packages.included, no: t.packages.notIncluded, request: t.packages.onRequest };
  return (
    <>
      <PageHead title={t.packages.title} lead={t.packages.lead} />
      <div className="wrap">
        <PackageCards lang={lang} t={t} heading="h2" />
        <p className="mt-8 max-w-[75ch] rounded-2xl bg-mist p-5">{t.packages.draft}</p>
      </div>
      <section id="compare" className="section">
        <div className="wrap">
          <Words className="title mb-10">{t.packages.compare}</Words>
          <div className="-mx-5 overflow-x-auto px-5" tabIndex={0} role="region" aria-label={t.packages.compare}>
            <table className="w-full min-w-[46rem] border-collapse text-start">
              <thead><tr className="border-b-2 border-navy"><th scope="col" className="w-2/5 py-5 pe-4 text-start font-normal text-soft">{t.packages.feature}</th>{localize(packages, lang).map((p) => <th key={p.id} scope="col" className="py-5 pe-4 text-start align-bottom text-lg leading-snug font-semibold">{p.name}</th>)}</tr></thead>
              <tbody>{localize(comparison, lang).map((r) => (
                <tr key={r.label} className="border-b border-line"><th scope="row" className="py-4.5 pe-4 text-start font-medium">{r.label}</th>
                  {r.cells.map((c, i) => <td key={i} className="py-4.5 pe-4"><span className={`inline-flex items-center gap-2 ${c === "yes" ? "font-medium" : "text-soft"}`}>{c === "yes" ? <Check size={18} className="text-sage-deep" aria-hidden="true" /> : c === "no" ? <Minus size={18} aria-hidden="true" /> : null}{cell[c]}</span></td>)}</tr>
              ))}</tbody>
            </table>
          </div>
        </div>
      </section>
      <Closing lang={lang} t={t} />
    </>
  );
}

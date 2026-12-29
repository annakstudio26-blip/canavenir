import type { Locale } from "@/lib/i18n";
import { localize } from "@/lib/i18n";
import type { Ui } from "@/lib/content";
import { packages } from "@/content/packages";
import { Check } from "lucide-react";
import { Cta } from "./ui";

export function PackageCards({ lang, t, heading: H = "h3" }: { lang: Locale; t: Ui; heading?: "h2" | "h3" }) {
  return (
    <div className="grid gap-5 lg:grid-cols-3 lg:items-center">
      {localize(packages, lang).map((p) => (
        <article key={p.id} className={`flex flex-col rounded-[2.25rem] p-8 md:p-10 ${p.featured ? "on-dark bg-navy text-cream lg:min-h-[37rem]" : "bg-paper lg:min-h-[33rem]"}`}>
          <H className="heading font-semibold">{p.name}</H>
          <p className={`mt-3 ${p.featured ? "text-cream/85" : "text-soft"}`}>{p.forWho}</p>
          <p className={`mt-7 text-xl font-semibold ${p.featured ? "text-sky" : "text-sky-deep"}`}>{p.price ?? t.packages.price}</p>
          <ul className="mt-7 mb-10 space-y-3.5">
            {p.highlights.map((h) => <li key={h} className="flex gap-3 leading-snug"><Check size={20} className={`mt-0.5 shrink-0 ${p.featured ? "text-sage" : "text-sage-deep"}`} aria-hidden="true" />{h}</li>)}
          </ul>
          <div className="mt-auto"><Cta href={`/${lang}/contact?package=${p.id}`} variant={p.featured ? "light" : "line"}>{t.packages.ask}<span className="sr-only"> : {p.name}</span></Cta></div>
        </article>
      ))}
    </div>
  );
}

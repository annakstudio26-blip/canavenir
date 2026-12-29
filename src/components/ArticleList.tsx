import Image from "next/image";
import Link from "next/link";
import { localize, type Locale } from "@/lib/i18n";
import type { Ui } from "@/lib/content";
import { articles } from "@/content/articles";

export function ArticleList({ lang, t, limit, except }: { lang: Locale; t: Ui; limit?: number; except?: string }) {
  const list = localize(articles, lang).filter((a) => a.slug !== except).slice(0, limit);
  return (
    <ul className={`grid gap-x-6 gap-y-12 ${list.length % 2 === 0 ? "md:grid-cols-2" : "md:grid-cols-3"}`}>
      {list.map((a) => (
        <li key={a.slug}>
          <Link href={`/${lang}/resources/${a.slug}`} className="group block">
            <span className="relative block aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-mist"><Image src={a.image} alt={a.alt} fill sizes="(width < 48rem) 100vw, 42vw" className="object-cover transition-transform duration-[1.2s] ease-glide group-hover:scale-105" /></span>
            <span className="heading mt-6 block font-semibold decoration-2 underline-offset-[0.22em] group-hover:underline">{a.title}</span>
            <span className="mt-2.5 block max-w-[48ch] text-soft">{a.excerpt}</span>
            <span className="mt-2.5 block text-[0.95rem] text-soft">{a.minutes} {t.resources.read}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

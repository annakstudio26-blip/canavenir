import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { localize, localeTags } from "@/lib/i18n";
import { asLocale, getUi, pageMeta } from "@/lib/content";
import { site } from "@/lib/site";
import { services } from "@/content/services";
import { cities, featuredCities, stages, tasks } from "@/content/planner";
import { Hero } from "@/components/home/Hero";
import { ServiceExplorer } from "@/components/home/ServiceExplorer";
import { Roadmap } from "@/components/home/Roadmap";
import { PackageCards } from "@/components/PackageCards";
import { ArticleList } from "@/components/ArticleList";
import { Closing } from "@/components/Closing";
import { Cta, WindowImage, Words } from "@/components/ui";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const lang = asLocale((await params).lang);
  const t = getUi(lang);
  return pageMeta(lang, "", t.meta.title, t.meta.description);
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const lang = asLocale((await params).lang);
  const t = getUi(lang);
  const at = (p: string) => `/${lang}${p}`;
  const followers = new Intl.NumberFormat(localeTags[lang]).format(site.instagram.followers);
  const explorer = localize(services, lang).map((s) => ({ slug: s.slug, href: at(`/services/${s.slug}`), title: s.title, short: s.short, image: s.image, tag: s.kind === "support" ? t.services.support : t.services.guide }));
  const roadmap = localize(stages, lang).map((s) => ({ id: s.id, title: s.title, text: s.text, image: s.image, alt: s.alt, tasks: tasks.filter((x) => x.stage === s.id && !x.when).slice(0, 3).map((x) => x.title[lang]) }));

  return (
    <>
      <Hero t={t.hero} locale={localeTags[lang]}>
        <Cta href={at("/services")} magnetic>{t.cta.services}</Cta>
        <Cta href={at("/plan")} variant="line">{t.cta.plan}</Cta>
      </Hero>

      <section className="section">
        <div className="wrap grid gap-16 lg:grid-cols-[1fr_1.5fr] lg:gap-24">
          <WindowImage src="/images/arrivals.jpg" alt={t.intro.imageAlt} sizes="(width < 64rem) 70vw, 34vw" className="w-[min(70vw,26rem)] max-lg:order-2 max-lg:mx-auto" />
          <div className="self-center">
            <Words className="title">{t.intro.title}</Words>
            <p className="lead mt-7 max-w-[56ch] text-soft">{t.intro.text}</p>
            <dl className="mt-12 grid gap-8 sm:grid-cols-3">
              {t.intro.pillars.map((p) => <div key={p.title}><dt className="text-xl font-semibold">{p.title}</dt><dd className="mt-2 text-[0.98rem] text-soft">{p.text}</dd></div>)}
            </dl>
            <p className="mt-12"><a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="link font-semibold"><bdi>{followers}+</bdi> {t.intro.community}</a></p>
          </div>
        </div>
      </section>

      <section className="section pt-0!">
        <div className="wrap">
          <div className="mb-14 grid gap-6 md:grid-cols-[1.6fr_1fr] md:items-end">
            <Words className="title max-w-[14ch]">{t.services.title}</Words>
            <p className="lead text-soft">{t.services.lead}</p>
          </div>
          <ServiceExplorer items={explorer} />
        </div>
      </section>

      <section className="pb-[clamp(5rem,11vw,10rem)]" aria-labelledby="cities">
        <div className="wrap mb-12 grid gap-6 md:grid-cols-[1.6fr_1fr] md:items-end">
          <Words id="cities" className="title">{t.cities.title}</Words>
          <p className="lead text-soft">{t.cities.text}</p>
        </div>
        <div className="on-dark flex flex-col gap-2 px-2 md:h-[min(78vh,44rem)] md:flex-row">
          {localize(featuredCities, lang).map((c) => (
            <Link key={c.id} href={at(`/plan?city=${c.id}`)} className="group relative flex min-h-72 grow basis-0 items-end overflow-hidden rounded-[2rem] text-white transition-[flex-grow] duration-700 ease-glide md:hover:grow-[1.9] md:focus-visible:grow-[1.9]">
              <Image src={c.image} alt={c.alt} fill sizes="(width < 48rem) 100vw, 60vw" className="object-cover transition-transform duration-[1.4s] ease-glide group-hover:scale-105" />
              <span className="absolute inset-0 bg-linear-to-t from-navy-deep/85 via-navy-deep/15 to-transparent" />
              <span className="relative p-7 md:w-88 md:p-9">
                <span className="title block font-semibold">{cities[c.id][lang]}</span>
                <span className="mt-2 block max-w-[30ch] text-white/90">{c.text}</span>
                <span className="mt-4 inline-block font-semibold underline decoration-white/50 decoration-[1.5px] underline-offset-[0.3em] group-hover:decoration-white">{t.cta.plan}</span>
              </span>
            </Link>
          ))}
        </div>
        <div className="wrap mt-8 text-center"><Link href={at("/plan")} className="link font-semibold">{t.cities.other}</Link></div>
      </section>

      <section className="on-dark bg-navy pt-[clamp(5rem,11vw,10rem)] pb-[clamp(4rem,8vw,7rem)] text-cream">
        <div className="wrap">
          <Words className="display mb-6 max-w-[16ch] lg:mb-16">{t.roadmap.title}</Words>
          <Roadmap stages={roadmap} />
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Cta href={at("/plan")} variant="light" magnetic>{t.cta.personalPlan}</Cta>
            <Cta href={at("/guide")} variant="line">{t.cta.guide}</Cta>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="mb-14 max-w-3xl">
            <Words className="title">{t.packages.title}</Words>
            <p className="lead mt-5 text-soft">{t.packages.lead}</p>
          </div>
          <PackageCards lang={lang} t={t} />
          <div className="mt-8 flex flex-wrap items-start justify-between gap-6">
            <p className="max-w-[70ch] text-[0.95rem] text-soft">{t.packages.draft}</p>
            <Link href={at("/packages#compare")} className="link font-semibold">{t.packages.see}</Link>
          </div>
        </div>
      </section>

      <section className="section pt-0!">
        <div className="wrap">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <Words className="title max-w-[18ch]">{t.resources.title}</Words>
            <Link href={at("/resources")} className="link font-semibold">{t.resources.all}</Link>
          </div>
          <ArticleList lang={lang} t={t} limit={3} />
        </div>
      </section>

      <Closing lang={lang} t={t} />
    </>
  );
}

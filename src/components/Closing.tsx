import type { Locale } from "@/lib/i18n";
import type { Ui } from "@/lib/content";
import { site, whatsappLink } from "@/lib/site";
import { Cta, WindowImage, Words } from "./ui";

/** Final call to action shared by most pages. */
export function Closing({ lang, t, title, text }: { lang: Locale; t: Ui; title?: string; text?: string }) {
  const wa = whatsappLink(t.contact.subject);
  return (
    <section className="section bg-mist">
      <div className="wrap grid items-center gap-14 md:grid-cols-[1.5fr_1fr]">
        <div>
          <Words className="title max-w-[17ch]">{title ?? t.closing.title}</Words>
          <p className="lead mt-6 max-w-[48ch] text-soft">{text ?? t.closing.text}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Cta href={site.bookingUrl ?? `/${lang}/contact`} magnetic>{t.cta.consult}</Cta>
            {wa ? <Cta href={wa} variant="line">{t.cta.whatsapp}</Cta> : <Cta href={`/${lang}/plan`} variant="line">{t.cta.plan}</Cta>}
          </div>
        </div>
        <WindowImage src="/images/plateau.jpg" alt={t.closing.imageAlt} sizes="(width < 48rem) 60vw, 26vw" className="mx-auto w-[min(62vw,20rem)]" />
      </div>
    </section>
  );
}

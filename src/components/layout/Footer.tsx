import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import type { Ui } from "@/lib/content";
import { site, whatsappLink } from "@/lib/site";
import { Logo } from "./Logo";

export function Footer({ lang, t }: { lang: Locale; t: Ui }) {
  const at = (p: string) => `/${lang}${p}`;
  const wa = whatsappLink(t.contact.subject);
  const item = "inline-block py-1.5 text-cream/85 transition-colors hover:text-cream";
  return (
    <footer className="on-dark bg-navy text-cream">
      <div className="wrap pt-20 pb-10 md:pt-28">
        <p className="display max-w-[15ch] font-semibold">{t.footer.closing}</p>
        <div className="mt-16 grid gap-12 border-t border-cream/20 pt-12 md:mt-24 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-[36ch] text-cream/85">{t.footer.about}</p>
          </div>
          <nav aria-label={t.footer.explore}>
            <h2 className="mb-3 font-semibold">{t.footer.explore}</h2>
            <ul>
              <li><Link className={item} href={at("/services")}>{t.nav.services}</Link></li>
              <li><Link className={item} href={at("/guide")}>{t.nav.guide}</Link></li>
              <li><Link className={item} href={at("/plan")}>{t.nav.plan}</Link></li>
              <li><Link className={item} href={at("/packages")}>{t.nav.packages}</Link></li>
              <li><Link className={item} href={at("/resources")}>{t.nav.resources}</Link></li>
            </ul>
          </nav>
          <nav aria-label={t.footer.company}>
            <h2 className="mb-3 font-semibold">{t.footer.company}</h2>
            <ul>
              <li><Link className={item} href={at("/about")}>{t.nav.about}</Link></li>
              <li><Link className={item} href={at("/faq")}>{t.nav.faq}</Link></li>
              <li><Link className={item} href={at("/privacy")}>{t.footer.privacy}</Link></li>
              <li><Link className={item} href={at("/terms")}>{t.footer.terms}</Link></li>
              <li><Link className={item} href={at("/disclaimer")}>{t.footer.legal}</Link></li>
            </ul>
          </nav>
          <div>
            <h2 className="mb-3 font-semibold">{t.footer.follow}</h2>
            <ul>
              <li><Link className={item} href={at("/contact")}>{t.nav.contact}</Link></li>
              <li><a className={item} href={`mailto:${site.email}`}>{site.email}</a></li>
              <li><a className={item} href={site.instagram.url} target="_blank" rel="noopener noreferrer">Instagram</a></li>
              <li>{wa ? <a className={item} href={wa} target="_blank" rel="noopener noreferrer">WhatsApp</a> : <Link className={item} href={at("/contact#whatsapp")}>WhatsApp</Link>}</li>
            </ul>
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-4 border-t border-cream/20 pt-8 text-[0.95rem] text-cream/80 md:flex-row md:justify-between md:gap-16">
          <p className="max-w-[78ch]">{t.footer.disclaimer}</p>
          <p className="shrink-0">© {new Date().getFullYear()} Canavenir<br />{t.footer.credit}</p>
        </div>
      </div>
    </footer>
  );
}

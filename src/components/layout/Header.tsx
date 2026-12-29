"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { Menu, X } from "lucide-react";
import { locales, localeNames, type Locale } from "@/lib/i18n";
import { Logo } from "./Logo";

type Item = { href: string; label: string };
type Props = {
  lang: Locale; items: Item[]; plan: Item; contact: Item;
  t: { label: string; home: string; open: string; close: string; language: string };
};

function LanguageSwitch({ lang, label, className = "" }: { lang: Locale; label: string; className?: string }) {
  const path = usePathname();
  const rest = path.replace(/^\/(fr|en|ar)(?=\/|$)/, "");
  return (
    <div role="group" aria-label={label} className={`flex items-center gap-0.5 ${className}`}>
      {locales.map((x) => (
        <Link key={x} href={`/${x}${rest}`} hrefLang={x} lang={x} aria-label={localeNames[x]} aria-current={x === lang ? "true" : undefined} scroll={false} prefetch={false}
          className={`grid h-9 min-w-9 place-items-center rounded-full px-2 text-sm font-semibold transition-colors ${x === lang ? "bg-navy text-cream" : "text-soft hover:text-navy"}`}>
          {x === "ar" ? "ع" : x.toUpperCase()}
        </Link>
      ))}
    </div>
  );
}

export function Header({ lang, items, plan, contact, t }: Props) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    if (!open) return;
    const button = toggle.current;
    document.documentElement.style.overflow = "hidden";
    window.dispatchEvent(new CustomEvent("canavenir:scroll", { detail: false }));
    panel.current?.querySelector("a")?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key !== "Tab" || !panel.current || !button) return;
      const stops = [button, ...panel.current.querySelectorAll<HTMLElement>("a")];
      const i = stops.indexOf(document.activeElement as HTMLElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); stops[stops.length - 1].focus(); }
      else if (!e.shiftKey && i === stops.length - 1) { e.preventDefault(); stops[0].focus(); }
    };
    window.addEventListener("keydown", key);
    const wide = window.matchMedia("(width >= 72rem)");
    const close = () => wide.matches && setOpen(false);
    wide.addEventListener("change", close);
    return () => {
      document.documentElement.style.overflow = "";
      window.dispatchEvent(new CustomEvent("canavenir:scroll", { detail: true }));
      window.removeEventListener("keydown", key);
      wide.removeEventListener("change", close);
      button?.focus({ preventScroll: true });
    };
  }, [open]);

  const active = (href: string) => path === href || path.startsWith(`${href}/`);
  return (
    <header className="fixed inset-x-0 top-0 z-50" style={{ viewTransitionName: "header" }}>
      <div className={`relative z-20 mx-auto flex items-center justify-between gap-4 transition-all duration-500 ease-glide ${scrolled && !open ? "mt-3 w-[min(100%-1.5rem,84rem)] rounded-full bg-cream/95 py-2 ps-5 pe-2.5 shadow-[0_12px_40px_-16px_rgb(20_44_62/0.35)]" : "wrap mt-0 rounded-none py-5"}`}>
        <Link href={`/${lang}`} aria-label={`Canavenir, ${t.home}`} onClick={() => setOpen(false)}><Logo /></Link>
        <nav aria-label={t.label} className="hidden min-[72rem]:block">
          <ul className="flex items-center gap-1">
            {items.map((it) => (
              <li key={it.href}>
                <Link href={it.href} aria-current={active(it.href) ? "page" : undefined} className="group relative block px-3 py-2 text-[0.95rem] font-medium whitespace-nowrap">
                  {it.label}
                  <span className={`absolute inset-x-3 bottom-1 h-0.5 origin-left rounded bg-maple transition-transform duration-400 ease-glide rtl:origin-right ${active(it.href) ? "" : "scale-x-0 group-hover:scale-x-100"}`} />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <LanguageSwitch lang={lang} label={t.language} className="hidden sm:flex" />
          <Link href={plan.href} className="btn hidden !min-h-11 !px-5 !py-2 text-[0.95rem] whitespace-nowrap sm:inline-flex">{plan.label}</Link>
          <button ref={toggle} type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="menu" aria-label={open ? t.close : t.open} className="grid size-11 place-items-center rounded-full bg-navy text-cream min-[72rem]:hidden">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open ? (
          <m.div ref={panel} id="menu" className="fixed inset-0 z-10 flex h-dvh flex-col overflow-y-auto bg-cream pt-24 pb-8" data-lenis-prevent
            initial={{ y: "-100%" }} animate={{ y: 0 }} exit={{ y: "-100%" }} transition={{ duration: 0.6, ease: [0.7, 0, 0.15, 1] }}>
            <nav aria-label={t.label} className="wrap flex grow flex-col justify-between gap-8">
              <ul>
                {[...items, plan, contact].map((it, i) => (
                  <m.li key={it.href} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.22 + i * 0.045, duration: 0.5 }}>
                    <Link href={it.href} onClick={() => setOpen(false)} aria-current={active(it.href) ? "page" : undefined} className="block py-2 text-[clamp(1.6rem,7.4vw,2.4rem)] leading-tight font-semibold tracking-[-0.035em] aria-[current=page]:text-sky-deep">{it.label}</Link>
                  </m.li>
                ))}
              </ul>
              <LanguageSwitch lang={lang} label={t.language} />
            </nav>
          </m.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

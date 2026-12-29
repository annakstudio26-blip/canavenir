"use client";
import Image from "next/image";
import { useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check } from "lucide-react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type T = { lines: string[]; text: string; imageAlt: string; time: string; firstDays: string; firstDaysItems: string[]; statement: string };

const everySecond = (cb: () => void) => { const id = window.setInterval(cb, 1000); return () => window.clearInterval(id); };
const minute = () => Math.floor(Date.now() / 60000);

function MontrealTime({ label, locale }: { label: string; locale: string }) {
  const now = useSyncExternalStore(everySecond, minute, () => null);
  const text = now === null ? "\u2007\u2007:\u2007\u2007" : new Intl.DateTimeFormat(locale, { hour: "2-digit", minute: "2-digit", timeZone: "America/Toronto" }).format(now * 60000);
  return <><span className="block text-sm text-soft">{label}</span><span className="block text-2xl leading-tight font-semibold tabular-nums">{text}</span></>;
}

function FirstDays({ title, items }: { title: string; items: string[] }) {
  const [done, setDone] = useState<number[]>([0]);
  return (
    <>
      <p className="mb-2 font-semibold">{title}</p>
      <ul className="space-y-1">
        {items.map((it, i) => {
          const on = done.includes(i);
          return (
            <li key={it}>
              <button type="button" aria-pressed={on} onClick={() => setDone((d) => (on ? d.filter((x) => x !== i) : [...d, i]))} className="flex min-h-8 w-full items-center gap-2.5 text-start text-[0.95rem] leading-snug">
                <span className={`grid size-5 shrink-0 place-items-center rounded-full border-[1.5px] transition-colors ${on ? "border-navy bg-navy text-cream" : "border-soft"}`}>{on ? <Check size={12} strokeWidth={3.5} /> : null}</span>
                <span className={on ? "text-soft line-through decoration-1" : ""}>{it}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </>
  );
}

/** Inside the cabin: three windows onto one Montréal panorama. Scrolling flies through the middle one. */
export function Hero({ t, locale, children }: { t: T; locale: string; children: ReactNode }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const q = gsap.utils.selector(root);
    const trigger = { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.6, invalidateOnRefresh: true };
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const cabin = q(".cabin")[0] as HTMLElement;
      const mid = q("[data-mid]")[0] as HTMLElement;
      const toCentre = () => ({ x: cabin.offsetWidth / 2 - (mid.offsetLeft + mid.offsetWidth / 2), y: cabin.offsetHeight / 2 - (mid.offsetTop + mid.offsetHeight / 2) });
      const scale = () => Math.max(cabin.offsetWidth / mid.offsetWidth, cabin.offsetHeight / mid.offsetHeight) * 1.75;
      gsap.timeline({ scrollTrigger: trigger })
        .to(q("[data-copy]"), { autoAlpha: 0, y: -50, duration: 0.2, ease: "none" }, 0)
        .to(q("[data-cards]"), { autoAlpha: 0, duration: 0.14, ease: "none" }, 0)
        .to(cabin, { x: () => toCentre().x, y: () => toCentre().y, duration: 0.55, ease: "power1.inOut" }, 0.04)
        .to(cabin, { scale, duration: 0.6, ease: "power2.in" }, 0.04)
        .fromTo(q("[data-photo]"), { scale: 1.14 }, { scale: 1, duration: 0.8, ease: "none" }, 0)
        .set(cabin, { autoAlpha: 0 }, 0.65)
        .to(q("[data-scrim]"), { opacity: 1, duration: 0.18 }, 0.5)
        .fromTo(q("[data-word]"), { opacity: 0 }, { opacity: 1, duration: 0.05, stagger: 0.02, ease: "none" }, 0.62)
        .to({}, { duration: 0.06 });
    });
    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.timeline({ scrollTrigger: { ...trigger, scrub: true } })
        .to(q("[data-copy], .cabin, [data-cards]"), { autoAlpha: 0, duration: 0.3 }, 0.1)
        .to(q("[data-scrim], [data-word]"), { opacity: 1, duration: 0.2 }, 0.4)
        .to({}, { duration: 0.4 });
    });
  }, { scope: root });

  return (
    <section ref={root} className="hero relative">
      <div className="hero-stage">
        <div data-photo className="absolute inset-0">
          <Image src="/images/montreal-panorama.jpg" alt={t.imageAlt} fill preload sizes="(max-aspect-ratio: 1/1) 190vh, 100vw" quality={75} className="object-cover object-[62%_50%]" />
        </div>
        <div data-scrim className="absolute inset-0 bg-linear-to-b from-navy-deep/75 via-navy-deep/35 to-navy-deep/60 opacity-0" />
        <div className="on-dark absolute inset-0 grid place-items-center">
          <p className="wrap title max-w-[21ch] text-center font-semibold text-balance text-white">
            {t.statement.split(" ").map((w, i) => <span key={i} data-word className="opacity-0">{w} </span>)}
          </p>
        </div>

        <div className="cabin pointer-events-none" aria-hidden="true">
          <div className="cabin-wall" />
          {[0, 1, 2].map((i) => (
            <div key={i} className="cabin-window" data-mid={i === 1 ? "" : undefined}>
              <div className="cabin-glass"><div className="shade" style={{ "--i": i } as React.CSSProperties} /></div>
            </div>
          ))}
        </div>

        <div data-cards className="pointer-events-none absolute inset-0">
          <div className="hero-card start-5 bottom-[3cqh] px-4 py-2 lg:start-[calc(var(--p1)-2.5rem)] lg:top-[calc(var(--y)+var(--h)-3.5rem)] lg:bottom-auto lg:px-5 lg:py-3"><MontrealTime label={t.time} locale={locale} /></div>
          <div className="hero-card pointer-events-auto start-[calc(var(--p2)+var(--w)-9rem)] top-[calc(var(--y)+var(--h)-4.5rem)] hidden w-64 p-5 lg:block"><FirstDays title={t.firstDays} items={t.firstDaysItems} /></div>
        </div>

        <div data-copy className="pointer-events-none absolute inset-0 lg:flex lg:items-center">
          <div className="wrap pt-[max(5.25rem,11cqh)] lg:pt-16">
            <div className="pointer-events-auto max-w-xl lg:max-w-[min(41cqw,39rem)]">
              <h1 className="hero-title font-semibold">
                {t.lines.map((line, i) => <span key={line} className="hero-line"><span style={{ "--i": i } as React.CSSProperties}>{line}{" "}</span></span>)}
              </h1>
              <div className="hero-rest">
                <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-soft sm:text-lg lg:mt-6">{t.text}</p>
                <div className="mt-5 flex flex-wrap items-center gap-3 lg:mt-8">{children}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

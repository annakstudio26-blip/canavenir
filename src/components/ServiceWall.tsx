"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, ViewTransition } from "react";
import { AnimatePresence, m } from "motion/react";
import type { Ui } from "@/lib/content";

type Item = { slug: string; title: string; short: string; image: string; alt: string; kind: "support" | "guide" };

/** Ten services as a wall of cabin windows. Hovering lowers the shade, which carries the description. */
export function ServiceWall({ items, base, t }: { items: Item[]; base: string; t: Ui["services"] }) {
  const [filter, setFilter] = useState<"all" | Item["kind"]>("all");
  const shown = items.filter((i) => filter === "all" || i.kind === filter);
  const label = { all: t.all, guide: t.guide, support: t.support };
  return (
    <>
      <div className="mb-6 flex flex-wrap gap-2.5" role="group" aria-label={t.filter}>
        {(["all", "guide", "support"] as const).map((k) => <button key={k} type="button" aria-pressed={filter === k} onClick={() => setFilter(k)} className={`choice ${filter === k ? "border-navy! bg-navy! text-cream" : ""}`}>{label[k]}</button>)}
      </div>
      <p className="mb-12 min-h-14 max-w-[70ch] text-soft" aria-live="polite">{filter === "all" ? "" : filter === "guide" ? t.guideNote : t.supportNote}</p>
      <ul className="grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-3 lg:grid-cols-5 lg:gap-x-8 lg:gap-y-16">
        <AnimatePresence initial={false} mode="popLayout">
          {shown.map((s) => (
            <m.li key={s.slug} initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }} transition={{ duration: 0.35 }}>
              <Link href={`${base}/${s.slug}`} className="group block">
                <ViewTransition name={`service-${s.slug}`} share="window-morph">
                  <span className="window relative block bg-mist shadow-[0_0_0_7px_#fdfcf9,0_0_0_8px_#dedace,0_22px_36px_-14px_rgb(20_44_62/0.3)]">
                    <Image src={s.image} alt={s.alt} fill sizes="(width < 48rem) 46vw, (width < 64rem) 30vw, 17vw" className="pane-img object-cover" />
                    <span className="pane-shade items-end justify-center px-[12%] pb-[16%] text-center text-[0.95rem] leading-snug font-medium" aria-hidden="true">{s.short}</span>
                  </span>
                </ViewTransition>
                <span className="mt-6 block text-lg leading-snug font-semibold underline-offset-4 group-hover:underline xl:text-xl">{s.title}</span>
                <span className="mt-1.5 block text-[0.95rem] text-soft md:[@media(hover:hover)]:sr-only">{s.short}</span>
                <span className={`mt-1.5 block text-[0.95rem] ${s.kind === "support" ? "font-semibold text-sage-deep" : "text-soft"}`}>{label[s.kind]}</span>
              </Link>
            </m.li>
          ))}
        </AnimatePresence>
      </ul>
    </>
  );
}

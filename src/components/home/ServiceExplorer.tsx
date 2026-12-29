"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, m } from "motion/react";

export type ExplorerItem = { slug: string; href: string; title: string; short: string; image: string; tag: string };

/** Ten topics; the window beside them shows the one under the pointer or keyboard focus. */
export function ServiceExplorer({ items }: { items: ExplorerItem[] }) {
  const [active, setActive] = useState(0);
  const cur = items[active];
  return (
    <div className="grid items-start gap-16 lg:grid-cols-[1.35fr_1fr]">
      <ul className="border-t border-line">
        {items.map((it, i) => (
          <li key={it.slug} className="border-b border-line">
            <Link href={it.href} onPointerEnter={() => setActive(i)} onFocus={() => setActive(i)} className="group flex items-center gap-5 py-4 lg:py-[1.15rem]">
              <span className="window relative w-14 shrink-0 lg:hidden"><Image src={it.image} alt="" fill sizes="60px" className="object-cover" /></span>
              <span className={`heading font-semibold transition-[color,translate] duration-500 ease-glide ${i === active ? "lg:translate-x-5 lg:rtl:-translate-x-5" : "lg:text-navy/70"}`}>
                {it.title}
                <span className="mt-1 block text-base leading-normal font-normal tracking-normal text-soft lg:hidden">{it.short}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="sticky top-28 hidden justify-self-center lg:block" aria-hidden="true">
        <div className="window relative w-[min(23vw,20rem)] bg-mist shadow-[0_0_0_14px_#fdfcf9,0_0_0_15.5px_#dedace,0_40px_70px_-20px_rgb(20_44_62/0.35)]">
          <AnimatePresence initial={false}>
            <m.div key={cur.slug} className="absolute inset-0" initial={{ clipPath: "inset(100% 0 0 0)" }} animate={{ clipPath: "inset(0% 0 0 0)" }} exit={{ opacity: 0.99 }} transition={{ duration: 0.7, ease: [0.7, 0, 0.15, 1] }}>
              <Image src={cur.image} alt="" fill sizes="24vw" className="object-cover" />
            </m.div>
          </AnimatePresence>
        </div>
        <div className="mt-10 min-h-32 max-w-[19rem]">
          <p className="text-lg leading-snug">{cur.short}</p>
          <p className="mt-2 text-[0.95rem] text-soft">{cur.tag}</p>
        </div>
      </div>
    </div>
  );
}

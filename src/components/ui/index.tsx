import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ExternalLink, Plus } from "lucide-react";
import type { ResolvedLink } from "@/lib/content";
import { Magnetic } from "./Magnetic";

/** Heading whose words rise one after the other when it scrolls into view. */
export function Words({ as: Tag = "h2", children, className = "", id }: { as?: "h1" | "h2" | "p"; children: string; className?: string; id?: string }) {
  return (
    <Tag id={id} className={className} data-reveal="words">
      {children.split(" ").map((word, i) => (
        <span key={i}><span className="w"><span style={{ "--i": i } as React.CSSProperties}>{word}</span></span>{" "}</span>
      ))}
    </Tag>
  );
}

/** Photograph framed by the airplane window, uncovered by its shade. */
export function WindowImage({ src, alt, sizes, className = "", priority = false, parallax = true, delay = 0 }: { src: string; alt: string; sizes: string; className?: string; priority?: boolean; parallax?: boolean; delay?: number }) {
  return (
    <div className={`window relative bg-mist ${className}`} data-reveal="shade" style={{ "--d": `${delay}s` } as React.CSSProperties}>
      <div className={parallax ? "absolute inset-x-0 -inset-y-[10%]" : "absolute inset-0"} {...(parallax ? { "data-parallax": "7" } : {})}>
        <Image src={src} alt={alt} fill sizes={sizes} preload={priority} className="object-cover" />
      </div>
    </div>
  );
}

export function Cta({ href, children, variant = "solid", magnetic = false }: { href: string; children: ReactNode; variant?: "solid" | "light" | "line"; magnetic?: boolean }) {
  const cls = `btn ${variant === "light" ? "btn-light" : variant === "line" ? "btn-line" : ""}`;
  const external = /^(https?:|mailto:)/.test(href);
  const el = external ? <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{children}</a> : <Link href={href} className={cls}>{children}</Link>;
  return magnetic ? <Magnetic>{el}</Magnetic> : el;
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="border-t border-line">
      {items.map((it) => (
        <details key={it.q} className="qa border-b border-line" name={undefined}>
          <summary className="flex items-start justify-between gap-6 py-6 text-lg leading-snug font-semibold md:text-xl">
            {it.q}<Plus className="plus mt-0.5 shrink-0 text-sky-deep" size={24} aria-hidden="true" />
          </summary>
          <p className="max-w-[62ch] pe-10 pb-7 text-soft">{it.a}</p>
        </details>
      ))}
    </div>
  );
}

export function OfficialLinks({ links, title, note, inEnglish }: { links: ResolvedLink[]; title: string; note?: string; inEnglish: string }) {
  return (
    <div className="rounded-3xl bg-mist p-7 md:p-9">
      <h2 className="text-xl font-semibold">{title}</h2>
      <ul className="mt-4 space-y-3">
        {links.map((x) => (
          <li key={x.id}>
            <a href={x.href} target="_blank" rel="noopener noreferrer" className="link inline-flex items-start gap-2 font-medium">
              <span>{x.label}{x.en ? <span className="text-soft"> ({inEnglish})</span> : null}</span>
              <ExternalLink size={16} className="flip mt-1.5 shrink-0" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
      {note ? <p className="mt-5 text-[0.95rem] text-soft">{note}</p> : null}
    </div>
  );
}

export function PageHead({ title, lead, children }: { title: string; lead?: string; children?: ReactNode }) {
  return (
    <div className="wrap pt-36 pb-14 md:pt-48 md:pb-20">
      <Words as="h1" className="display max-w-[17ch]">{title}</Words>
      {lead ? <p className="lead mt-7 max-w-[58ch] text-soft">{lead}</p> : null}
      {children}
    </div>
  );
}

"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export type RoadmapStage = { id: string; title: string; text: string; image: string; alt: string; tasks: string[] };

/** The orbit from the logo becomes the route: it draws itself around the window as the stages pass. */
export function Roadmap({ stages }: { stages: RoadmapStage[] }) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(() => {
    const path = root.current!.querySelector<SVGPathElement>("[data-route]")!;
    const dot = root.current!.querySelector<SVGCircleElement>("[data-dot]")!;
    const length = path.getTotalLength();
    const place = (p: number) => {
      const at = path.getPointAtLength(length * p);
      dot.setAttribute("cx", String(at.x)); dot.setAttribute("cy", String(at.y));
      path.style.strokeDashoffset = String(1 - p);
    };
    place(0);
    ScrollTrigger.create({ trigger: root.current, start: "top 55%", end: "bottom 60%", scrub: true, onUpdate: (s) => place(s.progress) });
    gsap.utils.toArray<HTMLElement>("[data-stage]", root.current).forEach((el, i) => {
      ScrollTrigger.create({ trigger: el, start: "top 55%", end: "bottom 55%", onToggle: (s) => { if (s.isActive) setActive(i); } });
    });
  }, { scope: root });

  return (
    <div ref={root} className="grid gap-x-20 lg:grid-cols-[1fr_1.05fr]">
      <div className="hidden lg:block" aria-hidden="true">
        <div className="sticky top-[14vh] mx-auto w-[min(27vw,46vh)]">
          <div className="window relative">
            {stages.map((s, i) => (
              <Image key={s.id} src={s.image} alt="" fill sizes="28vw" className={`object-cover transition-[opacity,scale] duration-1000 ease-glide ${i === active ? "" : "scale-110 opacity-0"}`} />
            ))}
          </div>
          <svg viewBox="0 0 400 400" fill="none" className="absolute -inset-x-[34%] top-1/2 w-[168%] max-w-none -translate-y-1/2 overflow-visible">
            <path d="M83.7 301.2 A172 80 -26 0 1 314.4 98.3 A172 80 -26 0 1 153.1 300.0" stroke="var(--color-cream)" strokeOpacity=".22" strokeWidth="1.5" />
            <path data-route d="M83.7 301.2 A172 80 -26 0 1 314.4 98.3 A172 80 -26 0 1 153.1 300.0" stroke="var(--color-cream)" strokeWidth="3" strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset="1" />
            <circle data-dot cx="83.7" cy="301.2" r="8" fill="var(--color-maple)" stroke="var(--color-cream)" strokeWidth="2.5" />
          </svg>
        </div>
      </div>
      <ol>
        {stages.map((s, i) => (
          <li key={s.id} data-stage className="flex flex-col justify-center border-t border-cream/20 py-14 first:border-0 lg:min-h-[82vh] lg:border-0 lg:py-0">
            <div className="window relative mb-9 w-40 lg:hidden"><Image src={s.image} alt={s.alt} fill sizes="160px" className="object-cover" /></div>
            <div className={`transition-opacity duration-700 ${i === active ? "" : "lg:opacity-70"}`}>
              <h3 className="title flex items-baseline gap-4 font-semibold">
                <span className="text-[0.5em] text-sky tabular-nums">{i + 1}</span>{s.title}
              </h3>
              <p className="lead mt-5 max-w-[44ch] text-cream/85">{s.text}</p>
              <ul className="mt-7 max-w-md">
                {s.tasks.map((x) => <li key={x} className="border-t border-cream/20 py-3 font-medium">{x}</li>)}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

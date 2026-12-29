"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

/** Smooth scrolling, scroll reveals ([data-reveal]) and parallax ([data-parallax]) for every page. */
export function Experience({ children }: { children: ReactNode }) {
  const path = usePathname();
  const lenis = useRef<Lenis | null>(null);

  useEffect(() => {
    // Touch devices keep native scrolling; so does anyone who asked for less motion.
    if (!window.matchMedia("(prefers-reduced-motion: no-preference) and (pointer: fine)").matches) return;
    const l = new Lenis({ lerp: 0.11, anchors: { offset: -100 } });
    lenis.current = l;
    l.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => l.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    const lock = (e: Event) => ((e as CustomEvent<boolean>).detail ? l.start() : l.stop());
    window.addEventListener("canavenir:scroll", lock);
    return () => { window.removeEventListener("canavenir:scroll", lock); gsap.ticker.remove(tick); l.destroy(); lenis.current = null; };
  }, []);

  useEffect(() => {
    if (!window.location.hash) lenis.current?.scrollTo(window.scrollY, { immediate: true, force: true });
    const seen = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); }
    }, { rootMargin: "0px 0px -9% 0px" });
    document.querySelectorAll("[data-reveal]:not(.in)").forEach((el) => seen.observe(el));

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const amount = Number(el.dataset.parallax) || 8;
        gsap.fromTo(el, { yPercent: -amount }, { yPercent: amount, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
      });
    });
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => { window.clearTimeout(id); seen.disconnect(); mm.revert(); };
  }, [path]);

  return <LazyMotion features={domAnimation} strict><MotionConfig reducedMotion="user">{children}</MotionConfig></LazyMotion>;
}

"use client";
import { m, useMotionValue, useSpring } from "motion/react";
import type { PointerEvent, ReactNode } from "react";

/** Pulls its child a few pixels toward a mouse pointer. Ignores touch and reduced motion. */
export function Magnetic({ children, className = "" }: { children: ReactNode; className?: string }) {
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 16 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 16 });
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * 0.22);
    y.set((e.clientY - r.top - r.height / 2) * 0.32);
  };
  const leave = () => { x.set(0); y.set(0); };
  return <m.div className={`inline-block ${className}`} style={{ x, y }} onPointerMove={move} onPointerLeave={leave}>{children}</m.div>;
}

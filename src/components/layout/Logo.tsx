/**
 * Temporary typographic logo. The ring echoes the orbit in Canavenir's current
 * profile picture; replace this component when the official vector file is supplied.
 */
export function Orbit({ className = "", spinning = false }: { className?: string; spinning?: boolean }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" fill="none">
      <g transform="rotate(-28 20 20)">
        <ellipse cx="20" cy="20" rx="17" ry="9.5" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" pathLength="100" strokeDasharray="82 18" strokeDashoffset="-8" className={spinning ? "orbit-spin" : ""} />
        <circle cx="36.2" cy="17.2" r="3.4" fill="var(--color-maple)" />
      </g>
    </svg>
  );
}
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`} dir="ltr">
      <Orbit className="size-9" />
      <span className="text-[1.45rem] leading-none font-bold tracking-[-0.05em]" style={{ fontFamily: "var(--font-manrope)" }}>Canavenir</span>
    </span>
  );
}

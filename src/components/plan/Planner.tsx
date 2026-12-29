"use client";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { ArrowLeft, Check, ExternalLink, Pencil, Printer, Share2, Trash2 } from "lucide-react";
import type { Localized } from "@/lib/i18n";
import { emptyAnswers, type Answers, type planUi, type questions, type StageId, type Task } from "@/content/planner";
import { addDays, daysUntil, parseDay, readPlan, tasksFor, writePlan, type SavedPlan } from "@/lib/plan";
import { useHydrated } from "@/lib/useHydrated";
import { Loader } from "@/components/ui/Loader";
import { Orbit } from "@/components/layout/Logo";

export type PlannerTask = { id: string; stage: StageId; title: string; text: string; when?: Task["when"]; service?: string; link?: { href: string; label: string } };
export type PlannerData = {
  ui: Localized<typeof planUi>; questions: Localized<typeof questions>;
  provinces: { id: string; label: string; cities: string[] }[]; cities: Record<string, string>;
  stages: { id: StageId; title: string; from: number | null; to: number | null }[];
  tasks: PlannerTask[]; cta: string; loading: string;
};
type Props = { data: PlannerData; base: string; locale: string };

const STEPS = 6;

export function Planner(props: Props) {
  return useHydrated() ? <PlannerApp {...props} /> : <Loader label={props.data.loading} />;
}

function initial(data: PlannerData): SavedPlan & { step: number } {
  const saved = readPlan();
  const city = new URLSearchParams(window.location.search).get("city") ?? "";
  const province = data.provinces.find((p) => p.cities.includes(city));
  // A city chosen on the homepage wins over an older saved destination.
  if (province && saved?.answers.city !== city) return { answers: { ...(saved?.answers ?? emptyAnswers), province: province.id, city }, done: saved?.done ?? [], ready: false, step: 0 };
  return { answers: saved?.answers ?? emptyAnswers, done: saved?.done ?? [], ready: saved?.ready ?? false, step: 0 };
}

function PlannerApp({ data, base, locale }: Props) {
  const [first] = useState(() => initial(data));
  const [answers, setAnswers] = useState<Answers>(first.answers);
  const [done, setDone] = useState<string[]>(first.done);
  const [ready, setReady] = useState(first.ready);
  const [step, setStep] = useState(first.step);
  const top = useRef<HTMLDivElement>(null);

  useEffect(() => { writePlan(answers.province ? { answers, done, ready } : null); }, [answers, done, ready]);

  const jump = () => requestAnimationFrame(() => {
    const el = top.current;
    if (!el) return;
    if (el.getBoundingClientRect().top < 0 || el.getBoundingClientRect().top > window.innerHeight * 0.5) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 110 });
    el.querySelector<HTMLElement>("[data-focus]")?.focus({ preventScroll: true });
  });

  return (
    <div ref={top}>
      {ready
        ? <Result {...{ data, base, locale, answers, done }} toggle={(id) => setDone((d) => (d.includes(id) ? d.filter((x) => x !== id) : [...d, id]))}
            edit={() => { setReady(false); setStep(0); jump(); }} clear={() => { setAnswers(emptyAnswers); setDone([]); setReady(false); setStep(0); jump(); }} />
        : <Questions data={data} answers={answers} step={step} set={(p) => setAnswers((a) => ({ ...a, ...p }))}
            go={(n) => { if (n >= STEPS) setReady(true); else setStep(n); jump(); }} />}
    </div>
  );
}

/* ------------------------------ Questions ------------------------------ */
function Choices({ name, legend, options, value, onChange, big }: { name: string; legend: string; options: { id: string; label: string }[]; value: string; onChange: (v: string) => void; big?: boolean }) {
  return (
    <fieldset>
      <legend className={big ? "title mb-8 font-semibold" : "mb-4 text-xl font-semibold"} {...(big ? { tabIndex: -1, "data-focus": "" } : {})}>{legend}</legend>
      <div className="flex flex-wrap gap-2.5">
        {options.map((o) => (
          <label key={o.id} className="choice"><input type="radio" className="sr-only" name={name} value={o.id} checked={value === o.id} onChange={() => onChange(o.id)} />{o.label}</label>
        ))}
      </div>
    </fieldset>
  );
}

function Questions({ data, answers, step, set, go }: { data: PlannerData; answers: Answers; step: number; set: (p: Partial<Answers>) => void; go: (n: number) => void }) {
  const { ui, questions: q } = data;
  const [error, setError] = useState(false);
  const province = data.provinces.find((p) => p.id === answers.province);
  const complete = [Boolean(answers.province), true, Boolean(answers.party), Boolean(answers.housing && answers.work), Boolean(answers.transport && answers.banking), true][step];
  const move = (n: number) => { setError(false); go(n); };
  const title = (text: string) => <h2 className="title mb-8 font-semibold outline-none" tabIndex={-1} data-focus="">{text}</h2>;

  return (
    <form noValidate className="rounded-[2.25rem] bg-paper p-6 sm:p-10 lg:p-16" onSubmit={(e) => { e.preventDefault(); if (complete) move(step + 1); else setError(true); }}>
      <div className="mb-10 flex items-center gap-5">
        <p className="shrink-0 font-medium text-soft">{ui.step} {step + 1} {ui.of} {STEPS}</p>
        <div className="relative h-1 grow rounded-full bg-mist" aria-hidden="true">
          <m.div className="absolute inset-y-0 start-0 rounded-full bg-navy" initial={false} animate={{ width: `${((step + 1) / STEPS) * 100}%` }} transition={{ duration: 0.6, ease: [0.22, 0.8, 0.2, 1] }}>
            <span className="absolute -end-1.5 -top-1 size-3 rounded-full bg-maple" />
          </m.div>
        </div>
      </div>
      <div className="min-h-[21rem]">
        <AnimatePresence mode="wait" initial={false}>
          <m.div key={step} initial={{ opacity: 0, x: 28 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.28 }}>
            {step === 0 ? <>
              {title(ui.where)}
              <div className="grid max-w-3xl gap-6 sm:grid-cols-2">
                <label className="block"><span className="mb-2 block font-semibold">{ui.province}</span>
                  <select className="field" value={answers.province} aria-invalid={error && !answers.province} onChange={(e) => { setError(false); set({ province: e.target.value, city: "" }); }}>
                    <option value="" disabled>—</option>
                    {data.provinces.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
                  </select></label>
                {province && province.cities.length > 0 ? (
                  <label className="block"><span className="mb-2 block font-semibold">{ui.city}</span>
                    <select className="field" value={answers.city} onChange={(e) => set({ city: e.target.value })}>
                      <option value="">{ui.otherCity}</option>
                      {province.cities.map((c) => <option key={c} value={c}>{data.cities[c]}</option>)}
                    </select></label>
                ) : null}
              </div>
            </> : null}
            {step === 1 ? <>
              {title(ui.when)}
              <div className="max-w-sm">
                <label className="block"><span className="mb-2 block font-semibold">{ui.date}</span>
                  <input type="date" className="field" value={answers.date} onChange={(e) => set({ date: e.target.value })} aria-describedby="date-hint" /></label>
                <p id="date-hint" className="mt-2 text-soft">{ui.whenHint}</p>
                <button type="button" className="link mt-5 min-h-11 font-semibold" onClick={() => { set({ date: "" }); move(2); }}>{ui.noDate}</button>
              </div>
            </> : null}
            {step === 2 ? <Choices big name="party" legend={q.party.label} options={q.party.options} value={answers.party} onChange={(party) => { setError(false); set({ party }); }} /> : null}
            {step === 3 ? <>{title(ui.homeWork)}<div className="space-y-10">
              <Choices name="housing" legend={q.housing.label} options={q.housing.options} value={answers.housing} onChange={(housing) => set({ housing })} />
              <Choices name="work" legend={q.work.label} options={q.work.options} value={answers.work} onChange={(work) => set({ work })} /></div></> : null}
            {step === 4 ? <>{title(ui.moving)}<div className="space-y-10">
              <Choices name="transport" legend={q.transport.label} options={q.transport.options} value={answers.transport} onChange={(transport) => set({ transport })} />
              <Choices name="banking" legend={q.banking.label} options={q.banking.options} value={answers.banking} onChange={(banking) => set({ banking })} /></div></> : null}
            {step === 5 ? (
              <fieldset>
                <legend className="title mb-4 font-semibold outline-none" tabIndex={-1} data-focus="">{q.needs.label}</legend>
                <p className="mb-8 text-soft">{ui.multi}</p>
                <div className="flex flex-wrap gap-2.5">
                  {q.needs.options.map((o) => {
                    const on = answers.needs.includes(o.id);
                    return <label key={o.id} className="choice"><input type="checkbox" className="sr-only" checked={on} onChange={() => set({ needs: on ? answers.needs.filter((x) => x !== o.id) : [...answers.needs, o.id] })} />{on ? <Check size={18} aria-hidden="true" /> : null}{o.label}</label>;
                  })}
                </div>
              </fieldset>
            ) : null}
          </m.div>
        </AnimatePresence>
      </div>
      <p role="alert" className="min-h-7 font-medium text-maple">{error && !complete ? ui.required : ""}</p>
      <div className="mt-4 flex flex-wrap items-center gap-5">
        <button className="btn">{step === STEPS - 1 ? ui.create : ui.next}</button>
        {step > 0 ? <button type="button" className="link flex min-h-11 items-center gap-2 font-semibold" onClick={() => move(step - 1)}><ArrowLeft size={18} className="flip" aria-hidden="true" />{ui.prev}</button> : null}
      </div>
    </form>
  );
}

/* -------------------------------- Result -------------------------------- */
function Result({ data, base, locale, answers, done, toggle, edit, clear }: Props & { answers: Answers; done: string[]; toggle: (id: string) => void; edit: () => void; clear: () => void }) {
  const { ui } = data;
  const [copied, setCopied] = useState(false);
  const mine = useMemo(() => tasksFor(data.tasks, answers), [data.tasks, answers]);
  const count = mine.filter((t) => done.includes(t.id)).length;
  const share = mine.length ? count / mine.length : 0;
  const arrival = parseDay(answers.date);
  const left = arrival ? daysUntil(arrival) : null;
  const fmt = new Intl.DateTimeFormat(locale, { day: "numeric", month: "long", year: "numeric" });
  const short = new Intl.DateTimeFormat(locale, { day: "numeric", month: "long" });
  const place = data.cities[answers.city] ?? (answers.province && answers.province !== "unsure" ? data.provinces.find((p) => p.id === answers.province)?.label : null) ?? ui.toDecide;
  const party = data.questions.party.options.find((o) => o.id === answers.party)?.label ?? ui.toDecide;

  const when = (s: PlannerData["stages"][number]) => {
    if (!arrival) return null;
    if (s.to !== null) return `${s.from === null ? ui.before : ui.until} ${short.format(addDays(arrival, s.to))}`;
    return `${ui.from} ${short.format(addDays(arrival, s.from ?? 0))}`;
  };
  const sendShare = async () => {
    const text = [`${ui.title}: ${place}${arrival ? `, ${fmt.format(arrival)}` : ""}`, ...data.stages.flatMap((s) => ["", s.title, ...mine.filter((t) => t.stage === s.id).map((t) => `${done.includes(t.id) ? "[x]" : "[ ]"} ${t.title}`)])].join("\n");
    try {
      if (navigator.share && window.matchMedia("(pointer: coarse)").matches) await navigator.share({ title: ui.title, text });
      else { await navigator.clipboard.writeText(text); setCopied(true); window.setTimeout(() => setCopied(false), 2500); }
    } catch { /* the person closed the share sheet */ }
  };
  const tool = "flex min-h-11 items-center gap-2 font-semibold hover:underline underline-offset-4";
  const cell = (label: string, value: string) => <div><dt className="text-[0.95rem] opacity-80">{label}</dt><dd className="heading font-semibold">{value}</dd></div>;

  return (
    <div>
      {/* Boarding pass */}
      <section className="print-plain on-dark grid overflow-hidden rounded-[2.25rem] bg-navy text-cream lg:grid-cols-[1fr_20rem]" aria-label={ui.title}>
        <div className="p-7 sm:p-12">
          <p className="flex items-center gap-2 text-lg font-bold" dir="ltr"><Orbit className="size-7" />Canavenir</p>
          <h2 className="display mt-8 font-semibold outline-none" tabIndex={-1} data-focus="">{place}</h2>
          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-7 xl:grid-cols-3">
            {cell(ui.arrival, arrival ? fmt.format(arrival) : ui.toDecide)}
            {cell(ui.travellers, party)}
            {cell(ui.countdown, left === null ? ui.toDecide : left > 0 ? `${left} ${ui.days}` : ui.here)}
          </dl>
        </div>
        <div className="relative grid place-items-center border-t-2 border-dashed border-cream/35 p-8 lg:border-s-2 lg:border-t-0">
          <div className="relative size-44">
            <svg viewBox="0 0 120 120" className="size-full -rotate-90" aria-hidden="true">
              <circle cx="60" cy="60" r="53" fill="none" stroke="currentColor" strokeOpacity=".2" strokeWidth="5" />
              <m.circle cx="60" cy="60" r="53" fill="none" stroke="var(--color-sky)" strokeWidth="5" strokeLinecap="round" initial={false} animate={{ pathLength: share, opacity: share ? 1 : 0 }} transition={{ duration: 0.6 }} />
            </svg>
            <p className="absolute inset-0 grid place-content-center text-center" role="status"><span className="text-3xl font-semibold tabular-nums"><bdi>{count}/{mine.length}</bdi></span><span className="text-[0.95rem] text-cream/85">{ui.done}</span></p>
          </div>
        </div>
      </section>

      <div className="no-print mt-6 flex flex-wrap items-center gap-x-7 gap-y-1">
        <button type="button" className={tool} onClick={() => window.print()}><Printer size={18} aria-hidden="true" />{ui.print}</button>
        <button type="button" className={tool} onClick={sendShare}><Share2 size={18} aria-hidden="true" /><span aria-live="polite">{copied ? ui.copied : ui.share}</span></button>
        <button type="button" className={tool} onClick={edit}><Pencil size={18} aria-hidden="true" />{ui.edit}</button>
        <button type="button" className={tool} onClick={() => { if (window.confirm(ui.restartConfirm)) clear(); }}><Trash2 size={18} aria-hidden="true" />{ui.restart}</button>
      </div>

      <div className="mt-14 space-y-16">
        {data.stages.map((s) => {
          const list = mine.filter((t) => t.stage === s.id);
          if (!list.length) return null;
          return (
            <section key={s.id} className="grid gap-6 lg:grid-cols-[19rem_1fr] lg:gap-14">
              <div className="lg:sticky lg:top-28 lg:self-start">
                <h3 className="heading font-semibold">{s.title}</h3>
                {when(s) ? <p className="mt-2 text-soft">{when(s)}</p> : null}
                <p className="mt-1 text-soft tabular-nums"><bdi>{list.filter((t) => done.includes(t.id)).length}/{list.length}</bdi></p>
              </div>
              <ul className="overflow-hidden rounded-[1.75rem] bg-paper">
                {list.map((t) => {
                  const on = done.includes(t.id);
                  return (
                    <li key={t.id} className="flex items-start gap-4 border-b border-cream p-5 last:border-0 sm:gap-5 sm:p-7">
                      <input id={`t-${t.id}`} type="checkbox" checked={on} onChange={() => toggle(t.id)} className="peer sr-only" />
                      <label htmlFor={`t-${t.id}`} className="grid size-8 shrink-0 place-items-center rounded-full border-2 border-soft transition-colors peer-checked:border-sage-deep peer-checked:bg-sage-deep peer-focus-visible:outline-3 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-sky-deep">
                        <span className="sr-only">{t.title}</span>
                        {on ? <m.span initial={{ scale: 0.3 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 500, damping: 18 }}><Check size={18} strokeWidth={3} className="text-white" /></m.span> : null}
                      </label>
                      <div className={`transition-opacity ${on ? "opacity-65" : ""}`}>
                        <p className={`text-lg leading-snug font-semibold ${on ? "line-through decoration-[1.5px]" : ""}`}>{t.title}</p>
                        <p className="mt-1.5 max-w-[60ch] text-soft">{t.text}</p>
                        {t.service || t.link ? (
                          <p className="no-print mt-3 flex flex-wrap gap-x-6 gap-y-2 text-[0.95rem] font-semibold">
                            {t.service ? <Link href={`${base}/services/${t.service}`} className="link">{ui.read}</Link> : null}
                            {t.link ? <a href={t.link.href} target="_blank" rel="noopener noreferrer" className="link inline-flex items-start gap-1.5">{t.link.label}<ExternalLink size={14} className="flip mt-1.5 shrink-0" aria-hidden="true" /></a> : null}
                          </p>
                        ) : null}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>

      <section className="no-print mt-20 grid items-center gap-8 rounded-[2.25rem] bg-sage/45 p-8 sm:p-12 lg:grid-cols-[1fr_auto]">
        <div><h3 className="heading font-semibold">{ui.helpTitle}</h3><p className="mt-3 max-w-[55ch]">{ui.helpText}</p></div>
        <Link href={`${base}/contact?plan=1`} className="btn">{data.cta}</Link>
      </section>
      <p className="mt-8 max-w-[75ch] text-[0.95rem] text-soft">{ui.note}</p>
    </div>
  );
}

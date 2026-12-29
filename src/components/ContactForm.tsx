"use client";
import { useRef, useState, type FormEvent } from "react";
import { AnimatePresence, m } from "motion/react";
import { Check } from "lucide-react";
import { localeNames, locales, type Locale } from "@/lib/i18n";
import { checkInquiry, cleanInquiry, inquiryText, type InquiryField } from "@/lib/inquiry";
import { readPlan, tasksFor } from "@/lib/plan";
import { useHydrated } from "@/lib/useHydrated";
import type { PlannerTask } from "./plan/Planner";
import type { Ui } from "@/lib/content";

type Props = {
  lang: Locale; email: string; t: Ui["contact"];
  services: { slug: string; title: string }[]; packages: { id: string; name: string }[];
  plan: { title: string; cities: Record<string, string>; provinces: Record<string, string>; tasks: Pick<PlannerTask, "id" | "title" | "when">[] };
};
type Prefill = { city: string; date: string; plan: string; service: string; pack: string };
const none: Prefill = { city: "", date: "", plan: "", service: "", pack: "" };

function readPrefill({ plan, packages }: Props): Prefill {
  const q = new URLSearchParams(window.location.search);
  const pack = packages.find((p) => p.id === q.get("package"))?.name ?? "";
  const service = q.get("service") ?? "";
  const saved = readPlan();
  if (!saved?.ready) return { ...none, pack, service };
  const a = saved.answers;
  const city = plan.cities[a.city] ?? (a.province === "unsure" ? "" : (plan.provinces[a.province] ?? ""));
  const lines = tasksFor(plan.tasks, a).map((t) => `${saved.done.includes(t.id) ? "[x]" : "[ ]"} ${t.title}`);
  return { city, date: a.date, pack, service, plan: [plan.title, ...lines].join("\n") };
}

export function ContactForm(props: Props) {
  // Remounts once in the browser, when the saved plan and the URL can be read.
  const hydrated = useHydrated();
  return <Form key={hydrated ? "client" : "server"} {...props} prefill={hydrated ? readPrefill(props) : none} />;
}

function Form({ lang, email, t, services, prefill }: Props & { prefill: Prefill }) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "not_configured" | "failed" | "limited">("idle");
  const [bad, setBad] = useState<InquiryField[]>([]);
  const [attach, setAttach] = useState(Boolean(prefill.plan));
  const [mail, setMail] = useState("");
  const form = useRef<HTMLFormElement>(null);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (state === "sending") return;
    const f = new FormData(e.currentTarget);
    const inquiry = cleanInquiry({ ...Object.fromEntries(f), services: f.getAll("services"), consent: f.get("consent") === "on", plan: attach ? prefill.plan : "", package: prefill.pack, locale: lang });
    const errors = checkInquiry(inquiry);
    setBad(errors);
    if (errors.length) { setState("idle"); form.current?.querySelector<HTMLElement>(`[name="${errors[0]}"]`)?.focus(); return; }
    setMail(`mailto:${email}?subject=${encodeURIComponent(`${t.subject} : ${inquiry.name}`)}&body=${encodeURIComponent(inquiryText(inquiry).slice(0, 1800))}`);
    setState("sending");
    try {
      const res = await fetch("/api/inquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...inquiry, website: f.get("website") }) });
      const body = (await res.json().catch(() => ({}))) as { ok?: boolean; code?: string };
      setState(res.ok && body.ok ? "sent" : body.code === "not_configured" || body.code === "limited" ? body.code : "failed");
    } catch { setState("failed"); }
  };

  if (state === "sent") return (
    <div role="status" className="grid min-h-96 place-content-center rounded-[2.25rem] bg-paper p-10 text-center">
      <span className="mx-auto grid size-16 place-items-center rounded-full bg-sage-deep text-white"><Check size={30} strokeWidth={3} aria-hidden="true" /></span>
      <h2 className="heading mt-6 font-semibold">{t.successTitle}</h2><p className="mt-3 max-w-[42ch] text-soft">{t.success}</p>
    </div>
  );

  const field = (name: string, label: string, el: (p: { id: string; name: string; className: string; "aria-invalid"?: boolean; "aria-describedby"?: string }) => React.ReactNode, o: { optional?: boolean; hint?: string } = {}) => {
    const wrong = bad.includes(name as InquiryField);
    const describedBy = [wrong && `${name}-e`, o.hint && `${name}-h`].filter(Boolean).join(" ") || undefined;
    return (
      <div>
        <label htmlFor={name} className="mb-2 block font-semibold">{label}{o.optional ? <span className="font-normal text-soft"> ({t.optional})</span> : null}</label>
        {el({ id: name, name, className: "field", ...(wrong ? { "aria-invalid": true } : {}), "aria-describedby": describedBy })}
        {o.hint ? <p id={`${name}-h`} className="mt-2 text-[0.95rem] text-soft">{o.hint}</p> : null}
        {wrong ? <p id={`${name}-e`} className="mt-2 font-medium text-maple">{t.errors[name as InquiryField]}</p> : null}
      </div>
    );
  };

  return (
    <form ref={form} onSubmit={submit} noValidate className="rounded-[2.25rem] bg-paper p-6 sm:p-10 lg:p-12">
      <div className="grid gap-x-6 gap-y-7 sm:grid-cols-2">
        {field("name", t.name, (p) => <input {...p} autoComplete="name" required />)}
        {field("email", t.email, (p) => <input {...p} type="email" autoComplete="email" dir="ltr" required />)}
        {field("whatsapp", t.whatsapp, (p) => <input {...p} type="tel" autoComplete="tel" dir="ltr" required />, { hint: t.whatsappHint })}
        {field("language", t.language, (p) => <select {...p} defaultValue={localeNames[lang]}>{locales.map((x) => <option key={x} value={localeNames[x]}>{localeNames[x]}</option>)}</select>)}
        {field("city", t.city, (p) => <input {...p} defaultValue={prefill.city} />, { optional: true })}
        {field("date", t.date, (p) => <input {...p} type="date" defaultValue={prefill.date} />, { optional: true })}
      </div>
      <fieldset className="mt-9">
        <legend className="mb-4 font-semibold">{t.services} <span className="font-normal text-soft">({t.optional})</span></legend>
        <div className="flex flex-wrap gap-2">
          {services.map((s) => <label key={s.slug} className="choice !min-h-11 !px-4 !py-2 text-[0.95rem]"><input type="checkbox" name="services" value={s.title} defaultChecked={prefill.service === s.slug} className="sr-only" />{s.title}</label>)}
        </div>
      </fieldset>
      <div className="mt-9">{field("message", t.message, (p) => <textarea {...p} rows={5} defaultValue={prefill.pack ? `${prefill.pack}\n` : ""} />, { optional: true, hint: t.messageHint })}</div>
      {prefill.plan ? (
        <p className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-mist px-5 py-3">
          <span className={attach ? "" : "line-through"}>{t.planAttached}</span>
          <label className="flex min-h-9 items-center gap-2 font-medium"><input type="checkbox" checked={!attach} onChange={() => setAttach((v) => !v)} className="size-5 accent-navy" />{t.planRemove}</label>
        </p>
      ) : null}
      <div className="absolute -start-[9999px]" aria-hidden="true"><input name="website" tabIndex={-1} autoComplete="off" /></div>
      <label className="mt-7 flex items-start gap-3"><input type="checkbox" name="consent" aria-invalid={bad.includes("consent") || undefined} aria-describedby={bad.includes("consent") ? "consent-e" : undefined} className="mt-1 size-5 shrink-0 accent-navy" /><span>{t.consent}</span></label>
      {bad.includes("consent") ? <p id="consent-e" className="mt-2 font-medium text-maple">{t.errors.consent}</p> : null}
      <button className="btn mt-8 w-full sm:w-auto" disabled={state === "sending"}>{state === "sending" ? t.sending : t.send}</button>
      <div aria-live="assertive">
        <AnimatePresence>
          {state === "not_configured" || state === "failed" || state === "limited" ? (
            <m.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-8 rounded-3xl border-2 border-maple p-6">
              <p className="text-lg font-semibold">{t.offlineTitle}</p>
              <p className="mt-2 max-w-[60ch] text-soft">{state === "limited" ? t.limited : state === "failed" ? t.failed : t.offline}</p>
              {state !== "limited" ? <a href={mail} className="btn mt-5">{t.byEmail}</a> : null}
            </m.div>
          ) : null}
        </AnimatePresence>
      </div>
    </form>
  );
}

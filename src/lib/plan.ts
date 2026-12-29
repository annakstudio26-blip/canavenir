import { emptyAnswers, type Answers, type StageId, type Task } from "@/content/planner";

export const PLAN_KEY = "canavenir.plan.v1";
export type SavedPlan = { answers: Answers; done: string[]; ready: boolean };

export function readPlan(): SavedPlan | null {
  try {
    const raw = JSON.parse(localStorage.getItem(PLAN_KEY) ?? "null") as SavedPlan | null;
    if (!raw || typeof raw !== "object" || !raw.answers) return null;
    return { answers: { ...emptyAnswers, ...raw.answers }, done: Array.isArray(raw.done) ? raw.done : [], ready: Boolean(raw.ready) };
  } catch { return null; }
}
export function writePlan(plan: SavedPlan | null) {
  try {
    if (plan) localStorage.setItem(PLAN_KEY, JSON.stringify(plan)); else localStorage.removeItem(PLAN_KEY);
  } catch { /* private mode: the plan simply is not kept */ }
}

export function tasksFor<T extends { when?: Task["when"] }>(tasks: T[], answers: Answers): T[] {
  return tasks.filter((t) => Object.entries(t.when ?? {}).every(([key, wanted]) => {
    const got = answers[key as keyof Answers];
    return Array.isArray(got) ? got.some((g) => wanted.includes(g)) : wanted.includes(got);
  }));
}

/** Parses yyyy-mm-dd as a local calendar date (new Date(string) would shift it by the time zone). */
export function parseDay(value: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!m) return null;
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  return Number.isNaN(d.getTime()) ? null : d;
}
export const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
export function daysUntil(d: Date, now = new Date()) {
  const utc = (x: Date) => Date.UTC(x.getFullYear(), x.getMonth(), x.getDate());
  return Math.round((utc(d) - utc(now)) / 86_400_000);
}
export const stageOrder: StageId[] = ["before", "hours48", "week", "month", "life"];
